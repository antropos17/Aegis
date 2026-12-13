'use strict';

const path = require('node:path');
const { callbackify } = require('node:util');
const engine = require('glob-engine');

const windows = process.platform === 'win32';
const defaults = { windowsPathsNoEscape: windows, magicalBraces: true };
const slash = (value) => (windows ? value.replaceAll('\\', '/') : value);

function traversal(pattern, options) {
  const opts = { ...defaults, ...options };
  // ASAR passes a literal source directory followed by /**/*. Walking from
  // that directory keeps relative ignores effective even across drives.
  const tail = '/**/*';
  if (
    !opts.cwd &&
    typeof pattern === 'string' &&
    path.isAbsolute(pattern) &&
    pattern.endsWith(tail)
  ) {
    opts.cwd = pattern.slice(0, 1 - tail.length);
    opts.absolute = true;
    pattern = '**/*';
  }
  // An absolute ignore may contain the literal cwd, including braces.
  // Match its suffix relative to cwd without expanding that prefix.
  if (
    typeof opts.cwd === 'string' &&
    (typeof opts.ignore === 'string' || Array.isArray(opts.ignore))
  ) {
    const prefix = slash(path.resolve(opts.cwd) + path.sep).replace(/\/+$/, '/');
    opts.ignore = [opts.ignore]
      .flat()
      .map((item) => (slash(item).startsWith(prefix) ? slash(item).slice(prefix.length) : item));
  }
  return [pattern, opts];
}

// glob 7 used forward slashes on Windows, including for relative results.
const paths = (results) =>
  windows ? results.map((item) => (typeof item === 'string' ? slash(item) : item)) : results;
const search = async (pattern, options) => paths(await engine.glob(...traversal(pattern, options)));
const withCallback = callbackify(search);
const glob = (pattern, options, callback) => {
  if (typeof options === 'function') return withCallback(pattern, {}, options);
  return callback ? withCallback(pattern, options, callback) : search(pattern, options);
};

// ASAR 3 promisifies .glob, while rimraf 2 calls the module directly.
module.exports = Object.assign(glob, engine, {
  glob,
  sync: (pattern, options) => paths(engine.globSync(...traversal(pattern, options))),
  hasMagic: (pattern, options) => engine.hasMagic(pattern, { ...defaults, ...options }),
});
