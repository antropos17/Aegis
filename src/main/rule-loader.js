// @ts-check
'use strict';

/**
 * @file rule-loader.js
 * @module main/rule-loader
 * @description Owns the active file rules. A load is accepted as a whole or rejected as a
 *   whole: any unreadable or invalid file keeps the last validated rules of the same
 *   directory in use. Reading and validation live in rule-generation.js.
 */

const logger = require('./logger');
const { DEFAULT_RULES_DIR, RuleLoadError, loadGeneration } = require('./rule-generation');

/** @typedef {import('./rule-generation').LoadedRule} LoadedRule */
/** @typedef {import('./rule-generation').RuleGeneration} RuleGeneration */

/**
 * @typedef {object} RuleLoadStatus
 * @property {'loaded'|'retained'|'unavailable'} result - `retained`: the last load failed and the previous rules stay active
 * @property {string|null} reason - Fixed code of the failure, never a path or file content
 */

/** Failed first loads are retried on use, but not on every classified file event. */
const COLD_RETRY_MS = 5000;

/** Tracked apart from its size: a valid directory can hold zero rules. @type {RuleGeneration | null} */
let generation = null;

/** @type {RuleLoadStatus} */
let loadStatus = { result: 'unavailable', reason: 'rules-not-loaded' };

/** @type {{dir: string, at: number} | null} */
let coldFailure = null;

/** @type {(() => Record<string, boolean>) | null} */
let ruleOverridesProvider = null;

/** Read persisted enable states through the main-process settings owner.
 * @param {(() => Record<string, boolean>) | null} provider
 * @returns {void} @since v0.16.0-alpha
 */
function setRuleOverridesProvider(provider) {
  ruleOverridesProvider = provider;
  if (generation) reloadRules(generation.dir);
}

/**
 * Applies saved enable states over the states from the files. Also runs on a retained
 * generation, so a failed disk reload never undoes a successful settings change.
 * @param {RuleGeneration} target
 * @returns {void}
 */
function applyOverrides(target) {
  const overrides = target.dir === DEFAULT_RULES_DIR ? ruleOverridesProvider?.() : null;
  for (const rule of target.rules.values())
    rule.enabled =
      overrides && Object.hasOwn(overrides, rule.id)
        ? overrides[rule.id]
        : target.fileEnabled.get(rule.id) !== false;
}

/**
 * Returns all active rules. Loads from disk until a first load succeeds; an empty map
 * means either a valid empty ruleset or no valid load yet, see {@link getRuleLoadStatus}.
 * @param {string} [rulesDir] - Optional custom rules directory
 * @returns {Map<string, LoadedRule>}
 */
function getAllRules(rulesDir = DEFAULT_RULES_DIR) {
  if (generation) return generation.rules;
  if (coldFailure?.dir === rulesDir && Date.now() - coldFailure.at < COLD_RETRY_MS)
    return new Map();
  return reloadRules(rulesDir);
}

/**
 * Returns rules filtered by category via pre-built index (O(1) lookup).
 * @param {string} category - Category to filter by
 * @param {string} [rulesDir] - Optional custom rules directory
 * @returns {LoadedRule[]}
 */
function getRulesByCategory(category, rulesDir) {
  getAllRules(rulesDir);
  return generation?.categories.get(category) || [];
}

/**
 * Returns a single rule by ID, or undefined if not found.
 * @param {string} id - Rule ID (e.g. "AI001")
 * @param {string} [rulesDir] - Optional custom rules directory
 * @returns {LoadedRule | undefined}
 */
function getRuleById(id, rulesDir) {
  return getAllRules(rulesDir).get(id);
}

/**
 * Loads all rules from disk and replaces the active set only if the whole load succeeds.
 * After a failure the last validated rules of the same directory stay active.
 * @param {string} [rulesDir] - Optional custom rules directory
 * @returns {Map<string, LoadedRule>} The rules active after the attempt
 */
function reloadRules(rulesDir = DEFAULT_RULES_DIR) {
  try {
    const candidate = loadGeneration(rulesDir);
    applyOverrides(candidate);
    generation = candidate;
    coldFailure = null;
    loadStatus = { result: 'loaded', reason: null };
  } catch (error) {
    if (!(error instanceof RuleLoadError)) throw error;
    logger.warn('rule-loader', error.message, {
      code: error.code,
      ...(error.issues === undefined ? {} : { issues: error.issues }),
    });
    if (generation?.dir === rulesDir) {
      applyOverrides(generation);
      loadStatus = { result: 'retained', reason: error.code };
    } else {
      generation = null;
      coldFailure = { dir: rulesDir, at: Date.now() };
      loadStatus = { result: 'unavailable', reason: error.code };
    }
  }
  return generation ? generation.rules : new Map();
}

/**
 * Outcome of the most recent load attempt.
 * @returns {RuleLoadStatus}
 * @since v0.27.0-beta
 */
function getRuleLoadStatus() {
  return { ...loadStatus };
}

module.exports = {
  getAllRules,
  getRulesByCategory,
  getRuleById,
  reloadRules,
  getRuleLoadStatus,
  setRuleOverridesProvider,
};
