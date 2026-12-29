'use strict';

/**
 * Published per-model pricing, in USD per 1,000,000 tokens, split into input
 * (prompt) and output (completion) rates.
 *
 * Claude rates checked 2026-12-25 against the provider pricing page below.
 * `cacheRead` is the cache-read multiplier on the input rate; it defaults to 0.1.
 * `longPrompt` replaces the rates when one request's whole prompt exceeds the limit.
 * GPT-6 rates carry their own check date. Older GPT and Gemini rates are still approximate authoring-time guesses (their inline
 * `TODO: verify pricing`) and none of these auto-refresh — confirm against the
 * provider's current price sheet before presenting any dollar figure as
 * authoritative.
 * @type {Readonly<Record<string, { input: number, output: number, cacheRead?: number, longPrompt?: { above: number, input: number, output: number }, verifiedAt?: string }>>}
 */
const MODEL_PRICING = Object.freeze({
  // Anthropic — Claude (USD / 1M tokens). Checked 2026-12-25:
  // https://platform.claude.com/docs/en/about-claude/pricing
  // Dated IDs resolve to these rows; unknown/new IDs use the estimated fallback.
  'claude-fable-5-2': { input: 8.0, output: 40.0, cacheRead: 0.025, verifiedAt: '2026-12-25' },
  'claude-mythos-5-2': { input: 8.0, output: 40.0, cacheRead: 0.025, verifiedAt: '2026-12-25' },
  'claude-fable-5-1': { input: 10.0, output: 50.0, cacheRead: 0.025, verifiedAt: '2026-12-25' },
  'claude-mythos-5-1': { input: 10.0, output: 50.0, cacheRead: 0.025, verifiedAt: '2026-12-25' },
  'claude-fable-5': { input: 10.0, output: 50.0, verifiedAt: '2026-12-25' },
  'claude-mythos-5': { input: 10.0, output: 50.0, verifiedAt: '2026-12-25' },
  'claude-opus-5-6': { input: 4.0, output: 20.0, cacheRead: 0.05, verifiedAt: '2026-12-25' },
  'claude-opus-5-5': { input: 4.0, output: 20.0, cacheRead: 0.05, verifiedAt: '2026-12-25' },
  'claude-opus-5': { input: 5.0, output: 25.0, verifiedAt: '2026-12-25' },
  'claude-sonnet-5-6': { input: 2.0, output: 10.0, cacheRead: 0.05, verifiedAt: '2026-12-25' },
  'claude-sonnet-5-5': { input: 2.0, output: 10.0, cacheRead: 0.05, verifiedAt: '2026-12-25' },
  'claude-sonnet-5': { input: 2.0, output: 10.0, verifiedAt: '2026-12-25' },
  'claude-haiku-5-5': {
    input: 0.1,
    output: 0.5,
    longPrompt: { above: 100_000, input: 0.5, output: 2.5 },
    verifiedAt: '2026-12-25',
  },
  'claude-opus-4-8': { input: 5.0, output: 25.0, verifiedAt: '2026-12-25' },
  'claude-opus-4-7': { input: 5.0, output: 25.0, verifiedAt: '2026-12-25' },
  'claude-opus-4-6': { input: 5.0, output: 25.0, verifiedAt: '2026-12-25' },
  'claude-opus-4-5': { input: 5.0, output: 25.0, verifiedAt: '2026-12-25' },
  'claude-sonnet-4-6': { input: 3.0, output: 15.0, verifiedAt: '2026-12-25' },
  'claude-sonnet-4-5': { input: 3.0, output: 15.0, verifiedAt: '2026-12-25' },
  'claude-haiku-4-5': { input: 1.0, output: 5.0, verifiedAt: '2026-12-25' },
  'claude-opus-4-1': { input: 15.0, output: 75.0, verifiedAt: '2026-12-25' },
  // OpenAI — GPT-6 standard tier (USD / 1M tokens). Checked 2026-12-29:
  // https://developers.openai.com/api/docs/pricing
  'gpt-6.3-astra': {
    input: 8,
    output: 40,
    cacheRead: 0.05,
    longPrompt: { above: 272_000, input: 16, output: 60 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6.2-astra': {
    input: 8,
    output: 40,
    cacheRead: 0.05,
    longPrompt: { above: 272_000, input: 16, output: 60 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6-astra': {
    input: 10,
    output: 50,
    cacheRead: 0.1,
    longPrompt: { above: 272_000, input: 20, output: 75 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6.2-sol': {
    input: 2,
    output: 10,
    cacheRead: 0.05,
    longPrompt: { above: 272_000, input: 4, output: 15 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6.1-sol': {
    input: 2,
    output: 10,
    cacheRead: 0.05,
    longPrompt: { above: 272_000, input: 4, output: 15 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6-sol': {
    input: 2,
    output: 10,
    cacheRead: 0.1,
    longPrompt: { above: 272_000, input: 4, output: 15 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6.1-terra': {
    input: 1,
    output: 5,
    cacheRead: 0.05,
    longPrompt: { above: 272_000, input: 2, output: 7.5 },
    verifiedAt: '2026-12-29',
  },
  'gpt-6-luna': {
    input: 0.1,
    output: 0.5,
    cacheRead: 0.1,
    longPrompt: { above: 272_000, input: 0.2, output: 0.75 },
    verifiedAt: '2026-12-29',
  },
  // OpenAI — older GPT (USD / 1M tokens). TODO: verify pricing.
  'gpt-4o': { input: 2.5, output: 10.0 },
  'gpt-4o-mini': { input: 0.15, output: 0.6 },
  // Google — Gemini (USD / 1M tokens). TODO: verify pricing.
  'gemini-1.5-pro': { input: 1.25, output: 5.0 },
});

/**
 * Fallback price applied to a model id absent from {@link MODEL_PRICING}. Using
 * it forces `estimated:true` on the resulting cost, because the rate itself is a
 * guess for an unknown model.
 *
 * TODO: verify pricing — placeholder mid-range rate, not a real quote.
 * @type {Readonly<{ input: number, output: number }>}
 */
const DEFAULT_PRICING = Object.freeze({ input: 3.0, output: 15.0 });

/**
 * Tokens per 1,000,000 — divisor turning a token count into the per-million
 * units {@link MODEL_PRICING} is quoted in.
 * @type {number}
 */
const TOKENS_PER_PRICED_UNIT = 1_000_000;

/** Resolve a model ID, or its undated form for a Claude snapshot such as
 * `claude-sonnet-4-5-20250929`. @param {string} model @returns {object|null} Price row.
 */
function priceFor(model) {
  if (typeof model !== 'string') return null;
  const undated = /^(claude-[a-z0-9-]+)-\d{8}$/.exec(model)?.[1];
  for (const id of [model, undated])
    if (id && Object.hasOwn(MODEL_PRICING, id)) return MODEL_PRICING[id];
  return null;
}

/** Price measured input categories using the existing local model table.
 * Claude cache rates checked 2026-12-25 against
 * https://platform.claude.com/docs/en/about-claude/pricing . Unknown models retain
 * fallback pricing without a cache discount.
 * @param {string} model Model ID.
 * @param {number} inputTokens Total input, including cache categories.
 * @param {number} outputTokens Output count.
 * @param {{uncached:number, read:number, write5m:number, write1h:number, writeUnknown:number}} [breakdown] Input categories.
 * @param {number} [promptTokens] Whole prompt of the priced request; defaults to `inputTokens`.
 * @returns {{costUsd:number, knownModel:boolean, pricingEstimated:boolean, cachePricingEstimated?:boolean}} Local estimate.
 * @since 0.18.0
 */
function computeCost(model, inputTokens, outputTokens, breakdown, promptTokens) {
  const valid = (value) => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  const input = valid(inputTokens) ? inputTokens : 0;
  const output = valid(outputTokens) ? outputTokens : 0;
  const row = priceFor(model);
  const knownModel = row !== null;
  const price = row ?? DEFAULT_PRICING;
  const long = row?.longPrompt;
  const rate = long && (valid(promptTokens) ? promptTokens : input) > long.above ? long : price;
  let pricedInput = input / TOKENS_PER_PRICED_UNIT;
  let cachePricingEstimated = false;
  if (breakdown) {
    const keys = ['uncached', 'read', 'write5m', 'write1h', 'writeUnknown'];
    const validBreakdown =
      typeof breakdown === 'object' &&
      !Array.isArray(breakdown) &&
      keys.every((key) => Object.hasOwn(breakdown, key) && valid(breakdown[key])) &&
      keys.reduce((total, key) => total + breakdown[key], 0) === input;
    if (validBreakdown && knownModel && (model.startsWith('claude-') || price.cacheRead)) {
      pricedInput =
        breakdown.uncached / TOKENS_PER_PRICED_UNIT +
        (breakdown.read / TOKENS_PER_PRICED_UNIT) * (price.cacheRead ?? 0.1) +
        (breakdown.write5m / TOKENS_PER_PRICED_UNIT) * 1.25 +
        (breakdown.write1h / TOKENS_PER_PRICED_UNIT) * 2 +
        (breakdown.writeUnknown / TOKENS_PER_PRICED_UNIT) * 1.25;
      cachePricingEstimated = breakdown.writeUnknown > 0;
    } else cachePricingEstimated = true;
  }
  const pricingEstimated = !knownModel || !price.verifiedAt || cachePricingEstimated;
  return {
    costUsd: pricedInput * rate.input + (output / TOKENS_PER_PRICED_UNIT) * rate.output,
    knownModel,
    pricingEstimated,
    ...(breakdown ? { cachePricingEstimated } : {}),
  };
}

module.exports = { MODEL_PRICING, DEFAULT_PRICING, computeCost };
