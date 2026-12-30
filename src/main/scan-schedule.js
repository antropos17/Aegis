/** Timing shared by the scheduler and its reported observation cadence. */
const STARTUP_MS = Object.freeze({ process: 3000, files: 8000, polling: 12000 });
const WARMUP_MS = 60000;

/** Longest planned process-scan gap during startup: the first population precedes
 * polling startup by a fixed delay, and one interval follows. Every later scan keeps
 * the configured interval, including across the warmup transition.
 * @param {number} targetMs Configured scan interval.
 * @returns {number} Startup gap bound in milliseconds.
 * @since 0.28.1-beta
 */
function startupProcessGapMs(targetMs) {
  return STARTUP_MS.polling - STARTUP_MS.process + targetMs;
}

module.exports = { STARTUP_MS, WARMUP_MS, startupProcessGapMs };
