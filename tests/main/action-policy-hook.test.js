import { afterEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import { PassThrough } from 'node:stream';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const hook = require('../../src/main/action-policy-hook');
const tempDirs = [];
const args = ['--action-policy-hook', 'PRIVATE_POLICY_PATH'];
const deny = {
  hookSpecificOutput: {
    hookEventName: 'PreToolUse',
    permissionDecision: 'deny',
    permissionDecisionReason: 'AEGIS policy does not allow this tool request.',
  },
};
function setup(evaluate) {
  const input = new PassThrough();
  const output = [];
  hook._setDepsForTest({ input, evaluate });
  return {
    input,
    output,
    run: (argv = args) => hook.handleActionPolicyHook(argv, (s) => output.push(s)),
  };
}
function launch(argv, input, keepOpen = false) {
  const child = spawn(process.execPath, ['src/main/main.js', ...argv], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk) => {
    stdout += chunk;
  });
  child.stderr.on('data', (chunk) => {
    stderr += chunk;
  });
  child.stdin.on('error', () => {});
  if (keepOpen) child.stdin.write(input);
  else child.stdin.end(input);
  const timer = setTimeout(() => child.kill(), 6000);
  return once(child, 'close').then(([code]) => {
    clearTimeout(timer);
    return { code, stdout, stderr };
  });
}

afterEach(() => {
  hook._resetForTest();
  vi.useRealTimers();
  for (const directory of tempDirs.splice(0)) rmSync(directory, { recursive: true, force: true });
});

describe('action policy command-hook boundary', () => {
  it('denies a PowerShell request without reading the policy and names the supported tool', async () => {
    const state = setup();
    const done = state.run();
    state.input.end(
      JSON.stringify({
        hook_event_name: 'PreToolUse',
        session_id: 'session',
        tool_use_id: 'tool',
        tool_name: 'PowerShell',
        cwd: process.cwd(),
        tool_input: { command: 'Remove-Item PRIVATE_TARGET' },
      }),
    );
    expect(await done).toBe(0);
    const { hookSpecificOutput } = JSON.parse(state.output[0]);
    expect(hookSpecificOutput.permissionDecision).toBe('deny');
    expect(hookSpecificOutput.permissionDecisionReason).toBe(
      'AEGIS checks Bash commands only. Run this command with the Bash tool so the policy can check it.',
    );
    expect(state.output.join('')).not.toContain('PRIVATE');
  });
  it('Windows Electron fd constructor failure emits only fixed deny with code two', async () => {
    const output = [],
      evaluate = vi.fn();
    hook._setDepsForTest({
      runtime: { platform: 'win32', versions: { electron: '45.0.0' } },
      createSocket: () => {
        throw Error('PRIVATE_FD_CONSTRUCTOR');
      },
      evaluate,
    });
    expect(await hook.handleActionPolicyHook(args, (text) => output.push(text))).toBe(2);
    expect(output.map(JSON.parse)).toEqual([deny]);
    expect(evaluate).not.toHaveBeenCalled();
  });
  it('Windows Electron fd reader delivers the exact inherited request instead of synthetic EOF', async () => {
    const input = new PassThrough(),
      fallback = new PassThrough();
    fallback.end();
    const createSocket = vi.fn(() => input),
      output = [];
    let captured;
    hook._setDepsForTest({
      runtime: { platform: 'win32', versions: { electron: '45.0.0' }, stdin: fallback },
      createSocket,
      evaluate: async (_file, raw) => {
        captured = Buffer.from(raw);
        return { decision: 'allow' };
      },
    });
    const done = hook.handleActionPolicyHook(args, (text) => output.push(text));
    const expected = Buffer.alloc(311, 65);
    input.end(expected);
    expect(await done).toBe(0);
    expect(createSocket).toHaveBeenCalledExactlyOnceWith({
      fd: 0,
      readable: true,
      writable: false,
    });
    expect(captured).toEqual(expected);
    expect(JSON.parse(output[0]).hookSpecificOutput.permissionDecision).toBe('allow');
    captured.fill(0);
    expected.fill(0);
  });
  it.each([
    { platform: 'win32', versions: {} },
    { platform: 'linux', versions: { electron: '45.0.0' } },
  ])('Windows Electron fd selection preserves ordinary runtime %#', async (runtime) => {
    const input = new PassThrough(),
      createSocket = vi.fn();
    hook._setDepsForTest({
      runtime: { ...runtime, stdin: input },
      createSocket,
      evaluate: async () => ({ decision: 'deny' }),
    });
    const output = [];
    const done = hook.handleActionPolicyHook(args, (text) => output.push(text));
    input.end('{}');
    expect(await done).toBe(0);
    expect(createSocket).not.toHaveBeenCalled();
    expect(output.map(JSON.parse)).toEqual([deny]);
  });
  it.each(['error', 'oversize', 'deadline'])(
    'Windows Electron fd reader closes on %s with fixed deny',
    async (failure) => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
      const input = new PassThrough(),
        evaluate = vi.fn(),
        output = [];
      hook._setDepsForTest({
        runtime: { platform: 'win32', versions: { electron: '45.0.0' } },
        createSocket: () => input,
        evaluate,
      });
      const done = hook.handleActionPolicyHook(args, (text) => output.push(text));
      if (failure === 'error') input.destroy(Error('PRIVATE_FD_ERROR'));
      else if (failure === 'oversize') input.write(Buffer.alloc(65537));
      else await vi.advanceTimersByTimeAsync(1500);
      expect(await done).toBe(2);
      expect(input.destroyed).toBe(true);
      expect(evaluate).not.toHaveBeenCalled();
      expect(output.map(JSON.parse)).toEqual([deny]);
    },
  );
  it.each(['allow', 'ask', 'deny'])(
    'emits only the official %s decision without evaluator detail',
    async (decision) => {
      const t = setup(async () => ({
        decision,
        reason: 'PRIVATE_REASON',
        payload: 'PRIVATE_SECRET',
      }));
      const done = t.run();
      t.input.end('PRIVATE_INPUT');
      expect(await done).toBe(0);
      expect(t.output).toHaveLength(1);
      expect(JSON.parse(t.output[0]).hookSpecificOutput).toMatchObject({
        hookEventName: 'PreToolUse',
        permissionDecision: decision,
      });
      expect(t.output[0]).not.toContain('PRIVATE');
    },
  );

  it.each([null, {}, { decision: 'defer' }, { decision: 'constructor' }])(
    'rejects unsupported evaluator result %#',
    async (result) => {
      const t = setup(async () => result);
      const done = t.run();
      t.input.end('{}');
      expect(await done).toBe(2);
      expect(t.output.map(JSON.parse)).toEqual([deny]);
    },
  );

  it('denies evaluator exceptions without disclosing exception text', async () => {
    const t = setup(() => {
      throw new Error('PRIVATE_EXCEPTION');
    });
    const done = t.run();
    t.input.end('{}');
    expect(await done).toBe(2);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
  });

  it('rejects oversized input before evaluating it and releases stdin', async () => {
    const evaluate = vi.fn();
    const t = setup(evaluate);
    const done = t.run();
    t.input.write(Buffer.alloc(hook.LIMITS.inputBytes + 1, 65));
    expect(await done).toBe(2);
    expect(evaluate).not.toHaveBeenCalled();
    expect(t.input.destroyed).toBe(true);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
  });

  it('denies stream errors and closes without leaked listeners', async () => {
    const t = setup(vi.fn());
    const done = t.run();
    t.input.destroy(new Error('PRIVATE_STREAM_FAILURE'));
    expect(await done).toBe(2);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
    expect(t.input.listenerCount('data')).toBe(0);
    expect(t.input.listenerCount('end')).toBe(0);
  });

  it('denies a stream closed without EOF', async () => {
    const t = setup(vi.fn());
    const done = t.run();
    t.input.destroy();
    expect(await done).toBe(2);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
  });

  it('absorbs an already queued stream error when invalid arguments settle first', async () => {
    const t = setup(vi.fn());
    t.input.destroy(new Error('PRIVATE_QUEUED_ERROR'));
    expect(await t.run([])).toBe(2);
    await new Promise(setImmediate);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
    expect(t.input.listenerCount('error')).toBe(0);
    expect(t.input.listenerCount('close')).toBe(0);
  });

  it('absorbs a late error after the deadline until the stream closes', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    const t = setup(vi.fn());
    const done = t.run();
    vi.advanceTimersByTime(hook.LIMITS.deadlineMs);
    expect(() => t.input.emit('error', new Error('PRIVATE_LATE_ERROR'))).not.toThrow();
    expect(await done).toBe(2);
    await new Promise(setImmediate);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
    expect(t.input.listenerCount('error')).toBe(0);
    expect(t.input.listenerCount('close')).toBe(0);
  });

  it('uses one deadline across stdin and evaluation and never emits a late allow', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    let complete;
    const evaluate = vi.fn(
      () =>
        new Promise((resolve) => {
          complete = resolve;
        }),
    );
    const t = setup(evaluate);
    const done = t.run();
    await vi.advanceTimersByTimeAsync(1000);
    t.input.end('{}');
    await new Promise(setImmediate);
    expect(evaluate).toHaveBeenCalledOnce();
    await vi.advanceTimersByTimeAsync(500);
    expect(await done).toBe(2);
    complete({ decision: 'allow' });
    await new Promise(setImmediate);
    expect(t.output.map(JSON.parse)).toEqual([deny]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each([[], ['--action-policy-hook'], [...args, 'PRIVATE_EXTRA'], ['--wrong', 'PRIVATE']])(
    'denies malformed arguments %# without reading input',
    async (argv) => {
      const evaluate = vi.fn();
      const t = setup(evaluate);
      expect(await t.run(argv)).toBe(2);
      expect(t.input.destroyed).toBe(true);
      expect(evaluate).not.toHaveBeenCalled();
      expect(t.output.map(JSON.parse)).toEqual([deny]);
    },
  );
});

describe('action policy Node CLI', () => {
  it.each(['allow', 'ask', 'deny'])(
    'runs an exact %s rule through the production entry',
    async (decision) => {
      const directory = mkdtempSync(path.join(tmpdir(), 'aegis-policy-hook-'));
      tempDirs.push(directory);
      const policyPath = path.join(directory, 'policy.json');
      const toolInput = { command: 'echo PRIVATE_COMMAND' };
      writeFileSync(
        policyPath,
        JSON.stringify({
          schemaVersion: 1,
          cwd: process.cwd(),
          defaultDecision: 'deny',
          rules: [{ tool: 'Bash', input: toolInput, decision }],
        }),
      );
      const result = await launch(
        ['--action-policy-hook', policyPath],
        JSON.stringify({
          hook_event_name: 'PreToolUse',
          session_id: 'PRIVATE_SESSION',
          tool_use_id: 'PRIVATE_TOOL_ID',
          cwd: process.cwd(),
          tool_name: 'Bash',
          tool_input: toolInput,
        }),
      );
      expect(result.code).toBe(0);
      expect(result.stderr).toBe('');
      const output = result.stdout.trim().split('\n').map(JSON.parse);
      expect(output).toHaveLength(1);
      expect(output[0].hookSpecificOutput.permissionDecision).toBe(decision);
      expect(result.stdout).not.toContain('PRIVATE');
    },
  );

  it('terminates hung stdin with an explicit blocking response', async () => {
    const result = await launch(args, '{"PRIVATE":"', true);
    expect(result.code).toBe(2);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toEqual(deny);
  }, 8000);

  it('rejects invalid arguments with blocking output through the real entry', async () => {
    const result = await launch(['--action-policy-hook'], 'PRIVATE');
    expect(result.code).toBe(2);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toEqual(deny);
  });

  it.each(['PRIVATE_ARG', '--action-mcp-stdio'])(
    'blocks a misplaced policy hook after %s through the real entry',
    async (prefix) => {
      const result = await launch(
        [prefix, '--action-policy-hook', 'PRIVATE_POLICY_PATH'],
        'PRIVATE',
      );
      expect(result.code).toBe(2);
      expect(result.stderr).toBe('');
      expect(JSON.parse(result.stdout)).toEqual(deny);
    },
  );

  it.each([
    { argv: ['--action-policy-hook', 'PRIVATE_POLICY_PATH', '--gemini-beforetool-hook'] },
    { argv: ['--gemini-beforetool-hook', 'PRIVATE_POLICY_PATH', '--action-policy-hook'] },
  ])('blocks an ambiguous hook invocation %# through the real entry', async ({ argv }) => {
    const result = await launch(argv, 'PRIVATE');
    expect(result.code).toBe(2);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toEqual(deny);
  });
});
