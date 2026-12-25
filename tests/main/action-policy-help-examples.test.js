import { afterEach, beforeEach, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { builtInPolicyExamples } from '../../frontend/observatory/runtime/claude-hook-guide.ts';

const require = createRequire(import.meta.url);
const { evaluateActionPolicy } = require('../../src/main/action-policy');
let root;
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'aegis-policy-help-'));
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

const REASONS = [
  [
    'project-review-ordinary',
    'project-review-ordinary',
    'project-review-script',
    'project-review-edit',
  ],
  ['project-deny-sensitive', 'project-deny-destructive', 'project-deny-destructive'],
  ['project-deny-unsupported', 'project-deny-unsupported', 'project-deny-unsupported'],
];

async function evaluate(command, extra = {}) {
  const file = path.join(root, 'policy.json');
  fs.writeFileSync(
    file,
    JSON.stringify({ schemaVersion: 2, cwd: root, profile: 'aegis-windows-project-review-v1' }),
  );
  const request = {
    hook_event_name: 'PreToolUse',
    session_id: 'session',
    tool_use_id: 'tool',
    tool_name: 'Bash',
    cwd: root,
    tool_input: { command },
    ...extra,
  };
  return evaluateActionPolicy(file, Buffer.from(JSON.stringify(request)));
}

it('shows in-app examples that match the real built-in policy decisions', async () => {
  for (const [group, { decision, commands }] of builtInPolicyExamples.entries())
    for (const [index, command] of commands.entries())
      expect(await evaluate(command), command).toEqual({
        decision,
        reason: REASONS[group][index],
      });
});

it('denies the PowerShell and other-folder requests the help describes', async () => {
  expect(await evaluate('git status', { tool_name: 'PowerShell' })).toEqual({
    decision: 'deny',
    reason: 'surface-unsupported',
  });
  expect(await evaluate('git status', { cwd: path.dirname(root) })).toEqual({
    decision: 'deny',
    reason: 'scope-mismatch',
  });
});
