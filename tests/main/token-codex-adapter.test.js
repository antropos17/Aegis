import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const adapter = require('../../src/main/token-adapters/codex');
const tracker = require('../../src/main/token-tracker');
const collector = require('../../src/main/token-cost-collector');
const feed = require('../../src/main/token-feed');

const THREAD = '01a2c1d4-bd70-72d3-950c-9538c1a6d095';
const OTHER = '01a2c1d4-bd70-72d3-950c-000000000000';
const filetime = (ms) => String((BigInt(ms) + 11644473600000n) * 10000n);
const row = (input, cached, output, { model = 'gpt-6.3-astra', thread = THREAD } = {}) =>
  JSON.stringify({
    timestamp: '2026-12-29T12:00:00.000Z',
    ordinal: 1,
    type: 'token_usage_record',
    payload: {
      thread_id: thread,
      response_id: 'resp',
      model,
      usage: {
        input_tokens: input,
        cached_input_tokens: cached,
        cache_write_input_tokens: 0,
        output_tokens: output,
        reasoning_output_tokens: output,
        total_tokens: input + output,
      },
    },
  }) + '\n';

describe('Codex token adapter', () => {
  let root, file, clock, held, holders;
  const birth = Date.now() - 60_000;
  const proc = (pid = 42, startTime = birth) => ({
    pid,
    startTime,
    agent: 'OpenAI Codex CLI',
    instanceId: `${pid}:birth`,
  });
  // Holder answers arrive beside a scan and are used by the next one.
  const scan = async (procs) => {
    const first = await adapter.readUsage(procs);
    await adapter._settleForTest();
    clock += 1;
    return [...first, ...(await adapter.readUsage(procs))];
  };
  const sum = (deltas) =>
    deltas.reduce((t, d) => [t[0] + d.inputTokens, t[1] + d.outputTokens], [0, 0]);

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'aegis-codex-'));
    const day = path.join(root, '2026', '12', '29');
    fs.mkdirSync(day, { recursive: true });
    file = path.join(day, `rollout-2026-12-29T16-44-34-${THREAD}.jsonl`);
    clock = Date.now();
    held = [{ pid: 42, createTime100ns: filetime(birth) }];
    holders = vi.fn(async (files) =>
      files.flatMap((group) => held.map((holder) => ({ ...holder, group, reason: '' }))),
    );
    adapter._resetForTest();
    adapter._setDepsForTest({ root: () => root, now: () => clock, holders });
    tracker._resetForTest();
  });
  afterEach(() => {
    adapter._resetForTest();
    tracker._resetForTest();
    feed._resetForTest();
    fs.rmSync(root, { recursive: true, force: true });
  });

  it('counts each response once, without adding cached or reasoning tokens again', async () => {
    fs.writeFileSync(file, row(1000, 900, 50) + row(2000, 1500, 70));
    const deltas = await scan([proc()]);
    expect(sum(deltas)).toEqual([3000, 120]);
    expect(deltas[0]).toMatchObject({
      pid: 42,
      model: 'gpt-6.3-astra',
      estimated: false,
      inputBreakdown: { uncached: 100, read: 900 },
    });
    // 100 x $8 + 900 x $0.40 + 50 x $40, per million.
    expect(deltas[0].acceptedCostUsd).toBeCloseTo(0.00316, 10);
    expect(await scan([proc()])).toEqual([]);
    fs.appendFileSync(file, row(10, 0, 5));
    expect(sum(await scan([proc()]))).toEqual([10, 5]);
  });

  it('charges long-context rates above 272,000 prompt tokens', async () => {
    fs.writeFileSync(file, row(300_000, 0, 1000));
    const [delta] = await scan([proc()]);
    expect(delta.acceptedCostUsd).toBeCloseTo(4.8 + 0.06, 10);
  });

  it('counts only growth in a rollout older than the process that resumed it', async () => {
    fs.writeFileSync(file, row(5000, 0, 500));
    const late = Date.now() + 5000;
    held = [{ pid: 42, createTime100ns: filetime(late) }];
    expect(await scan([proc(42, late)])).toEqual([]);
    expect(holders).not.toHaveBeenCalled();
    fs.appendFileSync(file, row(10, 0, 5));
    expect(sum(await scan([proc(42, late)]))).toEqual([10, 5]);
  });

  it.each([
    ['no process holds the file', () => []],
    ['the PID was reused', () => [{ pid: 42, createTime100ns: filetime(birth - 600_000) }]],
    [
      'two monitored processes hold it',
      () => [
        { pid: 42, createTime100ns: filetime(birth) },
        { pid: 43, createTime100ns: filetime(birth) },
      ],
    ],
  ])('counts usage without a process when %s', async (_name, rows) => {
    fs.writeFileSync(file, row(1000, 0, 50));
    held = rows();
    const deltas = await scan([proc(), proc(43)]);
    expect(sum(deltas)).toEqual([1000, 50]);
    expect(deltas.map((d) => d.pid)).toEqual([null]);
    // A process that resumes the thread later owns only what it adds.
    held = [{ pid: 42, createTime100ns: filetime(birth) }];
    clock += 60_000;
    fs.appendFileSync(file, row(10, 0, 5));
    expect(await scan([proc(), proc(43)])).toEqual([
      expect.objectContaining({ pid: 42, inputTokens: 10 }),
    ]);
  });

  it('does not make a scan wait for a slow holder query', async () => {
    fs.writeFileSync(file, row(1000, 0, 50));
    let answer;
    holders.mockImplementationOnce(() => new Promise((resolve) => (answer = resolve)));
    expect(await adapter.readUsage([proc()])).toEqual([]);
    expect(await adapter.readUsage([proc()])).toEqual([]);
    expect(holders).toHaveBeenCalledTimes(1);
    answer([{ ...held[0], group: file }]);
    await adapter._settleForTest();
    expect(sum(await adapter.readUsage([proc()]))).toEqual([1000, 50]);
  });

  describe('while a rollout takes long to open', () => {
    let release, open;
    beforeEach(async () => {
      fs.writeFileSync(file, row(1000, 0, 50));
      await adapter.readUsage([proc()]);
      await adapter._settleForTest();
      const slow = new Promise((resolve) => (release = resolve));
      open = vi.fn(async (name) => {
        await slow;
        return fs.promises.open(name, 'r');
      });
      adapter._setDepsForTest({ open });
    });

    it('lets scans go on and delivers the usage once afterwards', async () => {
      expect(await adapter.readUsage([proc()])).toEqual([]);
      expect(await adapter.readUsage([proc()])).toEqual([]);
      expect(open).toHaveBeenCalledTimes(1);
      expect(adapter.getCollectionStatus().state).toBe('catching-up');
      release();
      await adapter._settleForTest();
      const deltas = await adapter.readUsage([proc()]);
      expect(deltas.map((d) => [d.pid, d.inputTokens])).toEqual([[42, 1000]]);
      expect(await adapter.readUsage([proc()])).toEqual([]);
      expect(adapter.getCollectionStatus().state).toBe('ready');
    });

    it('does not credit a new process that reused the PID', async () => {
      expect(await adapter.readUsage([proc()])).toEqual([]);
      release();
      await adapter._settleForTest();
      const deltas = await adapter.readUsage([proc(42, birth + 30_000)]);
      expect(deltas.map((d) => [d.pid, d.inputTokens])).toEqual([[null, 1000]]);
    });
  });

  it('reports a rollout it could not open as unread and retries it', async () => {
    fs.writeFileSync(file, row(1000, 0, 50));
    await adapter.readUsage([proc()]);
    await adapter._settleForTest();
    const open = vi.fn((name) => fs.promises.open(name, 'r'));
    open.mockRejectedValueOnce(new Error('EBUSY'));
    adapter._setDepsForTest({ open });
    expect(await adapter.readUsage([proc()])).toEqual([]);
    expect(adapter.getCollectionStatus().state).toBe('catching-up');
    expect(sum(await adapter.readUsage([proc()]))).toEqual([1000, 50]);
    expect(adapter.getCollectionStatus().state).toBe('ready');
  });

  it('keeps unread usage when the holder query fails and reports the wait', async () => {
    fs.writeFileSync(file, row(1000, 0, 50));
    holders.mockRejectedValueOnce(new Error('unavailable'));
    expect(await scan([proc()])).toEqual([]);
    expect(adapter.getCollectionStatus().state).toBe('catching-up');
    clock += 61_000;
    expect(sum(await scan([proc()]))).toEqual([1000, 50]);
    expect(adapter.getCollectionStatus().state).toBe('ready');
  });

  it('counts usage without a process after the holder query fails twice', async () => {
    fs.writeFileSync(file, row(1000, 0, 50));
    holders.mockRejectedValue(new Error('unavailable'));
    expect(await scan([proc()])).toEqual([]);
    clock += 60_000;
    expect((await scan([proc()])).map((d) => [d.pid, d.inputTokens])).toEqual([[null, 1000]]);
  });

  it('stays ready while new growth waits for its holder check', async () => {
    held = [];
    fs.writeFileSync(file, row(1000, 0, 50));
    await scan([proc()]);
    fs.appendFileSync(file, row(10, 0, 5));
    expect(await scan([proc()])).toEqual([]);
    expect(adapter.getCollectionStatus().state).toBe('ready');
    clock += 60_000;
    expect(sum(await scan([proc()]))).toEqual([10, 5]);
  });

  it('keeps reading a file without a holder that grows between all scans', async () => {
    held = [];
    let total = 0;
    fs.writeFileSync(file, '');
    for (let i = 0; i < 20; i += 1) {
      fs.appendFileSync(file, row(100, 0, 0));
      total += sum(await scan([proc()]))[0];
      clock += 10_000;
    }
    expect(total).toBeGreaterThan(1000);
    clock += 60_000;
    total += sum(await scan([proc()]))[0];
    expect(total).toBe(2000);
    expect(holders.mock.calls.length).toBeLessThan(6);
  });

  it('moves new usage to the process that takes over the thread', async () => {
    fs.writeFileSync(file, row(1000, 0, 50));
    await scan([proc()]);
    held = [{ pid: 43, createTime100ns: filetime(birth) }];
    clock += 60_000;
    fs.appendFileSync(file, row(10, 0, 5));
    expect((await scan([proc(43)])).map((d) => d.pid)).toEqual([43]);
  });

  it('ignores copied parent rows, message text and damaged rows', async () => {
    const message = JSON.stringify({ type: 'response_item', payload: { text: row(7, 0, 7) } });
    fs.writeFileSync(
      file,
      row(9000, 0, 9, { thread: OTHER }) +
        `${message}\n{"type":"token_usage_record",broken\n${'x'.repeat(600 * 1024)}\n` +
        row(1000, 0, 50),
    );
    expect(sum(await scan([proc()]))).toEqual([1000, 50]);
  });

  it('reports catching up until a large backlog is read', async () => {
    // One oversized row larger than the budget of a single scan.
    fs.writeFileSync(file, '');
    fs.truncateSync(file, 65 * 1024 * 1024);
    fs.appendFileSync(file, `\n${row(1000, 0, 50)}`);
    await adapter.readUsage([proc()]);
    await adapter._settleForTest();
    expect(await adapter.readUsage([proc()])).toEqual([]);
    expect(adapter.getCollectionStatus().state).toBe('catching-up');
    expect(feed.getCollectionStatus()).toContainEqual(
      expect.objectContaining({ adapter: 'codex', state: 'catching-up' }),
    );
    expect(sum(await scan([proc()]))).toEqual([1000, 50]);
    expect(adapter.getCollectionStatus().state).toBe('ready');
  });

  it('delivers measured tokens with an unknown cost for a model without a price', async () => {
    feed._setAdaptersForTest([adapter]);
    const collect = async () => {
      await collector.collectTokenCosts([proc()]);
      await adapter._settleForTest();
      await collector.collectTokenCosts([proc()]);
    };
    fs.writeFileSync(file, row(1000, 900, 50, { model: 'codex-auto-review' }));
    await collect();
    expect(collector.getTokenCostDelivery().records).toEqual([
      expect.objectContaining({
        instanceId: '42:birth',
        totalTokens: 1050,
        unpricedTokens: 1050,
        costUsd: null,
        estimated: false,
        pricingEstimated: true,
      }),
    ]);
    fs.appendFileSync(file, row(1000, 0, 0));
    await collect();
    const [record] = collector.getTokenCostDelivery().records;
    expect(record).toMatchObject({ totalTokens: 2050, unpricedTokens: 1050 });
    expect(record.costUsd).toBeCloseTo(0.008, 10);
  });

  it('keeps unidentified usage in one row that names no process', async () => {
    feed._setAdaptersForTest([adapter]);
    held = [];
    fs.writeFileSync(file, row(1000, 0, 50) + row(1000, 0, 50));
    await collector.collectTokenCosts([proc()]);
    await adapter._settleForTest();
    clock += 1;
    await collector.collectTokenCosts([proc()]);
    expect(collector.getTokenCostDelivery().records).toEqual([
      expect.objectContaining({
        pid: null,
        instanceId: null,
        unattributed: true,
        source: 'codex',
        totalTokens: 2100,
      }),
    ]);
  });
});
