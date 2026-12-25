// @ts-check
'use strict';

/**
 * @file rule-generation.js
 * @module main/rule-generation
 * @description Reads one rules directory into a complete candidate: YAML files validated
 *   against JSON Schema, patterns compiled to RegExp and rules indexed by category.
 *   Holds no state; rule-loader.js decides whether a candidate becomes active.
 * @since v0.27.0-beta
 */

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const Ajv = require('ajv');
const logger = require('./logger');
const { readBoundedConfigFile, readBoundedArchiveFile } = require('./bounded-config-file');

/**
 * @typedef {object} LoadedRule
 * @property {string}   id       - Unique rule ID (e.g. "AI001")
 * @property {string}   name     - Human-readable rule name
 * @property {RegExp}   pattern  - Compiled regex pattern
 * @property {string}   reason   - Why the file is sensitive
 * @property {string}   category - Rule category
 * @property {string}   risk     - Risk level (critical/high/medium/low)
 * @property {string[]} tags     - Optional tags
 * @property {boolean}  enabled  - Whether the rule is active
 * @property {string}   platform - Target platform
 */

/**
 * @typedef {object} RuleGeneration One completely validated load of one directory.
 * @property {string} dir
 * @property {Map<string, LoadedRule>} rules
 * @property {Map<string, LoadedRule[]>} categories
 * @property {Map<string, boolean>} fileEnabled - Enable state from the files, before saved overrides
 */

/** @type {string} */
const DEFAULT_RULES_DIR = path.join(__dirname, '..', '..', 'rules');

/** @param {string} filename @returns {string} */
function readRuleFile(filename) {
  return /[/\\]app\.asar[/\\]/.test(__dirname) && path.dirname(filename) === DEFAULT_RULES_DIR
    ? readBoundedArchiveFile(filename)
    : readBoundedConfigFile(filename);
}

/** Stops a load; `code` is the only detail that leaves this module. */
class RuleLoadError extends Error {
  /** @param {string} message @param {string} code @param {number} [issues] */
  constructor(message, code, issues) {
    super(message);
    this.code = code;
    this.issues = issues;
  }
}

/**
 * Builds a category-to-rules index from the given rule map.
 * Provides O(1) lookup by category instead of O(N) filtering.
 * @param {Map<string, LoadedRule>} rules - Rule map to index
 * @returns {Map<string, LoadedRule[]>}
 */
function buildCategoryIndex(rules) {
  /** @type {Map<string, LoadedRule[]>} */
  const index = new Map();
  for (const rule of rules.values()) {
    const bucket = index.get(rule.category);
    if (bucket) {
      bucket.push(rule);
    } else {
      index.set(rule.category, [rule]);
    }
  }
  return index;
}

/**
 * Initializes the Ajv validator from _schema.json.
 * @param {string} schemaPath - Path to the JSON Schema file
 * @returns {import('ajv').ValidateFunction}
 */
function initValidator(schemaPath) {
  const schemaText = readRuleFile(schemaPath);
  const schema = JSON.parse(schemaText);
  const ajv = new Ajv({ useDefaults: true });
  return ajv.compile(schema);
}

/**
 * Compiles a pattern string into a case-insensitive RegExp.
 * @param {string} patternStr - Regex pattern as string (no slashes)
 * @returns {RegExp}
 * @throws {SyntaxError} If the pattern is invalid regex
 */
function compilePattern(patternStr) {
  return new RegExp(patternStr, 'i');
}

/**
 * Runs one load step and replaces its exception with a fixed message and code.
 * @template T
 * @param {string} message
 * @param {string} code
 * @param {() => T} step
 * @returns {T}
 */
function loadStep(message, code, step) {
  try {
    return step();
  } catch {
    // Filesystem, YAML and RegExp causes can expose private paths or rule text.
    throw new RuleLoadError(message, code);
  }
}

/** @param {string} rulesDir @returns {string[]} Ruleset filenames in directory order. */
function listRuleFiles(rulesDir) {
  return loadStep('Failed to read directory', 'rule-directory-read-failed', () =>
    fs.readdirSync(rulesDir).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml')),
  );
}

/**
 * Loads all YAML ruleset files from a directory, validates them, and
 * compiles pattern strings into RegExp objects. Publishes nothing.
 *
 * @param {string} rulesDir - Directory to scan
 * @returns {RuleGeneration} A complete candidate
 * @throws {RuleLoadError} If any part of the directory cannot be read or validated
 */
function loadGeneration(rulesDir) {
  const files = listRuleFiles(rulesDir);
  const schemaPath = path.join(rulesDir, '_schema.json');
  if (!fs.existsSync(schemaPath))
    throw new RuleLoadError('Schema not found', 'rule-schema-missing');
  const validate = loadStep('Failed to load schema', 'rule-schema-load-failed', () =>
    initValidator(schemaPath),
  );

  /** @type {Map<string, LoadedRule>} */
  const rules = new Map();
  for (const file of files) {
    const content = loadStep('Failed to read ruleset', 'rule-file-read-failed', () =>
      readRuleFile(path.join(rulesDir, file)),
    );
    /** @type {{ rules: Array<{ id: string; name: string; pattern: string; reason: string; category: string; risk?: string; tags?: string[]; enabled?: boolean; platform?: string }> }} */
    const doc = loadStep(
      'Failed to parse',
      'rule-parse-failed',
      () => /** @type {*} */ (yaml.load(content)),
    );
    if (!validate(doc))
      throw new RuleLoadError(
        'Invalid ruleset',
        'rule-validation-failed',
        validate.errors?.length || 0,
      );

    for (const rawRule of doc.rules) {
      if (rules.has(rawRule.id)) {
        logger.warn('rule-loader', 'Duplicate rule ID — skipping', { code: 'rule-duplicate-id' });
        continue;
      }
      rules.set(rawRule.id, {
        id: rawRule.id,
        name: rawRule.name,
        pattern: loadStep('Invalid pattern in rule', 'rule-pattern-invalid', () =>
          compilePattern(rawRule.pattern),
        ),
        reason: rawRule.reason,
        category: rawRule.category,
        risk: rawRule.risk || 'medium',
        tags: rawRule.tags || [],
        enabled: rawRule.enabled !== undefined ? rawRule.enabled : true,
        platform: rawRule.platform || 'all',
      });
    }
  }

  // A file added or removed meanwhile would make this a mix of two directory states.
  if (listRuleFiles(rulesDir).sort().join('\n') !== [...files].sort().join('\n'))
    throw new RuleLoadError('Rule files changed while loading', 'rule-directory-changed');

  return {
    dir: rulesDir,
    rules,
    categories: buildCategoryIndex(rules),
    fileEnabled: new Map([...rules.values()].map((rule) => [rule.id, rule.enabled])),
  };
}

module.exports = { DEFAULT_RULES_DIR, RuleLoadError, loadGeneration };
