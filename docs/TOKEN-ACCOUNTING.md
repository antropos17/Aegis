# Measured token accounting

Claude Code usage is read from the matching local session registry and transcript,
guarded by an observed process start time. Only usage numbers, message IDs and model
IDs are extracted; message content and transcript paths are excluded from diagnostics.
Subagent transcript usage is attributed to the main session process. Repeated message
IDs share one deduplication set across the main and subagent files.

The transcript folder is derived from the working directory: every character outside
`A-Z`, `a-z` and `0-9` becomes `-`. Claude Code shortens folder names above 200
characters and appends a hash; usage for those directories is unavailable. A custom
`CLAUDE_CONFIG_DIR` is also not followed.

Input and cache counts are taken once per message. Claude Code can record
`output_tokens` before a response finishes, so a record with a null `stop_reason`
marks the count estimated. If a later record for the same message has a larger
output count, only the difference is added. The last 512 message counts are kept in
memory for this correction; after a restart, earlier messages keep their first count.
When no completed record appears, the output total stays too low. See
[Claude Code cost tracking](https://code.claude.com/docs/en/agent-sdk/cost-tracking).

Session registries above 64 KiB are unavailable to token accounting. Supported
registries use a bounded read with one extra byte to detect growth after the size
check; changing or unreadable metadata is retried on a later scan without resetting
the transcript cursor. Registry reads share the adapter's 4 MiB call budget.

Transcript reads request at most 64 KiB at a time and at most 1 MiB per file per
attempt. A capacity retry may reread the same file, but all attempts share the
4 MiB adapter-call budget, including registry reads. The first process
rotates between calls so a continuously busy prefix cannot monopolize that budget.
A backlog can take several scan ticks to drain;
the displayed measured subtotal can therefore lag recent agent activity. An incomplete
supported line waits for its newline and is decoded as one UTF-8 record.

Records above 512 KiB are discarded through their newline so later records remain
readable. Each such record emits the fixed `transcript-record-too-large` diagnostic
with a count, without a private path or content excerpt. Its usage is absent from the
measured subtotal. Unreadable or malformed sources also limit coverage. These figures
are observed usage, rather than a complete provider bill.

Dollar amounts remain estimates from a local rate table. A model being present in
the table does not mean its rate was verified: entries carry a `verifiedAt` date
only when checked against a provider price sheet. Claude 4.x and 5.x entries
were checked on 2026-12-25 and GPT-6 entries on 2026-12-29; older GPT and all Gemini
entries remain unverified local assumptions. Dated Claude snapshot IDs use the matching undated entry. Unverified rates set sticky `pricingEstimated` while preserving
measured token counts (`estimated` remains false). Unknown model IDs use the default
fallback and mark both the pricing and count estimate flags. For known Claude
entries, cache reads cost 0.1 times ordinary input unless the entry sets another
multiplier: 0.05 for Opus 5.5/5.6 and Sonnet 5.5/5.6, and 0.025 for Fable and
Mythos 5.1/5.2. Cache writes cost 1.25 times for five minutes and 2 times for one
hour. Haiku 5.5 uses its higher rates when one request's whole prompt exceeds
100,000 tokens. The adapter keeps
the measured aggregate input count while passing these numeric categories through
both main and subagent transcripts. Duration fields must sum to the reported cache
write total. Missing or inconsistent durations use the five-minute rate and set a
sticky `pricingEstimated` flag; token counts remain measured. If cache categories
are invalid, AEGIS uses the model's ordinary input rate and marks the price
uncertain. Unknown model IDs use `DEFAULT_PRICING` and mark both pricing and count
estimates. Cache multipliers apply only to the listed Claude and GPT-6 models; they are
not assumed for newer models with different cache pricing.

GPT-6 entries follow [OpenAI API pricing](https://developers.openai.com/api/docs/pricing).
Cached input costs 0.05 or 0.1 times ordinary input, depending on the model, and
requests above 272,000 input tokens use the long-context rates. Codex signed in with
a ChatGPT plan is not billed per token, so for those sessions the amount is an
API-price equivalent rather than a charge.

Rates were checked on 2026-12-25 against [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
and [prompt caching usage fields](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).
The table does not refresh automatically. Billing endpoint, fast mode, batch discounts and
other provider adjustments are not inferred from transcripts; these amounts are
local estimates rather than invoice totals.

## Codex

AEGIS reads the `token_usage_record` rows that Codex appends to
`~/.codex/sessions/**/rollout-*.jsonl`, one per model response. Other rows, including
all message content, are skipped without being parsed. Only counters, the model and
the thread ID are used. Input counts already include cached input and output counts
already include reasoning, so neither is added again. The format was checked with
Codex 0.179; versions that do not write these rows report nothing. A custom
`CODEX_HOME` is not followed.

A rollout does not name its process. On Windows, AEGIS asks Restart Manager which
process has the file open and accepts only a single monitored Codex process with the
same PID and start time. All other usage is shown as "process not identified": for
example, a finished subagent whose file is already closed, or a file held by two
processes. On macOS and Linux all Codex usage is shown this way. It is never assigned
to a process from names or timing, and it is not part of per-agent totals.

A rollout created after the oldest running Codex process started is read from its
beginning. Older rollouts count only what is added after AEGIS first sees them.
Nothing is collected while no Codex process is running, and Codex totals are not kept
after AEGIS restarts; rollouts that still qualify are read again.

Holder lookups run beside the scan, four files at a time. Reads are asynchronous, in
steps of at most 1 MiB and at most 64 MiB per pass. A scan waits for a pass for up to one
second; a slower pass goes on and its usage appears after a later scan. Until lookups and
reads catch up, the Tokens tab says that earlier logs are still being read. Later growth without an identified holder is checked
at most once a minute. If a lookup fails twice in a row, the waiting usage is shown
without a process.

Some Codex models, such as `codex-auto-review`, have no published price. Their tokens
are counted, excluded from the cost and marked in the table.

## Record retention

Cost accounting retains every active process record, including the session exit
grace window, and 256 recently updated exited records. Older exited records are
folded into one explicitly archived row with no PID or process identity. The sums
of retained rows and this archive preserve all recorded input/output tokens and
estimated costs for the current application run, including sticky count/pricing
uncertainty. The archive is not attributed to current agents or included in their
rates. Individual archived process counters are no longer available through
per-instance lookup. Current-run process records remain in memory; accepted
Claude usage from prior runs is restored as a separate historical aggregate
without process ownership.

Each record retains at most 32 model labels, each at most 256 characters. Omitted
labels are explicitly flagged; all numeric usage and pricing still accumulate.
Compaction requires a confirmed current population/identity observation and freezes
during provider failures, missing birth-time witnesses, suspend gaps or a stopped
scan generation. Its bound scales with the live population plus recent history;
active processes are not dropped to enforce a fixed fleet-size cap.

The Claude Code adapter keeps its durable cursors and exact message-ID index in
`token-accounting.sqlite` under the application profile. The file is limited to
128 MiB; SQLite uses a 2 MiB page-cache target with memory mapping disabled. This
cache target is not a bound on total application memory. Only SHA-256 digests of
session/message IDs and subagent paths, byte offsets, oversized-record flags,
numeric accepted token/cost totals and sticky pricing/count uncertainty flags
are stored. Transcript content, raw identifiers, paths and models are excluded.
No JavaScript collection retains every departed session or previously seen ID.
Resumed and rewritten transcripts still share the original main/subagent dedup
index across application restarts, so dropping an old process does not recount its usage.

Deltas for each process are returned only after its shared main/subagent IDs and
cursors and numeric aggregate commit together. The accepted USD amount uses the
local pricing table at acceptance and is retained without repricing on recovery.
A failed process rolls back without undoing earlier
successful processes; later processes in the same scan may still commit if they
fit. After a capacity failure, the adapter may retry that process from its last
committed cursors with a smaller bounded read. Failed reads count against the
shared scan budget; only a complete retry transaction can emit usage. A
successful smaller commit still reports `storage-paused/capacity` for the
unprocessed backlog. The next eligible scan restores the normal read allowance.
Index-open and commit failures report the fixed reason `capacity` or
`unavailable`. Subsequent adapter calls return no new deltas and do not reread
registries or transcripts during the 30-second cooldown. A permanently full
index can remain paused for the rest of the run.
Retained measured totals are marked incomplete, and the token arrival rate for
scopes containing Claude Code is unavailable during the pause rather than shown
as zero or estimated.

Normal exit closes and preserves the database. SQLite uses a disk rollback journal
(`PERSIST`), verified on open, and `synchronous=FULL`. `journal_size_limit=0`
truncates the retained journal after each completed transaction. The database
remains capped at 128 MiB; during a transaction the additional rollback journal
is bounded by touched database pages and their headers. The 1 KiB ownership
manifest and at most one publication temporary file add a fixed storage bound.
Journal and manifest writes are synchronous. Windows has no portable Node
directory-fsync primitive; this mechanism establishes process-termination
recovery, without claiming a power-loss guarantee or packaged performance result.

Before SQLite can write, the adapter exclusively reserves the database and journal
with `wx` and publishes a flushed `initializing` ownership manifest. It stores
only a format/state marker and decimal bigint device/inode strings. Once the
schema and aggregate are validated it publishes `ready`. Every subsequent open
validates the manifest and exact regular-file identities, rejecting symlinks and
hardlinks before SQLite can recover the journal. SQLite may delete a hot journal
while rolling back; the adapter exclusively reserves its replacement and flushes
the updated witness before further writes. Same-user concurrent path replacement,
in-place modification and deliberate manifest forgery are outside this contract.

A committed sidecar-free version-1 ledger from the preceding implementation can
migrate once, preserving accepted totals and IDs. Version 2 requires its witness.
Missing, corrupt or initializing manifests and interrupted manifest publication
pause collection for explicit recovery. Unknown or incompatible databases and
ambiguous preexisting sidecars are preserved. SQLite journal headers alone do not
establish ownership. Interrupted transactions with a valid ready witness recover
automatically; committed transactions and normal close also reopen automatically.
Recovery restores the pre-run accepted aggregate once, even when no monitored
process is live, as an explicit historical row with null PID and instance ID.
Newly accepted deltas retain current-run process attribution. Model labels are
not persisted; the historical row reports their omission. The previous run-scoped
cache is not imported, since it had no accepted aggregate. No transcript history
sweep is added.

Focused child-process `SIGKILL` tests exceed the page cache to exercise hot-journal
rollback after uncommitted database pages spill, and also exercise committed
exactly-once recovery. They verify wrong-identity empty, zeroed and valid-header
journals, journal links, and missing/corrupt witnesses remain fail-closed.
Sidecar-free version-1 migration preserves totals. Issue
[#637](https://github.com/antropos17/Aegis/issues/637) is closed. Long-duration
packaged qualification, power-loss behavior, broader durable-schema migration and
sustained-capacity policy remain incomplete. The earlier two-hour receipt used
pre-final harness bytes; [#863](https://github.com/antropos17/Aegis/pull/863)
records a 15-second smoke of the final per-identity harness. See the
[packaged-module qualification scope](development/token-accounting-soak.md) for
the fixture's acceptance limits.