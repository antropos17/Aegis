/**
 * @file codex.js
 * @module main/token-adapters/codex
 * @description Token-feed adapter for OpenAI Codex. Reads the numeric
 *   `token_usage_record` rows Codex appends to `~/.codex/sessions/**\/rollout-*.jsonl`,
 *   one per model response.
 *
 *   ATTRIBUTION: a rollout names no process, and one Codex process can own many
 *   threads. Codex keeps its live rollouts open, so Windows Restart Manager names the
 *   holder. A delta carries a PID only when exactly one monitored Codex process, matched
 *   by PID and birth time, holds the file. Other usage, such as a finished subagent whose
 *   file is already closed, is emitted with `pid: null`. Other platforms have no holder
 *   query here, so all their usage is unattributed. Nothing is inferred from timing.
 *
 *   COST: naming one holder can take over a second, so the query runs beside the scan in
 *   small batches and its answer is used by the next scan. An answer covers the bytes
 *   present when it was asked; only a confirmed holder also covers later growth.
 *
 *   WAITING: opening a live rollout can take seconds, so reads are asynchronous and a scan
 *   waits for them only briefly. A slower pass goes on and hands its usage to a later scan.
 *
 *   START: a rollout created during the holder's lifetime (or, without a holder, since
 *   the oldest live Codex process started) is read from the beginning.
 *   An older one, resumed by this process, counts from the size first seen, because its
 *   earlier usage belongs to other processes and files can reach gigabytes.
 *
 *   PRIVACY: only rows of that type are parsed, and only counters, model and thread id
 *   are read. State lives in memory; nothing is written to disk.
 * @author AEGIS Contributors
 * @license MIT
 * @since 0.28.0-beta
 */
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { readTranscriptBatch } = require('./claude-code-subagents');
const { computeCost } = require('../token-pricing');

/**
 * @typedef {import('./claude-code').Proc} Proc
 * @typedef {import('./claude-code').UsageDelta & {pid: number|null, source: string, unpricedTokens?: number}} UsageDelta
 */

/**
 * @typedef {Object} Rollout
 * @property {string} file Absolute path.
 * @property {string} threadId Thread that owns the file, from its name.
 * @property {number} firstSize Size when first seen.
 * @property {number} createdAt File creation time, epoch ms.
 * @property {number} size Latest observed size.
 * @property {number} grewAt Last time the size increased.
 * @property {number|null} offset Bytes consumed; null until a holder is known.
 * @property {boolean} skipping Whether an oversized row is being discarded.
 * @property {{pid: number, startTime: number}|null} owner Holder named by the last query.
 * @property {number} checkedAt Start time of that query.
 * @property {number} checkedSize File size that query answered for.
 */

/** @type {string} stable adapter id used by the core registry. */
const id = 'codex';

const ROLLOUT_RE =
  /^rollout-.+-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.jsonl$/;
const ROW_MARK = '"type":"token_usage_record"';
/** Old day folders are revisited at this interval; the newest one on every scan. */
const WALK_MS = 60_000;
/** A rollout that grew this recently is checked on every scan. */
const ACTIVE_MS = 10 * 60_000;
/** Reconfirm a holder this often, since a thread can move to another process. */
const OWNER_MS = 5 * 60_000;
/** Ask again about growth without a holder, or after a failed query, no sooner than this. */
const RECHECK_MS = 60_000;
const MAX_QUERY_FILES = 4;
/** Read per pass, in steps that let other main-process work run between them. */
const SCAN_BYTES = 64 * 1024 * 1024;
const STEP_BYTES = 1024 * 1024;
/** Longest time one scan waits for a pass. */
const WAIT_MS = 1000;
const BIRTH_TOLERANCE_MS = 1000;
const FILETIME_EPOCH_MS = 11644473600000n;

/** @type {Map<string, Rollout>} Keyed by file name, which survives a folder move. */
const rollouts = new Map();
let lastWalk = -Infinity;
let newestDay = '';
let queryAfter = -Infinity;
let queryFailed = false;
let backlog = false;
/** @type {Promise<void>|null} Holder query in progress. */
let query = null;
/** @type {Promise<void>|null} Read pass in progress; there is never more than one. */
let pass = null;
/** @type {Array<{delta: UsageDelta, owner: Rollout['owner']}>} Usage no scan has taken yet. */
let collected = [];

const defaults = {
  root: () => path.join(os.homedir(), '.codex', 'sessions'),
  now: () => Date.now(),
  readdir: (dir) => fs.promises.readdir(dir),
  stat: (file) => fs.promises.stat(file),
  open: (file) => fs.promises.open(file, 'r'),
  /** @param {string[]} files @returns {Promise<Array<{pid:number, createTime100ns:string, group:string}>>} */
  holders: async (files) =>
    process.platform === 'win32'
      ? require('../platform/restart-manager').getFileHolders(files)
      : [],
};
let deps = { ...defaults };

/** @param {string} dir @returns {Promise<string[]>} Sorted names, or none. */
const list = async (dir) => (await deps.readdir(dir).catch(() => [])).sort();

/** List rollouts worth a size check now. @param {number} now @returns {Promise<string[]>} */
async function candidates(now) {
  const root = deps.root();
  if (now - lastWalk < WALK_MS) {
    const active = [...rollouts.values()].filter((r) => now - r.grewAt < ACTIVE_MS);
    const today = newestDay ? (await list(newestDay)).map((n) => path.join(newestDay, n)) : [];
    return [...new Set([...today, ...active.map((r) => r.file)])];
  }
  lastWalk = now;
  const files = [];
  for (const year of await list(root))
    for (const month of await list(path.join(root, year)))
      for (const day of await list(path.join(root, year, month))) {
        newestDay = path.join(root, year, month, day);
        for (const name of await list(newestDay)) files.push(path.join(newestDay, name));
      }
  return files;
}

/** Refresh sizes and register unseen rollouts. @param {number} now @returns {Promise<void>} */
async function refresh(now) {
  for (const file of await candidates(now)) {
    const name = path.basename(file);
    const threadId = ROLLOUT_RE.exec(name)?.[1];
    if (!threadId) continue;
    const stat = await deps.stat(file).catch(() => null);
    if (!stat) continue;
    const known = rollouts.get(name);
    if (!known) {
      rollouts.set(name, {
        file,
        threadId,
        firstSize: stat.size,
        createdAt: stat.birthtimeMs,
        size: stat.size,
        grewAt: stat.mtimeMs,
        offset: null,
        skipping: false,
        owner: null,
        checkedAt: -Infinity,
        checkedSize: 0,
      });
      continue;
    }
    if (stat.size > known.size) known.grewAt = now;
    // A replaced, shorter file restarts at its end so no row is counted twice.
    if (known.offset !== null && stat.size < known.offset) {
      known.offset = stat.size;
      known.checkedSize = stat.size;
      known.skipping = false;
    }
    known.file = file;
    known.size = stat.size;
  }
}

/** @param {string} value Decimal FILETIME. @returns {number} Epoch ms. */
const filetimeToMs = (value) => Number(BigInt(value) / 10000n - FILETIME_EPOCH_MS);

/** Confirm which monitored process holds each rollout.
 * One failed query is retried. After a second failure usage counts without a holder,
 * so a broken query cannot hide it.
 * @param {Rollout[]} pending @param {Proc[]} procs @param {number} now
 * @returns {Promise<void>}
 */
async function confirmOwners(pending, procs, now) {
  const sizes = pending.map((r) => r.size);
  let rows = [];
  try {
    rows = await deps.holders(pending.map((r) => r.file));
    queryFailed = false;
  } catch {
    if (!queryFailed) {
      queryFailed = true;
      queryAfter = deps.now() + RECHECK_MS;
      return;
    }
  }
  const oldest = Math.min(...procs.map((p) => p.startTime));
  for (const [index, rollout] of pending.entries()) {
    const owners = procs.filter((proc) =>
      rows.some(
        (row) =>
          row.group === rollout.file &&
          row.pid === proc.pid &&
          Math.abs(filetimeToMs(row.createTime100ns) - proc.startTime) <= BIRTH_TOLERANCE_MS,
      ),
    );
    rollout.checkedAt = now;
    rollout.checkedSize = sizes[index];
    rollout.owner =
      owners.length === 1 ? { pid: owners[0].pid, startTime: owners[0].startTime } : null;
    const since = rollout.owner?.startTime ?? oldest;
    rollout.offset ??= rollout.createdAt >= since ? 0 : rollout.firstSize;
  }
}

/** Query all pending rollouts in small batches, one batch at a time.
 * @param {Rollout[]} pending @param {Proc[]} procs @returns {Promise<void>}
 */
async function confirmAll(pending, procs) {
  for (let i = 0; i < pending.length && deps.now() >= queryAfter; i += MAX_QUERY_FILES)
    await confirmOwners(pending.slice(i, i + MAX_QUERY_FILES), procs, deps.now());
}

/** Parse one row into a priced delta without a process.
 * @param {string} line @param {Rollout} rollout @returns {UsageDelta|null}
 */
function toDelta(line, rollout) {
  if (!line.slice(0, 200).includes(ROW_MARK)) return null;
  let row;
  try {
    row = JSON.parse(line);
  } catch {
    return null;
  }
  const payload = row?.payload;
  const usage = payload?.usage;
  if (row?.type !== 'token_usage_record' || !usage || payload.thread_id !== rollout.threadId)
    return null;
  const count = (value) => (Number.isSafeInteger(value) && value >= 0 ? value : 0);
  // `input_tokens` includes both cache categories; `output_tokens` includes reasoning.
  const inputTokens = count(usage.input_tokens);
  const outputTokens = count(usage.output_tokens);
  if (inputTokens + outputTokens === 0) return null;
  const read = count(usage.cached_input_tokens);
  const writeUnknown = count(usage.cache_write_input_tokens);
  const uncached = inputTokens - read - writeUnknown;
  const inputBreakdown =
    (read || writeUnknown) && uncached >= 0
      ? { uncached, read, write5m: 0, write1h: 0, writeUnknown }
      : undefined;
  const model = typeof payload.model === 'string' ? payload.model : '';
  const price = computeCost(model, inputTokens, outputTokens, inputBreakdown);
  return {
    pid: null,
    source: id,
    model,
    inputTokens,
    outputTokens,
    ...(inputBreakdown ? { inputBreakdown } : {}),
    estimated: false,
    // Codex runs internal models without a published price. A fallback rate would
    // invent a cost, so their tokens are counted and left unpriced.
    acceptedCostUsd: price.knownModel ? price.costUsd : 0,
    acceptedPricingEstimated: price.pricingEstimated,
    ...(price.knownModel ? {} : { unpricedTokens: inputTokens + outputTokens }),
  };
}

/** @param {Proc[]} live @param {Rollout['owner']} owner @returns {boolean} */
const isLive = (live, owner) =>
  live.some((p) => p.pid === owner?.pid && p.startTime === owner.startTime);

/** Read a rollout up to `covered` or the end of the budget and collect its usage.
 * An unreadable file keeps its offset and is retried by a later pass.
 * @param {Rollout} rollout @param {number} covered @param {{remaining: number}} budget
 * @param {Rollout['owner']} owner Confirmed live holder. @returns {Promise<void>}
 */
async function readRollout(rollout, covered, budget, owner) {
  const handle = await deps.open(rollout.file);
  try {
    let more = true;
    while (more && budget.remaining > 0) {
      const start = rollout.offset;
      const length = Math.min(STEP_BYTES, covered - start, budget.remaining);
      const { buffer, bytesRead } = await handle.read(Buffer.allocUnsafe(length), 0, length, start);
      const bytes = buffer.subarray(0, bytesRead);
      const read = readTranscriptBatch(
        rollout.file,
        covered,
        start,
        rollout.skipping,
        { readRange: (_file, at, size) => bytes.subarray(at - start, at - start + size) },
        budget,
      );
      more = read.more && read.offset > start;
      rollout.offset = read.offset;
      rollout.skipping = read.skipping;
      for (const line of read.lines) {
        const delta = toDelta(line, rollout);
        if (delta) collected.push({ delta, owner });
      }
    }
  } finally {
    await handle.close();
  }
}

/** Find new usage, read it and ask for missing holders.
 * @param {Proc[]} live @returns {Promise<void>}
 */
async function runPass(live) {
  const now = deps.now();
  await refresh(now);

  const oldest = Math.min(...live.map((p) => p.startTime));
  const waiting = [...rollouts.values()]
    .filter((r) =>
      r.offset === null ? r.size > r.firstSize || r.createdAt >= oldest : r.size > r.offset,
    )
    .sort((a, b) => b.grewAt - a.grewAt);
  const pending = [];
  const budget = { remaining: SCAN_BYTES };
  let unread = false;
  for (const rollout of waiting) {
    const owner = isLive(live, rollout.owner) ? rollout.owner : null;
    const covered =
      owner && now - rollout.checkedAt < OWNER_MS ? rollout.size : rollout.checkedSize;
    if (rollout.offset !== null && covered > rollout.offset) {
      let failed = false;
      if (budget.remaining > 0)
        await readRollout(rollout, covered, budget, owner).catch(() => {
          failed = true;
        });
      if ((failed || budget.remaining === 0) && covered > rollout.offset) {
        unread = true;
        continue;
      }
    }
    if (covered === rollout.size) continue;
    // Later growth waits for a new holder answer; only unread earlier usage is a backlog.
    if (rollout.offset === null) unread = true;
    if (now - rollout.checkedAt >= RECHECK_MS) pending.push(rollout);
  }
  backlog = unread;
  if (pending.length && !query && now >= queryAfter)
    query = confirmAll(pending, live).finally(() => {
      query = null;
    });
}

/**
 * Take new measured usage for the given live Codex processes.
 * @param {Proc[]} procs Live processes with their OS birth time.
 * @returns {Promise<UsageDelta[]>} @since 0.28.0-beta
 */
async function readUsage(procs) {
  const live = (Array.isArray(procs) ? procs : []).filter(
    (p) => Number.isInteger(p?.pid) && p.pid > 0 && Number.isFinite(p.startTime),
  );
  if (live.length === 0) return [];
  pass ??= runPass(live).finally(() => {
    pass = null;
  });
  await Promise.race([pass, delay(WAIT_MS, undefined, { ref: false })]);
  const taken = collected;
  collected = [];
  // The holder may have exited during a slow pass and its PID may already be reused.
  return taken.map(({ delta, owner }) => ({
    ...delta,
    pid: isLive(live, owner) ? owner.pid : null,
  }));
}

/** @returns {{state: string, reason: null, retryAt: null}} @since 0.28.0-beta */
function getCollectionStatus() {
  return { state: backlog || pass ? 'catching-up' : 'ready', reason: null, retryAt: null };
}

/** @internal @param {Partial<typeof defaults>} overrides @returns {void} */
function _setDepsForTest(overrides) {
  deps = { ...deps, ...overrides };
}

/** @internal @returns {void} */
function _resetForTest() {
  rollouts.clear();
  lastWalk = -Infinity;
  newestDay = '';
  queryAfter = -Infinity;
  queryFailed = false;
  backlog = false;
  query = null;
  pass = null;
  collected = [];
  deps = { ...defaults };
}

/** @internal Wait for background work (tests). @returns {Promise<void>} */
async function _settleForTest() {
  await pass;
  await query;
}

module.exports = {
  id,
  agentNames: Object.freeze(['OpenAI Codex CLI']),
  readUsage,
  getCollectionStatus,
  _setDepsForTest,
  _settleForTest,
  _resetForTest,
};
