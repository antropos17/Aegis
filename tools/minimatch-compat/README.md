# Build tool compatibility

The private `minimatch` package delegates to `minimatch-engine` (upstream
minimatch 11.0.13). ASAR 3, dir-compare 4 and filelist 1 still call the CommonJS
export as a function. The adapter exposes that function with the upstream
namespace. ES modules and declarations re-export the upstream package directly.

The [glob adapter](../glob-compat/index.cjs) delegates traversal and exclusions
to `glob-engine` (upstream glob 14.0.9). ASAR 3 promisifies `glob.glob`.
Rimraf 2 calls the module with a callback and uses `sync` and `hasMagic`.
The adapter supports these callers, including native Windows path separators
and brace expansion. Modern glob uses the upstream matcher directly through
the namespace, so no parsed-pattern conversion is needed.

Both adapters are private development dependencies. Their versions append
`-aegis.1` to the upstream version. Root npm overrides select the local packages
for build tools and `.npmrc` enables `install-links` to pack them on a clean
install. Review the callers when upgrading the engines or their consumers.
Neither adapter belongs in the packaged application.

After `npm ci`, run `npx vitest run tests/main/minimatch-build-compat.test.js`.
The suite checks dependency resolution, file exclusions, cleanup, directory
comparison, electron-builder filters, ASAR contents and unpacked files.
