# Development workflow

## Checkout and source navigation

Start with [Current development context](current-context.md) for checkout
selection, source entrypoints, generated-inventory limits and historical records.
Reuse matching reports during read-only work; regenerate only when owning their
outputs. Verify optional commands in the selected checkout's `package.json`.

Derive current module and IPC counts with `npm run counts:check`.
Shared contracts live in `src/shared/types/` (8 TS files); this declaration is
checked by that gate.

Windows packaging also requires the .NET 10 SDK: its build hook publishes the
self-contained ETW helper before assembling the package. Ordinary tests and the
inbox process-helper build do not require this SDK. See
[the helper guide](../../sidecar/etw-file/README.md#ordinary-windows-packages).

## Skills and tool selection

Load the skill for the current task and only references needed for its decision.
The [skill catalog](../../tools/agent-skills/README.md) is the versioned source.
Local `.agents/skills` and `.claude/skills` are ignored installations; their paths
do not select the source checkout. Edit the catalog and preview synchronization
in the intended worktree. Preserve local customizations and do not force-add
installed copies. Repository agent definitions describe delegated roles;
invoke subagents and external AI CLIs only when the user requests delegation.

Follow the English working-language rule in [AGENTS.md](../../AGENTS.md#writing).
Authorized delegation briefs name the observable result, owned paths, existing
consumer, smallest useful checks and return evidence in English. Tell workers
that other contributors may be editing the repository: preserve their work and
coordinate shared paths. A role definition is a capability, not a requirement
to run that role on every task. Review only the requested or changed boundary;
broaden it for a concrete finding. Preserve required independent review for the
security contracts that explicitly require it.

| Task | First guidance or capability |
| --- | --- |
| Source navigation | `aegis-context`; `rg` for literals, Serena for symbols in large files |
| Reported regression | `aegis-diagnosing-bugs`; `testing` for the actual harness |
| Svelte implementation | `svelte-patterns`; connected Svelte docs/autofixer |
| Change review / readiness | `aegis-code-review` / `audit-check`, according to requested scope |
| Commit / full PR cycle | `commit-and-track` / local `ship`, using existing authorization |
| One-time CI or PR check | `ci-monitor` / `pr-monitor`; no recurring automation |
| Codex settings / other library APIs | Official OpenAI docs / Context7, using public questions |

Prefer built-in tools or an already connected integration before adding a plugin.
An exposed tool, installed plugin, authenticated connector and successful request
are separate observations. Use a harmless read in the needed scope to verify a
connection; plugin search results do not establish OAuth or write access. Preserve
existing models, permissions and unrelated integrations. An unavailable tool has
a direct CLI/search fallback where possible; record the missing evidence.
Resolve connector identity from the plugin's dependency metadata when checking
app permissions; a plugin ID and its underlying app ID can be different.

## Navigation and visualizations

After the ordinary root `npm ci`, install the optional, separately locked tools:

```sh
npm ci --prefix tools/development --ignore-scripts
npm run dev:context
npm run dev:map
```

Open `out/development/map.html`. It is an offline page with a dependency diagram,
a searchable module/check-scope table and literal IPC call sites. JSON and Mermaid
are written beside it. Outputs overwrite fixed files rather than accumulate runs.
No source bodies, credentials, telemetry or application data are included.

Dependency-cruiser uses the checkout's TypeScript and Svelte compilers. Its rules
reject renderer-to-main and shared-to-process-layer imports; cycles are warnings.
Svelte compiled imports are included in this graph. It does not prove runtime
reachability or capture computed imports, dependency injection or IPC data flow.
The IPC inventory separately extracts literal direct calls; inspect handlers and
senders for validation and sensitive data. Direct test imports are navigation
hints; absence means unknown, not untested. Coverage labels describe configuration,
not execution. JS `@ts-check` annotations and effective TS configuration are read;
Svelte template checks remain a separate command.

Use the smallest useful graph slice during implementation. Read full module bodies
only when necessary. Keep generated output local and regenerate after source or
configuration changes. Run `npm run dev:tools:test` to verify the inventory and
the architecture rules, including deliberately invalid import boundaries.

## Delivery loop

Start from the requested observable outcome and the nearest unfinished acceptance
row. In the existing task note or brief, name the real caller/consumer, owned
paths, the smallest relevant checks and the observation that finishes the task.
This is a short execution note, not an extra planning or approval phase. Reuse
the existing baseline; reopen only facts affected by changed code or new evidence.

Implement a coherent path to that outcome. A helper, export script or fixture
adapter is a prerequisite when its production consumer remains disconnected.
Before adding another abstraction, adapter, report or plugin, identify the
specific acceptance blocker it removes. Stop expanding a solved prerequisite.
Keep independent product work moving while an unrelated native lane is blocked.

The current product queue is [completion plan section 7](../roadmap/completion-plan.md#7-execution-order).
For Guard work, follow install -> selected agent launch -> policy decision ->
observed effect -> visible result -> removal. Finish the selected part through
its real consumer before scheduling another helper. Use the existing task/PR
and acceptance record; do not create a second tracker or repeat the broad
HOL comparison to start each implementation task. Report a blocked prerequisite
with its exact missing input and continue independent authorized work.

Use the cheapest test boundary that can detect the relevant defect. Logic belongs
in focused tests; add integration checks for wiring, ownership and lifetime;
reserve a real host/provider/OS check for behavior fixtures cannot establish.
Expected results come from the requirement, protocol or recorded defect, not a
second copy of the implementation. For bug fixes, preserve a behavioral failing
case when feasible and verify the fix. Do not deliberately modify production
source to manufacture a failing test. Broad mocks, file-content assertions and
test counts alone do not prove a real consumer works.

Review assertions and the final diff within scope, then overlap hosted CI with
review/preparation of the handoff. Reuse a check only when its relevant source,
dependencies, configuration and environment match; record the receipt and what
would invalidate it. A changed PR head still needs the required current contexts.
Do not remove tests or weaken assertions, timeouts, security checks or branch
protection just to shorten a run. Redundant higher-level cases may be consolidated
only after identifying the equivalent retained coverage and unique boundary risk.

If a check fails, preserve the first result and isolate the failed stage. A retry
needs a changed relevant input, observed infrastructure recovery, or a defined
measurement of intermittent behavior. Keep the initial failure visible; a green
retry is not a diagnosis. If the same stage fails again without new evidence,
inspect its existing diagnostics before another expensive attempt. Poll a run
only when a result can change the next action; use completion notifications or a
bounded wait and continue independent work when possible.

Finish when the requested outcome and applicable checks are complete. Report
delivered behavior, evidence, acceptance gaps and the next concrete blocker.
Keep these in the existing tracker/handoff; avoid another report or confirmation
round for the same result. Track elapsed CI/VM time from receipts when assessing
speed; count accepted behavior separately from commits, agents and test totals.

## Selecting verification

For bounded native Windows fixtures, failure diagnosis, current-candidate inputs,
release-PR approval waits or worktree retention, use
[Verification and worktree lifecycle](verification-lifecycle.md).

Install application dependencies with `npm ci`. The root `tsconfig.json` is a
solution file with an empty file list: bare `npx tsc --noEmit` checks nothing and
exits 0. Use `npm run typecheck` for main, retained renderer code and Observatory;
`npm run typecheck:svelte` checks Svelte templates.

Use Node.js 24.16.0 or later in the 24.x line (`.nvmrc` pins the minimum).
Node 24.15.0 can terminate Windows HTTP test processes with native exit code
`3221226505` (`0xC0000409`), including outside Vitest and without compile caching.
The [upstream diagnosis](https://github.com/nodejs/node/issues/63620) traces this
to Windows TCP handling; [libuv's fix](https://github.com/libuv/libuv/commit/aabb7651de)
initializes `OSVERSIONINFOW` before `RtlGetVersion`. It is included in
[Node 24.16.0](https://nodejs.org/en/blog/release/v24.16.0).
Vitest checks the runtime before preparing Electron or starting workers, and
stops with an upgrade instruction on unsupported versions. Changing the cache,
worker count or test timeouts does not repair the affected runtime.

Vitest prepares the installed Electron binary once in
[`globalSetup`](https://vitest.dev/config/globalsetup), before any test workers
start. [Electron 42+](https://www.electronjs.org/docs/latest/breaking-changes#behavior-changed-electron-no-longer-downloads-itself-via-postinstall-script)
downloads on first import rather than during `npm ci`; keeping that work outside
test hooks prevents cold-worktree timeouts.
The setup awaits Electron's installer asynchronously, keeping Vitest's main loop
responsive, with a four-minute deadline and bounded installer output. It preserves
the installer's cache, mirror and checksum settings. A ready binary is reused. Installation
or readiness failures stop the run before tests; hook timeouts remain unchanged.
This applies to `npm test`, coverage/watch commands and direct Vitest invocations
using the repository configuration.

On Windows, run `npm run build:sidecar` before tests that launch native helpers.
`npm ci` does not compile them; the MCP gateway fails closed when
`build/sidecar/aegis-mcpjob.exe` is absent.

The local test suite uses disposable fixtures and has no production access. Run
it, fix failures caused by the requested change and rerun affected tests without
asking. Do not write tests for reversible low-impact changes that mirror the
implementation. Run the checks the change warrants and stop once required checks
pass.

| Change | First checks | Additional evidence |
| --- | --- | --- |
| Documentation, instructions or skill text | Diff/whitespace, changed links and applicable catalog/frontmatter/config parsing | Current required CI; no local runtime suite, screenshots, native builds or VM for wording alone |
| Main/shared behavior | Relevant `tests/main` / `tests/shared` files, main typecheck | Actual dependency callers; platform behavior on the affected OS |
| Observatory logic/component | Relevant renderer/component tests, `frontend:check` | Render affected states; production build for host-boundary changes |
| Preload, IPC, exports, API handling | Relevant behavioral tests; `dev:security`; security diff review | Trace data across the actual handler, bridge and consumer |
| Guard policy, hook or package setup | Focused allow/deny/error regressions with independent effects; preserve existing exact policies | Actual supported host/package IO and setup boundary; installed-provider acceptance for claims that replay cannot prove |

During iteration, run affected tests first. Before merging, run all required gates
defined in [the current CI workflow](../../.github/workflows/ci.yml); resolve their
commands through `package.json`. Every required context must succeed on the current
PR revision; pending, missing or skipped checks do not satisfy the gate. Do not
rerun an unchanged passing suite without a reason. Mutation campaigns and
deliberately breaking source are excluded from routine development and CI.
Existing mutation receipts remain historical evidence; they are not a recurring
acceptance requirement. Use regression assertions and independent expected
results instead.
The optional developer tools are not new required GitHub contexts.
CI defines 16 verification commands across the five contexts, including scope and
catalog checks; conditional runs execute only the applicable subset.

CI classifies the exact event range. An allowlisted Markdown-only change runs
whitespace, skill-catalog and derived-count checks. Only the test job installs
locked dependencies, with lifecycle scripts disabled, for the count parser;
runtime build/types/coverage/audit are not repeated. Each context records
that limited scope. Code, test, dependency, workflow, agent-configuration or unknown
paths select full checks; missing range metadata conservatively selects full checks.
Renames include both source and destination paths. Superseded PR CI is canceled;
master CI is retained.

Use hosted required CI for the final revision instead of repeating its full
suite locally. Locally run the focused checks needed to implement or diagnose
the change. Record a failed assertion/stage, the proposed cause and the changed
input before retrying; repeat only the failed scope when available. A previously
passing prerequisite is reopened only by changed relevant inputs or a concrete
unresolved defect. Planned repetitions for benchmark variance remain part of
the measurement method.

Required contexts apply to the current PR revision. After merging, confirm the
merge and observe master CI while continuing independent work. Investigate a
master failure before dependent integration or release; do not add a second
blocking full-suite wait to every completed task. Keep strict branch protection.

Native runs start with a specific failed stage or an acceptance question, exact
candidate inputs, bounded diagnostics and a stopping condition. Obtain useful
failure codes before provisioning another guest. Documentation, skill edits and
offline adapters do not justify a VM. Fresh Windows installation is required only
for scenarios whose acceptance depends on it; a reusable clean guest is a future
optimization requiring image integrity, isolation and reset verification.

The active Electron smoke test is `npm run frontend:test:electron`; it launches the
real host and writes bounded named screenshots under `dist/electron-qa`. Inspect its
environment and effects before running. For public images, run
`node scripts/capture-screenshots.mjs` from the repository root. It opens
Observatory in preview mode with simulated activity. Update the
[capture receipt](../screenshots/README.md#capture-details) with the revision,
dimensions and hashes. Preview screenshots cannot verify the desktop bridge
or OS sensors.

## Git and PR cycle

The advance permission and actions requiring separate authorisation are in
[AGENTS.md](../../AGENTS.md#permissions-and-boundaries).

1. Fetch `origin/master` when starting new work, then use a `codex/` feature branch
   from that verified base (contributors may use a descriptive task prefix).
   Preserve unrelated work and isolate changes in a worktree when the shared checkout is dirty.
   `.codex/hooks/branch-guard.js` blocks edits on master. Before Windows worktree
   cleanup, read the relevant entries in `memory-bank/ai-mistakes.md`.
2. Review the final diff and stage only task files. Use conventional commits and
   keep each PR to one logical task. Omit `Co-Authored-By` and "Generated with"
   attribution from commits and PRs.
3. Push the feature branch and open one PR against master. Keep it current with
   master using a merge; a changed PR head needs fresh applicable check results.
4. Wait for all required contexts from the current CI workflow, then merge with
   `gh pr merge <n> --merge --delete-branch --match-head-commit <verified-head-sha>`.
   If master is occupied by another worktree, run the command outside the repository
   with explicit `--repo` rather than switching the shared checkout.
5. Verify the PR is merged. Preserve needed artifacts before cleaning up the
   task-created worktree.

## MCP

Svelte MCP and OpenAI documentation are already useful for their respective APIs.
Use Svelte's autofixer on changed components, then the repository's own checks.
Context7 is optional for other dependencies when official/local docs are insufficient;
send library/version questions, not private source, telemetry or credentials.
Follow the connected server's documentation workflow when it requires a lookup.

Serena is optional symbol navigation. Install from its official instructions and
pin a reviewed release or commit. The tested source commit on 2026-09-18 was
`c6fbd1c5932df2494ffa0020af5a9fbe80b82143`. Select language `svelte` (includes JS/TS),
activate the exact checkout by absolute path, and verify the active project before
queries. Begin with `find_symbol`, `find_referencing_symbols` and
`get_symbols_overview`; literal searches remain useful for IPC strings and dynamic
CommonJS. Use read-only mode and a tool allowlist; automatic symbol editing is not
needed for the navigation workflow. Newly configured MCPs may need a new Codex
session. A configuration entry alone is not a successful MCP handshake.

Keep machine paths outside committed configuration. Back up global configuration
before registration. The local installation can be disabled globally and enabled
only in this project's local `.codex/config.toml` override. Do not publish that
machine-specific override without checking portability.

## Local static security checks

Use Semgrep 1.177.0, independently installed from the application dependencies:

```sh
uv tool install --python 3.13 semgrep==1.177.0
npm run dev:security
semgrep --test --config tools/development/security-rules.yml tools/development/security-rules.js
```

The runner accepts `AEGIS_SEMGREP`, then ignored `tools/development/local.json`
(`{"semgrep":"/absolute/path/to/semgrep"}`), then PATH. It uses local rules, disables
metrics/version checks and fails on findings or parser errors. The JSON report
lists skipped/partially parsed targets: zero findings is not a clean scan when
parsing failed. The first Windows run exposed a raw NUL byte in the template
literal in `src/main/resource-monitor.js`; spelling it as `\u0000` preserves the
runtime delimiter while making the file parseable by the scanner.

The three initial rules detect weakened Electron preferences, raw IPC exposure,
and dynamic code evaluation. They do not prove sender validation, data-flow safety,
absence of secrets, or freedom from supply-chain vulnerabilities. Use the existing
Codex Security diff workflow for scoped security review. Reserve whole-repository
and repeated deep scans for explicit audit tasks. `npm audit --omit=dev` does not
cover every development tool or the Electron runtime listed as a devDependency.

## Storage and measurement

Set TEMP/TMP, npm/uv/Python/Electron caches to a spacious data drive per process.
Keep reports in ignored `out/development` with fixed filenames. The local Serena
launcher rotates each MCP log at 2 MiB with two backups and prunes closed logs at
startup/shutdown after 30 days or above 32 MiB total; active/locked files are skipped.
The pinned installation and reusable caches are retained, not purged blindly.
Check free space before and after installations or full verification batches.

Evaluate Serena on five representative navigation tasks using the same checkout
and model settings. Record correctness, calls, elapsed time, returned text bytes,
and tokens only if the host exposes them. Include cold startup/indexing cost;
smaller output is not itself proof of lower total cost. Do not advertise savings
until the comparison is measured.
