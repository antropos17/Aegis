/**
 * @file claude-code.js
 * @module main/token-adapters/claude-code
 * @description Token-feed adapter for the Claude Code agent family. Reads ONLY the
 *   numeric `usage` blocks Claude Code persists to disk → honest measured
 *   (`estimated:false`) per-PID deltas; first adapter behind {@link module:main/token-feed}.
 *
 *   C-01 CHAIN (live disk — TRUST CODE OVER DOCS): proc {pid, startTime} →
 *   `sessions/<pid>.json` {sessionId, cwd, startedAt} → startedAt-guard rejects PID
 *   reuse → `projects/<enc-cwd>/<sessionId>.jsonl` → tail NEW bytes; parse
 *   `type==="assistant"` → dedup by `message.id` (a message spans N usage-repeating
 *   lines; per-line would N×-count) → delta. PRIVACY (gating): allowlist usage
 *   numbers + model + id only — never content, in objects or logs (errors use
 *   fixed codes); scope is monitored PIDs, no history sweep.
 *
 *   SUBAGENTS: delegated (Task) turns log to nested
 *   `projects/<enc>/<sessionId>/subagents/agent-*.jsonl` and ARE summed (see
 *   {@link module:main/token-adapters/claude-code-subagents}) — SAME line shape (so
 *   `_extractUsage` is reused), attributed to the MAIN session pid. Shared `seenIds`
 *   + per-file `subOffsets` block double-count; read independently of main activity.
 * @author AEGIS Contributors
 * @license MIT
 * @version 0.1.0
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const logger = require('../logger');
const { acceptUsage, readSubagentUsage, readTranscriptBatch } = require('./claude-code-subagents');
const { readRegistry, claudeProjectName } = require('../claude-registry');
const { createLedger } = require('../token-dedup-ledger');
const { computeCost } = require('../token-pricing');

/**
 * @typedef {Object} Proc
 * @property {number} pid - live process id (C-01 attribution key).
 * @property {string} [agent] - scanner display name, used by the feed for routing.
 * @property {number} startTime - live OS process-creation time (epoch ms), from the
 *   scan layer; compared against the registry to reject PID reuse.
 */

/**
 * @typedef {Object} UsageDelta
 * @property {number} pid - owning process (C-01).
 * @property {string} model - model id from the usage block (may be absent from the
 *   price table → cost approximate downstream; tokens stay measured).
 * @property {number} inputTokens - input_tokens + cache_creation + cache_read.
 * @property {number} outputTokens - output_tokens.
 * @property {{uncached:number, read:number, write5m:number, write1h:number, writeUnknown:number}} [inputBreakdown] - numeric cache categories only.
 * @property {boolean} estimated - always `false`: measured, not guessed.
 * @property {number} [acceptedCostUsd] - price committed atomically with accepted usage.
 * @property {boolean} [acceptedEstimated] - sticky count/model-price uncertainty.
 * @property {boolean} [acceptedPricingEstimated] - local rate or cache-price uncertainty at acceptance.
 */

/** @type {string} stable adapter id used by the core registry. */
const id = 'claude-code';

/**
 * Max |registry.startedAt − live startTime| (ms) still treated as the SAME process.
 * Absorbs startup jitter yet rejects a reused PID (creation time off by min/hours);
 * bias toward rejection (honest empty) over mis-attribution. @type {number}
 */
const GUARD_TOLERANCE_MS = 60_000;

/**
 * @typedef {Object} SessionState
 * @property {number} offset - bytes of the MAIN transcript already consumed.
 * @property {{has: Function, add: Function}} seenIds - message.ids already counted (counts a
 *   boundary-straddling message once); SHARED across main + all subagent files.
 * @property {{get: Function, set: Function}} subOffsets - per-subagent-file byte offset
 *   (`agent-*.jsonl` path → bytes consumed); independent of `offset`.
 * @property {boolean} [skippingMain] - Discarding an oversized main record.
 * @property {{has: Function, add: Function, delete: Function}} [subSkipping] - Subagent files discarding oversized records.
 * @property {boolean} [backlog] - Unread bytes remain after this read.
 * @property {Function} flush - Save the main cursor in the current transaction.
 * @property {Function} [storageFailed] - Whether an index failure poisoned this batch.
 */

/** Durable index, opened for historical recovery independently of live processes. */
let ledger = null;
const productionLedger = () =>
  createLedger({
    file: path.join(require('electron').app.getPath('userData'), 'token-accounting.sqlite'),
  });
let ledgerFactory = productionLedger;
let indexWarning = false;
let historicalUsage = null;
const STORAGE_RETRY_MS = 30_000;
let storagePause = null;
let now = () => Date.now();

/** Starting position for the next bounded scan; rotates to prevent starvation. */
let nextProcIndex = 0;

/** Whether the last completed scan left transcript bytes unread. */
let backlog = false;

/**
 * Largest output count already emitted for recent message ids. Claude Code writes one
 * line per content block, and an early line can carry a partial `output_tokens`; a
 * later line with a larger count adds only the difference. Memory-only: after a
 * restart an already counted id is not corrected. @type {Map<string, object>}
 */
const recentOutputs = new Map();
const MAX_RECENT_OUTPUTS = 512;

/** Commit one accepted read's output counts. @param {Map<string, object>} staged */
function rememberOutputs(staged) {
  for (const [key, value] of staged) {
    recentOutputs.delete(key);
    recentOutputs.set(key, value);
  }
  while (recentOutputs.size > MAX_RECENT_OUTPUTS)
    recentOutputs.delete(recentOutputs.keys().next().value);
}

/** Injectable home dir (tests point this at a fixture root). @type {() => string} */
let _homedir = () => os.homedir();

/**
 * Injectable fs surface. `readRange(path, start, length)` returns a Buffer slice —
 * production reads only the new bytes, never the whole file.
 * @type {{ existsSync: Function, statSync: Function, readdirSync: Function, readRange: Function }}
 */
let _fs = {
  existsSync: (p) => fs.existsSync(p),
  statSync: (p) => fs.statSync(p),
  readdirSync: (p) => fs.readdirSync(p),
  readRange: (p, start, length) => {
    const fd = fs.openSync(p, 'r');
    try {
      const buf = Buffer.allocUnsafe(length);
      const bytesRead = fs.readSync(fd, buf, 0, length, start);
      return buf.subarray(0, bytesRead);
    } finally {
      fs.closeSync(fd);
    }
  },
};

/** Injectable logger (DI, not vi.mock — dodges the ESM/CJS identity trap). */
let _log = logger;

/**
 * Encode an absolute cwd into Claude Code's `projects/` directory name. Lossy by
 * design; we only forward-encode a known cwd and existence-check the result — never
 * reverse it. @param {string} cwd @returns {string}
 */
const _encodeCwd = claudeProjectName;

/** True when `v` is a usable pid (finite integer > 0). @param {*} v @returns {boolean} */
function isPositivePid(v) {
  return typeof v === 'number' && Number.isInteger(v) && v > 0;
}

/**
 * Session registry belongs to the live process (PID-reuse guard): both timestamps
 * finite and within tolerance. @param {{ startedAt?: number }} registry
 * @param {{ startTime?: number }} proc @returns {boolean}
 */
function _passesGuard(registry, proc) {
  if (!registry || typeof registry.startedAt !== 'number') return false;
  if (!proc || typeof proc.startTime !== 'number') return false;
  return Math.abs(registry.startedAt - proc.startTime) <= GUARD_TOLERANCE_MS;
}

/**
 * Allowlist-extract measured usage from one parsed line; `null` for non-assistant
 * or usage-less lines (content-bearing lines drop first). @param {*} parsed
 * `partialOutput` marks a record written before the response finished: its
 * `output_tokens` is the count reported at message start.
 * @returns {{ id: string, model: string, inputTokens: number, outputTokens: number, partialOutput?: true, inputBreakdown?: {uncached:number, read:number, write5m:number, write1h:number, writeUnknown:number} }|null}
 */
function _extractUsage(parsed) {
  if (!parsed || parsed.type !== 'assistant') return null;
  const msg = parsed.message;
  if (!msg || !msg.usage || typeof msg.id !== 'string') return null;
  const u = msg.usage;
  const valid = (x) => typeof x === 'number' && Number.isFinite(x) && x >= 0;
  const num = (x) => (valid(x) ? x : 0);
  const uncached = num(u.input_tokens);
  const write = num(u.cache_creation_input_tokens);
  const read = num(u.cache_read_input_tokens);
  const inputTokens = uncached + write + read;
  const duration = u.cache_creation;
  const durationKnown =
    duration &&
    valid(duration.ephemeral_5m_input_tokens) &&
    valid(duration.ephemeral_1h_input_tokens) &&
    duration.ephemeral_5m_input_tokens + duration.ephemeral_1h_input_tokens === write;
  return {
    id: msg.id,
    model: typeof msg.model === 'string' ? msg.model : '',
    inputTokens,
    outputTokens: num(u.output_tokens),
    ...(msg.stop_reason === null ? { partialOutput: true } : {}),
    ...(write || read
      ? {
          inputBreakdown: {
            uncached,
            read,
            write5m: durationKnown ? duration.ephemeral_5m_input_tokens : 0,
            write1h: durationKnown ? duration.ephemeral_1h_input_tokens : 0,
            writeUnknown: durationKnown ? 0 : write,
          },
        }
      : {}),
  };
}

/**
 * Read the registry for one pid → parsed object or `null` (absent / unreadable /
 * malformed); never logs the file body. @param {number} pid
 * @param {{remaining:number}} budget Shared adapter byte budget. @returns {*}
 */
function _readRegistry(pid, budget) {
  const p = path.join(_homedir(), '.claude', 'sessions', `${pid}.json`);
  return readRegistry(p, _fs, budget);
}

/**
 * Tail ONE proc's MAIN transcript → new measured deltas. Behaviour unchanged from
 * the original inline tail (offset/dedup machinery intact); failures degrade to `[]`.
 * Subagent files are handled separately so this never short-circuits them.
 * @param {string} tPath - absolute path to `<sessionId>.jsonl`.
 * @param {SessionState} st - session tail + dedup state. @param {number} pid - C-01 key.
 * @param {{remaining: number}} budget Shared byte budget for this readUsage call.
 * @returns {UsageDelta[]}
 */
function _tailMain(tPath, st, pid, budget) {
  if (!_fs.existsSync(tPath)) return [];
  const size = _fs.statSync(tPath).size;
  if (size < st.offset) {
    st.offset = 0; // file truncated/rotated → restart tail
    st.skippingMain = false;
  }
  if (size <= st.offset) return []; // nothing new

  const batch = readTranscriptBatch(tPath, size, st.offset, Boolean(st.skippingMain), _fs, budget);
  st.offset = batch.offset;
  st.skippingMain = batch.skipping;
  if (batch.more) st.backlog = true;
  if (batch.oversized)
    _log.warn('token-feed:claude-code', 'oversized transcript records skipped', {
      error: 'transcript-record-too-large',
      count: batch.oversized,
    });

  const deltas = [];
  for (const line of batch.lines) {
    if (!line) continue;
    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      _log.warn('token-feed:claude-code', 'skipped unparseable transcript line', {
        error: 'transcript-parse-failed',
      });
      continue;
    }
    const delta = acceptUsage(st, _extractUsage(parsed)); // dedup by message.id
    if (delta) deltas.push({ pid, ...delta });
  }
  return deltas;
}

/**
 * Resolve one proc's session → new measured deltas from BOTH the main transcript and
 * its subagent transcripts. Subagent usage is read independently of main-file
 * activity (a subagent can append while the main agent is blocked on it) and shares
 * the pid (C-01). All failures degrade to `[]`. @param {Proc} proc @returns {UsageDelta[]}
 * @param {{remaining: number}} budget Shared call byte budget.
 * @param {Map<string, object>} staged Output counts to remember once this read commits.
 */
function _readOneProc(proc, budget, staged) {
  const pid = proc && proc.pid;
  if (!isPositivePid(pid)) return [];

  const registry = _readRegistry(pid, budget);
  if (!_passesGuard(registry, proc)) return [];
  const { sessionId, cwd } = registry;
  if (typeof sessionId !== 'string' || typeof cwd !== 'string') return [];

  const projDir = path.join(_homedir(), '.claude', 'projects', _encodeCwd(cwd));
  ensureLedger();
  return ledger.withSession(sessionId, (st) => {
    st.outputs = {
      get: (messageId) => staged.get(messageId) ?? recentOutputs.get(messageId),
      set: (messageId, value) => staged.set(messageId, value),
    };
    const deltas = _tailMain(path.join(projDir, `${sessionId}.jsonl`), st, pid, budget);
    const sessionDir = path.join(projDir, sessionId);
    for (const d of readSubagentUsage(sessionDir, st, _extractUsage, _fs, _log, budget)) {
      deltas.push({ pid, ...d }); // C-01: subagent tokens → MAIN session pid
    }
    for (const d of deltas) {
      const price = computeCost(
        d.model,
        d.inputTokens,
        d.outputTokens,
        d.inputBreakdown,
        d.promptTokens,
      );
      delete d.promptTokens;
      d.acceptedCostUsd = price.costUsd;
      d.acceptedEstimated = d.estimated === true || !price.knownModel;
      d.acceptedPricingEstimated = price.pricingEstimated === true;
    }
    ledger.accumulate(deltas);
    if (st.backlog) backlog = true;
    return deltas;
  });
}

/** Open once and freeze the pre-run historical aggregate before accepting new rows.
 * @returns {void} @since 0.19.2
 */
function ensureLedger() {
  if (ledger) return;
  try {
    ledger = ledgerFactory();
    historicalUsage = ledger.getAggregate();
    storagePause = null;
    indexWarning = false;
  } catch {
    ledger?.close();
    ledger = null;
    throw Object.assign(Error('dedup-index-unavailable'), { dedupIndex: true });
  }
}

/** Read the startup baseline; never attributes previous runs to a live PID.
 * @returns {Object|null} @since 0.19.2
 */
function getHistoricalUsage() {
  if (storagePause && now() < storagePause.retryAt) return null;
  try {
    ensureLedger();
    return { ...historicalUsage };
  } catch {
    storagePause = { reason: 'unavailable', retryAt: now() + STORAGE_RETRY_MS };
    return null;
  }
}

/**
 * Read new measured token deltas for the given live processes. Non-idempotent: a
 * second call with no newly-appended bytes returns `[]` (already emitted), matching
 * the accumulating contract of the downstream token-tracker.
 * @param {Proc[]} procs - live processes enriched with OS `startTime`.
 * @returns {Promise<UsageDelta[]>} @since v0.10.0-alpha
 */
async function readUsage(procs) {
  backlog = false;
  if (!Array.isArray(procs) || procs.length === 0) return [];
  if (storagePause && now() < storagePause.retryAt) return [];
  const out = [];
  let pauseReason = null;
  let committed = false;
  let visited = 0;
  const budget = { remaining: 4 * 1024 * 1024 };
  const start = nextProcIndex % procs.length;
  nextProcIndex = (start + 1) % procs.length;
  for (let index = 0; index < procs.length; index++) {
    if (budget.remaining <= 0) {
      backlog = true;
      break;
    }
    const proc = procs[(start + index) % procs.length];
    visited++;
    let deltas = [];
    let allowance = budget.remaining;
    for (let attempt = 0; attempt < 10 && allowance > 0; attempt++) {
      const attemptBudget = { remaining: Math.min(allowance, budget.remaining) };
      const before = attemptBudget.remaining;
      const staged = new Map();
      try {
        try {
          deltas = _readOneProc(proc, attemptBudget, staged);
        } finally {
          budget.remaining -= before - attemptBudget.remaining;
        }
        // Commit a process's IDs, main/subagent cursors and deltas together. A
        // later process hitting SQLITE_FULL cannot roll back these emitted rows.
        if (ledger?.commit()) committed = true;
        rememberOutputs(staged);
        break;
      } catch (error) {
        deltas = [];
        if (error.dedupIndex || ledger?.isFailed()) {
          const reason = ledger?.failureReason() || 'unavailable';
          if (pauseReason !== 'capacity') pauseReason = reason;
          ledger?.rollback();
          // Retry only capacity, from committed cursors, with an attempt-local
          // allowance. Failed reads still consume the shared 4 MiB call budget.
          // Keep the observed pause even if this smaller transaction commits.
          const spent = before - attemptBudget.remaining;
          allowance = Math.floor(spent / 2);
          if (reason === 'capacity' && attempt < 9 && allowance > 0) continue;
          // Other processes may fit in the remaining space (or need no new IDs).
          // Keep the shared byte budget and rotating first process for fairness.
          break;
        }
        ledger?.rollback();
        _log.warn('token-feed:claude-code', 'adapter read failed for a pid', {
          error: 'adapter-read-failed',
        });
        break;
      }
    }
    for (const d of deltas) out.push(d);
  }
  if (pauseReason) {
    storagePause = { reason: pauseReason, retryAt: now() + STORAGE_RETRY_MS };
    if (!indexWarning) {
      _log.warn('token-feed:claude-code', 'usage batch postponed; dedup index unavailable', {
        error: 'dedup-batch-not-committed',
      });
      indexWarning = true;
    }
  } else if (committed && visited === procs.length) {
    // Missing registries or absent processes are not evidence of recovery.
    storagePause = null;
    indexWarning = false;
  }
  return out;
}

/** Last observed collection state; no transcript identifiers or storage paths.
 * @returns {{state: string, reason: string|null, retryAt: number|null}} @since 0.19.2
 */
function getCollectionStatus() {
  return storagePause
    ? { state: 'storage-paused', ...storagePause }
    : { state: backlog ? 'catching-up' : 'ready', reason: null, retryAt: null };
}

/** @internal Override retry clock. @param {() => number} clock @returns {void} @since 0.19.2 */
function _setNowForTest(clock) {
  now = clock;
}

/** @internal Override index construction (tests).
 * @param {Function} factory @returns {void} @since 0.18.2
 */
function _setLedgerFactoryForTest(factory) {
  ledger?.close();
  ledger = null;
  recentOutputs.clear();
  historicalUsage = null;
  ledgerFactory = factory;
}

/** @internal Override the home dir (tests). @param {() => string} fn */
function _setHomedirForTest(fn) {
  _homedir = fn;
}

/** @internal Override the fs surface (tests). @param {Partial<typeof _fs>} obj */
function _setFsForTest(obj) {
  _fs = { ..._fs, ...obj };
}

/** @internal Override the logger (tests). @param {*} obj */
function _setLoggerForTest(obj) {
  _log = obj;
}

/** @internal Reset all module state + DI seams (tests). @returns {void} */
function _resetForTest() {
  _setLedgerFactoryForTest(() => createLedger({ file: ':memory:' }));
  indexWarning = false;
  storagePause = null;
  now = () => Date.now();
  nextProcIndex = 0;
  backlog = false;
  _homedir = () => os.homedir();
  _log = logger;
}

module.exports = {
  id,
  agentNames: Object.freeze(['Claude Code']),
  GUARD_TOLERANCE_MS,
  readUsage,
  getCollectionStatus,
  getHistoricalUsage,
  _encodeCwd,
  _extractUsage,
  _passesGuard,
  _setHomedirForTest,
  _setFsForTest,
  _setLoggerForTest,
  _setLedgerFactoryForTest,
  _setNowForTest,
  _resetForTest,
};
