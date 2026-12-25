import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { dump } from 'js-yaml';
import ruleLoader from '../../src/main/rule-loader.js';

// The loader calls the CommonJS export, not the ESM interop wrapper.
const logger = require('../../src/main/logger.js');
const SCHEMA = path.resolve(__dirname, '../../rules/_schema.json');

function rule(id, overrides = {}) {
  return {
    id,
    name: `Fixture ${id}`,
    pattern: `${id}$`,
    reason: 'Disposable fixture',
    category: 'secrets',
    ...overrides,
  };
}

function document(rules) {
  return { version: 1, category: 'secrets', description: 'Disposable fixture', rules };
}

describe('rule-loader — YAML failure boundaries (#73)', () => {
  let directory;
  let warnings;

  beforeEach(() => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'aegis-yaml-cases-'));
    fs.copyFileSync(SCHEMA, path.join(directory, '_schema.json'));
    warnings = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    // The coherent baseline every rejected reload must keep.
    write('control.yaml', document([rule('TS900')]));
    ruleLoader.reloadRules(directory);
  });

  afterEach(() => {
    if (directory) {
      ruleLoader.reloadRules(path.join(directory, 'absent'));
      fs.rmSync(directory, { recursive: true, force: true });
    }
    vi.restoreAllMocks();
  });

  function write(name, contents) {
    fs.writeFileSync(
      path.join(directory, name),
      typeof contents === 'string' ? contents : dump(contents),
      'utf8',
    );
  }

  function expectRejected(message) {
    const before = ruleLoader.getAllRules(directory);
    const loaded = ruleLoader.reloadRules(directory);
    expect(loaded).toBe(before);
    expect([...loaded.keys()]).toEqual(['TS900']);
    expect(ruleLoader.getRuleLoadStatus().result).toBe('retained');
    expect(ruleLoader.getRulesByCategory('secrets', directory).map((r) => r.id)).toEqual(['TS900']);
    const code =
      message === 'Failed to parse'
        ? 'rule-parse-failed'
        : message === 'Invalid ruleset'
          ? 'rule-validation-failed'
          : expect.any(String);
    expect(warnings).toHaveBeenCalledWith(
      'rule-loader',
      message,
      expect.objectContaining({ code }),
    );
    expect(JSON.stringify(warnings.mock.calls)).not.toContain('bad.yaml');
  }

  it.each([
    ['invalid indentation', 'rules:\n  - id: TS001\n   name: misplaced\n'],
    ['unterminated sequence', 'rules: [\n'],
  ])('rejects %s and keeps the last valid rules', (_label, source) => {
    write('bad.yaml', source);
    expectRejected('Failed to parse');
  });

  it.each([
    ['zero-byte file', ''],
    ['comment-only file', '# No rules here\n'],
    ['empty YAML document', '---\n'],
  ])('rejects a %s', (_label, source) => {
    write('bad.yaml', source);
    // Blank input may fail in the YAML parser; an explicit null document reaches
    // schema validation. Both must warn and keep the last valid rules.
    expectRejected(expect.any(String));
  });

  it.each(['version', 'category', 'description', 'rules'])(
    'rejects a document missing required field %s',
    (field) => {
      const source = document([rule('TS001')]);
      delete source[field];
      write('bad.yaml', source);
      expectRejected('Invalid ruleset');
    },
  );

  it.each(['id', 'name', 'pattern', 'reason', 'category'])(
    'rejects a document containing a rule without %s',
    (field) => {
      const incomplete = rule('TS001');
      delete incomplete[field];
      write('bad.yaml', document([incomplete]));
      expectRejected('Invalid ruleset');
    },
  );

  it('warns on a real duplicate, keeps the first rule and indexes only accepted rules', () => {
    write(
      'duplicates.yaml',
      document([
        rule('TS001', { name: 'First', pattern: 'first$', category: 'ssh' }),
        rule('TS001', { name: 'Replacement', pattern: 'replacement$', category: 'cloud' }),
        rule('TS002'),
      ]),
    );
    const loaded = ruleLoader.reloadRules(directory);
    expect([...loaded.keys()].sort()).toEqual(['TS001', 'TS002', 'TS900']);
    expect(loaded.get('TS001')).toMatchObject({ name: 'First', category: 'ssh' });
    expect(loaded.get('TS001').pattern.test('first')).toBe(true);
    expect(loaded.get('TS001').pattern.test('replacement')).toBe(false);
    expect(ruleLoader.getRulesByCategory('ssh', directory).map((r) => r.id)).toEqual(['TS001']);
    expect(ruleLoader.getRulesByCategory('cloud', directory)).toEqual([]);
    expect(warnings.mock.calls.filter((c) => c[1] === 'Duplicate rule ID — skipping')).toEqual([
      ['rule-loader', 'Duplicate rule ID — skipping', { code: 'rule-duplicate-id' }],
    ]);
  });

  it('rejects the whole schema-invalid document even when valid rules surround the bad one', () => {
    write('bad.yaml', document([rule('TS001'), rule('BADID'), rule('TS002')]));
    expectRejected('Invalid ruleset');
  });

  it('rejects the whole load for one invalid regex, even beside valid rules', () => {
    write(
      'bad.yaml',
      document([
        rule('TS001'),
        rule('TS002', { pattern: 'WATCHED_SECRET_PATTERN_CANARY[' }),
        rule('TS003'),
      ]),
    );
    expectRejected('Invalid pattern in rule');
    expect(ruleLoader.getRuleLoadStatus()).toEqual({
      result: 'retained',
      reason: 'rule-pattern-invalid',
    });
    expect(JSON.stringify(warnings.mock.calls)).not.toContain('WATCHED_SECRET_PATTERN_CANARY');
  });

  describe('reload transitions (#1215)', () => {
    const ids = () => [...ruleLoader.getAllRules(directory).keys()].sort();
    const indexed = () =>
      ruleLoader
        .getRulesByCategory('secrets', directory)
        .map((r) => r.id)
        .sort();
    const status = () => ruleLoader.getRuleLoadStatus();

    it('keeps the last valid rules through a truncated write and then loads the repaired file', () => {
      write('control.yaml', 'version: 1\nrules:\n  - id: [');
      ruleLoader.reloadRules(directory);
      expect(ids()).toEqual(['TS900']);
      expect(indexed()).toEqual(['TS900']);
      expect(status()).toEqual({ result: 'retained', reason: 'rule-parse-failed' });

      write('control.yaml', document([rule('TS901'), rule('TS902')]));
      ruleLoader.reloadRules(directory);
      expect(ids()).toEqual(['TS901', 'TS902']);
      expect(indexed()).toEqual(['TS901', 'TS902']);
      expect(status()).toEqual({ result: 'loaded', reason: null });
    });

    it.each([
      ['missing', () => fs.rmSync(path.join(directory, '_schema.json')), 'rule-schema-missing'],
      ['truncated', () => write('_schema.json', '{"type":'), 'rule-schema-load-failed'],
    ])('keeps the last valid rules when the schema is %s', (_label, damage, reason) => {
      damage();
      ruleLoader.reloadRules(directory);
      expect(ids()).toEqual(['TS900']);
      expect(status()).toEqual({ result: 'retained', reason });
    });

    it('treats a listed file that disappears before its read as a failed load', () => {
      write('gone.yaml', document([rule('TS901')]));
      ruleLoader.reloadRules(directory);
      const readdir = fs.readdirSync.bind(fs);
      vi.spyOn(fs, 'readdirSync').mockImplementationOnce((...args) => {
        const files = readdir(...args);
        fs.rmSync(path.join(directory, 'gone.yaml'));
        return files;
      });
      ruleLoader.reloadRules(directory);
      expect(ids()).toEqual(['TS900', 'TS901']);
      expect(status()).toEqual({ result: 'retained', reason: 'rule-file-read-failed' });

      // The next pass sees a stable directory without the file: an accepted removal.
      ruleLoader.reloadRules(directory);
      expect(ids()).toEqual(['TS900']);
      expect(indexed()).toEqual(['TS900']);
      expect(status().result).toBe('loaded');
    });

    it('refuses a load when the file list changes before it finishes', () => {
      const readdir = fs.readdirSync.bind(fs);
      vi.spyOn(fs, 'readdirSync').mockImplementationOnce((...args) => {
        const files = readdir(...args);
        write('late.yaml', document([rule('TS901')]));
        return files;
      });
      ruleLoader.reloadRules(directory);
      expect(ids()).toEqual(['TS900']);
      expect(status()).toEqual({ result: 'retained', reason: 'rule-directory-changed' });
    });

    it('accepts removal of the last file as a valid empty set and does not reread it on use', () => {
      fs.rmSync(path.join(directory, 'control.yaml'));
      expect(ruleLoader.reloadRules(directory).size).toBe(0);
      expect(indexed()).toEqual([]);
      expect(status()).toEqual({ result: 'loaded', reason: null });

      const readdir = vi.spyOn(fs, 'readdirSync');
      expect(ids()).toEqual([]);
      expect(readdir).not.toHaveBeenCalled();

      write('bad.yaml', 'rules: [\n');
      ruleLoader.reloadRules(directory);
      expect(status().result).toBe('retained');
    });

    it('reports a failed first load as unavailable, limits retries, and recovers', () => {
      ruleLoader.reloadRules(path.join(directory, 'absent'));
      write('bad.yaml', 'rules: [\n');
      const clock = vi.spyOn(Date, 'now').mockReturnValue(1_000_000);
      expect(ruleLoader.getAllRules(directory).size).toBe(0);
      expect(status()).toEqual({ result: 'unavailable', reason: 'rule-parse-failed' });

      fs.rmSync(path.join(directory, 'bad.yaml'));
      clock.mockReturnValue(1_004_999);
      expect(ruleLoader.getAllRules(directory).size).toBe(0);
      clock.mockReturnValue(1_005_000);
      expect(ids()).toEqual(['TS900']);
      expect(status().result).toBe('loaded');
    });

    it('applies saved rule states even when the files cannot be reloaded', () => {
      const production = path.resolve(__dirname, '../../rules');
      let overrides = { AI001: false };
      ruleLoader.setRuleOverridesProvider(() => overrides);
      try {
        expect(ruleLoader.reloadRules().get('AI001').enabled).toBe(false);
        const readdir = fs.readdirSync.bind(fs);
        vi.spyOn(fs, 'readdirSync').mockImplementation((target, ...args) => {
          if (path.resolve(String(target)) === production) throw new Error('EACCES');
          return readdir(target, ...args);
        });
        overrides = { AI002: false };
        const retained = ruleLoader.reloadRules();
        expect(status().result).toBe('retained');
        expect(retained.get('AI001').enabled).toBe(true);
        expect(retained.get('AI002').enabled).toBe(false);
        expect(ruleLoader.getRulesByCategory('ai-config')).toContain(retained.get('AI002'));
      } finally {
        vi.mocked(fs.readdirSync).mockRestore?.();
        ruleLoader.setRuleOverridesProvider(null);
      }
    });
  });
});
