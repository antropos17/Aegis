'use strict';

const engine = require('minimatch-engine');

// ASAR, dir-compare and filelist still call the CommonJS export directly.
// Preserve the upstream namespace without mutating the engine.
module.exports = Object.assign((...args) => engine.minimatch(...args), engine);
