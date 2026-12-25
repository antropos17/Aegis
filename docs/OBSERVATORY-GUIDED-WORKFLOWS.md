# Guided Observatory workflows

On a fresh profile, AEGIS opens **Monitoring → Detailed monitoring** in
Advanced mode. A saved **Simple interface** preference keeps its smaller set of
destinations. In Advanced mode, **Start here** offers **See running agents**,
**Check files before use** and **Check an action setup**. Open **Commands**
to search by task or workspace name. Switching workspaces preserves mounted
drafts and the scroll position of a page you revisit.

## Follow a file event

Use [the demo](https://antropos17.github.io/Aegis/) to follow a simulated example.
The desktop shows observations from your own host.

1. Under **Activity**, choose **1 min**, **5 min** or **15 min**. Each row groups
   processes for one agent. Taller bars indicate more events within that time
   interval. An amber bar contains at least one sensitive event. Hover over a
   bar for the interval and count.
2. Select **Codex** to narrow **Recent events** to that agent. Select the row
   again to remove the agent filter. **Open agent** opens the grouped details.
3. Enable **Sensitive** and search for `.env`. Search checks the file path,
   agent and reason. Select a row to see its evidence. An indirect match can
   suggest a source without identifying the process that accessed the file.
   Press `Esc` to close the details and return to the filtered list.
4. **Reset filters** clears the agent, search and sensitive filter. The selected
   time window stays in place. **All events** opens the Events workspace for
   broader filtering and grouping.

[![Codex activity and sensitive .env events](screenshots/08-activity.png)](screenshots/08-activity.png)

Use **Agent radar** to jump to the radar below the timeline. Select a marker
to explore an agent's processes and linked resources. **Protection overview**
opens the other Monitoring view. For a sensitive notification, use the
[alert review guide](ALERTS-AND-PERMISSIONS.md#review-an-alert).

## Keyboard shortcuts

| Shortcut | Effect |
| --- | --- |
| `Ctrl+K` | Toggle **Commands**. |
| `Ctrl+F` | Focus and select the first visible search field. The open alert center takes priority. |
| `Esc` | Clear a nonempty search in Recent events or Alerts. In Alerts, press again to close the panel and return focus to the bell. |
| `Alt+Left` / `Alt+Right` | Navigate back or forward through workspace history. |

On macOS use Command for the first two shortcuts. The physical K and F keys
also work with a Cyrillic keyboard layout.

## Review files

Local security starts with the project scan and **Choose folder and review**.
Expand **Review options** for an inventory, snapshot comparison, external report,
profile layout or offline MCP tools list. The selection summary stays visible
when options are closed. Nothing is executed or uploaded by this review.

A result appears above setup and retains its folder and capture time. Use
**Change review setup** or **View captured result** to move deliberately between
the two. Its suggested action opens and
focuses Findings, Changes or Scope & coverage. All original files, packages,
tool metadata, evidence, export and snapshot operations remain available.
Snapshot acceptance still requires acknowledgment and a fresh matching capture.
No findings or unchanged fingerprints do not establish safety.

Local security can also compare a returned result bundle, a file that holds a
“before” snapshot, an “after” snapshot and some claims. **Compare a returned
result** jumps to **Choose result and compare**, which opens a file dialog for
one bundle. The **Changes** list shows which files differ, and the **Coverage**
section shows the completeness and status of the capture. The comparison runs no
code from the bundle and writes nothing to the project. Claims inside the
bundle, such as an acceptance or a stopped program, are untrusted. **Refresh
retained comparison** shows the saved comparison again without rereading the
original files, and **Clear retained comparison** removes it without changing
the imported file or the project. An incomplete capture leaves its changes
unknown, and **Launch unavailable** and **Project export unavailable** stay
disabled. The [Local security
workspace](LOCAL-SECURITY-UI.md#compare-a-returned-result) describes each
control.

## Check an action setup

Choose a single action or catalog and an execution route. The form explains which
JSON files the native dialogs request. Results appear above setup and show a plain-language policy outcome,
the captured selection/time and the next step. Expand **Technical details** for
the full configuration, runtime, terminal and coverage metadata. Catalog decisions
come before technical details. **Change check setup** returns to the existing
draft; receiving a result does not automatically collapse the form or move focus.

Changing the draft does not relabel a previous result. Cancellation and errors
preserve it. These are nonexecuting configuration checks: no authorization is
issued, no client is connected and no blocking test is performed. Process-outage
banners remain on telemetry-dependent pages including Analysis and Reports, while
the independent guide and file/action checks omit them. Global sensor status
is still accessible.

## Choose a project folder

In **Settings → Monitoring → File coverage**, choose one ordinary local project
folder with the desktop folder picker. Selection applies immediately and is
saved separately from public settings. **Refresh folder status** checks the
saved selection; **Clear project folder** removes it. The preview cannot choose
folders. Home roots, system and app-data trees, explicit UNC/device paths and
symlink/junction ancestry are refused. Qualification covers ordinary local fixture
folders; mapped-drive locality and every Windows reparse tag are not established.

The selection is private to the main process and is absent from settings responses,
configuration import/export and ZIP settings. Normal activity still includes
observed file paths in event details and explicit audit exports. Monitoring uses
the existing depth-five limit and saved exclusions; selecting a folder does not
enable file-read collection or grant permission to read its contents.

The chosen directory works independently of the installation path, including an
ASAR installation. If it disappears or its identity changes, project coverage
becomes unavailable without choosing another root. The existing health poll
checks this transition within its 30-second interval. Choose the folder again to
approve its current identity. Clearing selection restores the existing source
checkout behavior; an ASAR app root remains inapplicable. Use **Monitoring** for
live watcher health rather than interpreting saved selection as active coverage.

**Coverage → Project changes** reports this root separately from the other file
sensors: not observed, starting, observed, unavailable or unknown. A healthy
credential or environment watcher cannot establish project coverage. **Project
folder settings** opens the existing Monitoring section without choosing a folder.
Operator pause is displayed separately from watcher readiness. Stale, offline or
not-yet-ready deliveries show project coverage as unknown, with the existing
page-level freshness warning. Root readiness does not establish file reads,
agent ownership or blocking.

Focused fixture and browser checks cover this flow. A source-run Electron 45 smoke
also observed an external file creation through production IPC and persisted audit,
then reported unavailable coverage after an owned directory rename within the
existing health poll. Public clear restored the legacy watch root. That smoke
seeded its disposable profile through a scripted fixture dialog; it does not
establish native owner consent. Physical folder-picker input, selected-project
watching in an installed build and wider network/reparse coverage remain separate
acceptance steps.

A private normal unpacked-ASAR build from `7725f734` also verified the no-selection
case with actual fresh host data and the production renderer: **Project changes →
Not observed**, then the existing Monitoring-settings navigation and focus, with
no automatic folder selection. Default updates stayed off. Source and package
hashes were unchanged. Its Windows launcher exited 0 and closed; independent
held-process evidence confirmed the Electron main generation was gone after quit,
without claiming its exit code. The [scoped ASAR record](CLAUDE-HOOK-APP.md#private-unpacked-asar-qualification)
retains the exact package pins, hook-input results and initial launcher-PID
refusal. This adds no native owner-consent or genuine packaged-provider claim.

## Optional terminal setup

**Connect an agent to selected actions** in Start here explains MCP configuration,
terminal approval and connection-scoped `aegis_route_status`. An action catalog
contains executable actions; the agent catalog contains recognition signatures.
The buttons open fixed repository documentation URLs through the desktop host and
report whether opening succeeded. They do not execute commands or modify settings.
The simulated preview disables these external buttons. Online documentation tracks
the current source version and may differ from an installed build.

The 0.27.0-beta interface offers eight languages, four themes and enlarged text.
Choose a locale in Settings; the [language FAQ](FAQ.md#which-interface-languages-are-available)
lists the languages, machine-translated catalog scope and English fallback.
Disclosures use native keyboard behavior; task navigation and review jumps retain
visible focus.
