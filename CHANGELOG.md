# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

- Add radar and control motion feedback, animated layer selection, agent-detail reveals and dialog transitions. Keep radar markers centered while scaling, respect reduced motion and pause, preview the Animations setting immediately, and handle interrupted navigation without losing the last request or emitting an unhandled transition rejection.
- Simplify Monitoring with numbered radar markers, one agent roster and a separate details panel. Collapse individual processes, separate summary cards and remove repeated charts from this view. Keep the selected agent when closing a detail dialog with Escape.
- Show one row per agent in tables, resource charts and token summaries, with individual processes inside the agent overview. Aggregate complete measurements without replacing unknown values with zero.
- Preserve the template's neutral surfaces in high contrast, strengthen text and controls, and make the ordinary theme toggle leave high contrast. Keep Settings synchronized with toolbar changes and prevent late startup settings from undoing a theme choice.
- Use the approved Observatory template styles and markup throughout the desktop: radar and linked resources, activity charts, permissions, catalog, analysis, reports, settings and dialogs. Retire the superseded layout and design guidance.
- Group multiple observed processes on the radar with an explicit instance selector; retain stable scan animation, view pause, detail history and keyboard focus.
- Fix unavailable process controls on enriched rows, stale stop confirmations, external website commands, cramped permission labels and long event lists in process details.
- Replace the desktop shell with the shared Observatory Svelte interface: instance radar, workspaces, linked detail history, activity charts, audit, rules, catalog, analysis and settings.
- Preserve unreliable populations and missing measurements; show failed/degraded sensors and keep process actions tied to stamped identity.
- Fix same-timestamp audit pagination, custom catalog import persistence, permission draft resets and native folder error reporting.
- Preserve previous disk and memory settings when persistence fails; propagate permission, catalog and false-positive save failures to the interface.
- Exclude the provider key from configuration exports; preserve the local key when importing a configuration without one.
- Retire the old visual components, styles and fonts; include Observatory in lint, type checks, coverage and browser checks.

## 0.28.1-beta (2026-12-30)

## What's Changed
* fix(tokens): keep a slow Codex log from freezing the app by @antropos17 in https://github.com/antropos17/Aegis/pull/1301
* fix(scan): finish the full sensitive-file scan within its time limit by @antropos17 in https://github.com/antropos17/Aegis/pull/1304
* fix(scan): check every file in a watched folder, not the first 64 by @antropos17 in https://github.com/antropos17/Aegis/pull/1306
* fix(scan): keep the configured scan interval during startup by @antropos17 in https://github.com/antropos17/Aegis/pull/1305


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.28.0-beta...aegis-v0.28.1-beta

## 0.28.0-beta (2026-12-29)

## What's Changed
* docs: link the published 0.27.0-beta and record its checks by @antropos17 in https://github.com/antropos17/Aegis/pull/1295
* fix(scan): keep process scans running when a local LLM probe stalls by @antropos17 in https://github.com/antropos17/Aegis/pull/1299
* feat(tokens): measure OpenAI Codex usage from its session logs by @antropos17 in https://github.com/antropos17/Aegis/pull/1300


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.27.0-beta...aegis-v0.28.0-beta

## 0.27.0-beta (2026-12-25)

## What's Changed
* chore(deps): bump the npm-minor-patch group with 6 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1268
* docs: link the published Windows beta and record 0.26.0-beta verification by @antropos17 in https://github.com/antropos17/Aegis/pull/1277
* test(bench): keep missing-Host admission check valid on Node 24.24 by @antropos17 in https://github.com/antropos17/Aegis/pull/1280
* chore(deps-dev): bump the npm-minor-patch group with 8 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1278
* chore(deps-dev): bump postcss-selector-parser from 7.1.7 to 7.2.1 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1282
* fix(deps): accept Cedar 4.16.0 as the reviewed policy runtime by @antropos17 in https://github.com/antropos17/Aegis/pull/1283
* docs(guard): add a short Windows Claude Code setup path by @antropos17 in https://github.com/antropos17/Aegis/pull/1284
* fix(guard): route PowerShell commands to the Claude hook and block when it fails by @antropos17 in https://github.com/antropos17/Aegis/pull/1285
* fix(tokens): find all Claude project folders, correct output counts and price current models by @antropos17 in https://github.com/antropos17/Aegis/pull/1286
* fix: patch semver and move AI analysis to a current model by @antropos17 in https://github.com/antropos17/Aegis/pull/1287
* feat(catalog): recognize current agent CLIs and protect their config folders by @antropos17 in https://github.com/antropos17/Aegis/pull/1288
* fix(catalog): watch current opencode settings and credential files by @antropos17 in https://github.com/antropos17/Aegis/pull/1289
* feat(guard): reach the Claude profile faster and copy its launch command by @antropos17 in https://github.com/antropos17/Aegis/pull/1290
* fix(rules): keep the last valid rules when a reload fails by @antropos17 in https://github.com/antropos17/Aegis/pull/1291
* feat(guard): explain what the built-in project policy covers by @antropos17 in https://github.com/antropos17/Aegis/pull/1292
* docs: record the 0.27.0-beta preparation by @antropos17 in https://github.com/antropos17/Aegis/pull/1293
* test(release): let the Windows release checks follow the current build by @antropos17 in https://github.com/antropos17/Aegis/pull/1294


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.26.0-beta...aegis-v0.27.0-beta

## 0.26.0-beta (2026-12-15)

- Follow an agent's recent file events in Monitoring with 1, 5 and 15 minute timelines, search and a sensitive-file filter. Open the radar from the same view.
- Keep activity and recent events side by side at 900×600. Restore search focus and the newest entries when filters reset. Support Ctrl+K and Ctrl+F on Cyrillic layouts.
- Find alerts by file or agent, keep notices visible under the pointer and distinguish successes, warnings and errors with updated icons. Refresh the in-app AEGIS mark and respect reduced motion.

## What's Changed
* docs: align public context with 0.25.0-beta by @antropos17 in https://github.com/antropos17/Aegis/pull/1246
* ci: open translation PRs for missing Observatory messages by @ufortstephen in https://github.com/antropos17/Aegis/pull/1248
* i18n: translate the Observatory anomaly message into six languages by @ufortstephen in https://github.com/antropos17/Aegis/pull/1249
* docs: connect hook guides to app wiring by @jay23606 in https://github.com/antropos17/Aegis/pull/1250
* fix(network): preserve TCP snapshot observation time by @antropos17 in https://github.com/antropos17/Aegis/pull/1251
* chore(deps-dev): bump the npm-minor-patch group with 7 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1252
* ci: publish frontend demo to GitHub Pages by @antropos17 in https://github.com/antropos17/Aegis/pull/1257
* feat(exports): retain observation provenance and network verdicts in CSV by @isyanpcr in https://github.com/antropos17/Aegis/pull/1256
* chore(tools): add shared progress tracker reporter by @antropos17 in https://github.com/antropos17/Aegis/pull/1258
* fix(deps): patch tar, minimatch and cross-spawn advisories by @antropos17 in https://github.com/antropos17/Aegis/pull/1260
* chore(deps-dev): bump @testing-library/jest-dom from 7.0.1 to 8.0.0 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1254
* chore(deps): bump dependency-cruiser from 18.7.2 to 18.9.0 in /tools/development in the development-minor-patch group across 1 directory by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1255
* chore(github): refresh the project overview and isolate migration updates by @antropos17 in https://github.com/antropos17/Aegis/pull/1264
* chore(deps): bump dependency-cruiser from 18.9.0 to 18.9.1 in /tools/development in the development-minor-patch group by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1265
* chore(deps): bump the npm-minor-patch group across 1 directory with 15 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1266
* fix(deps): patch glob and minimatch while preserving ASAR exclusions by @antropos17 in https://github.com/antropos17/Aegis/pull/1267
* Redesign monitoring around agent activity and correct anomaly history by @antropos17 in https://github.com/antropos17/Aegis/pull/1272
* Polish compact monitoring, filter recovery and localized event details by @antropos17 in https://github.com/antropos17/Aegis/pull/1273
* Redesign alert review, notification feedback and Observatory icon states by @antropos17 in https://github.com/antropos17/Aegis/pull/1274
* Refresh the GitHub overview, screenshot tour and alert review guide by @antropos17 in https://github.com/antropos17/Aegis/pull/1275

## New Contributors
* @jay23606 made their first contribution in https://github.com/antropos17/Aegis/pull/1250
* @isyanpcr made their first contribution in https://github.com/antropos17/Aegis/pull/1256

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.25.0-beta...aegis-v0.26.0-beta

## 0.25.0-beta (2026-11-12)

## What's Changed
* docs: refresh GitHub overview for the published Windows beta by @antropos17 in https://github.com/antropos17/Aegis/pull/1244
* chore(deps): bump dependency-cruiser from 18.7.0 to 18.7.2 in /tools/development in the development-minor-patch group by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1241
* chore(deps-dev): bump jsdom from 30.1.3 to 31.0.0 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1240
* fix(observatory): route the anomaly toast through the i18n catalog by @tylrcc in https://github.com/antropos17/Aegis/pull/1243
* feat(i18n): add Spanish, French, German, Japanese, Chinese and Russian by @ufortstephen in https://github.com/antropos17/Aegis/pull/1242
* chore(deps): bump the npm-minor-patch group with 8 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1239

## New Contributors
* @tylrcc made their first contribution in https://github.com/antropos17/Aegis/pull/1243
* @ufortstephen made their first contribution in https://github.com/antropos17/Aegis/pull/1242

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.24.0-beta...aegis-v0.25.0-beta

## 0.24.0-beta (2026-11-06)

## What's Changed
* ci: register manual installed owner qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/1229
* feat(a11y): announce filtered Local security results and page changes by @costajohnt in https://github.com/antropos17/Aegis/pull/1231
* docs: make AEGIS GitHub page clearer and more compelling by @antropos17 in https://github.com/antropos17/Aegis/pull/1232
* docs(local-security): explain the returned-result comparison workflow by @caseylee-TC in https://github.com/antropos17/Aegis/pull/1235
* fix(exports): preserve the previous activity export when writing fails by @NopeCharon in https://github.com/antropos17/Aegis/pull/1237
* fix(ipc): recheck the requesting renderer when a session report finishes by @NopeCharon in https://github.com/antropos17/Aegis/pull/1236
* fix(i18n): format captured-result timestamps with the selected app language by @NopeCharon in https://github.com/antropos17/Aegis/pull/1238
* fix(tokens): keep unverified pricing explicit by @Vamsi-2581 in https://github.com/antropos17/Aegis/pull/1234
* Add supervised Windows owner console for selected deletion by @antropos17 in https://github.com/antropos17/Aegis/pull/1167

## New Contributors
* @caseylee-TC made their first contribution in https://github.com/antropos17/Aegis/pull/1235
* @NopeCharon made their first contribution in https://github.com/antropos17/Aegis/pull/1237
* @Vamsi-2581 made their first contribution in https://github.com/antropos17/Aegis/pull/1234

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.23.0-beta...aegis-v0.24.0-beta

## 0.23.0-beta (2026-11-02)

## What's Changed
* Fix minimatch advisory across modern and legacy build tools by @antropos17 in https://github.com/antropos17/Aegis/pull/1225
* chore(deps-dev): bump the npm-minor-patch group with 5 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1228
* feat(a11y): expose selected worker state in AgentProcesses by @dharamdan01 in https://github.com/antropos17/Aegis/pull/1227

## New Contributors
* @dharamdan01 made their first contribution in https://github.com/antropos17/Aegis/pull/1227

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.22.0-beta...aegis-v0.23.0-beta

## 0.22.0-beta (2026-11-01)

## What's Changed
* fix(build): pin Windows qualification and release .NET toolchains by @antropos17 in https://github.com/antropos17/Aegis/pull/1134
* docs(plan): separate operation and approval identities by @antropos17 in https://github.com/antropos17/Aegis/pull/1135
* fix(ci): initialize .NET paths through GITHUB_ENV by @antropos17 in https://github.com/antropos17/Aegis/pull/1136
* docs(plan): track argument provenance and judgment errors by @antropos17 in https://github.com/antropos17/Aegis/pull/1138
* test(installer): qualify frozen master candidate on isolated Windows by @antropos17 in https://github.com/antropos17/Aegis/pull/1139
* docs(plan): define retry retention and safe outage recovery by @antropos17 in https://github.com/antropos17/Aegis/pull/1140
* docs(plan): prioritize agent guard improvements by @antropos17 in https://github.com/antropos17/Aegis/pull/1141
* docs(plan): stage shared guard policy across agents by @antropos17 in https://github.com/antropos17/Aegis/pull/1142
* docs(plan): prioritize usable Guard delivery and product CI by @antropos17 in https://github.com/antropos17/Aegis/pull/1143
* docs: align Guard delivery rules and contributor workflow by @antropos17 in https://github.com/antropos17/Aegis/pull/1144
* feat: package portable Windows Claude Guard setup by @antropos17 in https://github.com/antropos17/Aegis/pull/1145
* feat: add bounded Claude project review policy by @antropos17 in https://github.com/antropos17/Aegis/pull/1146
* feat: report Claude Guard decisions through a bounded terminal session by @antropos17 in https://github.com/antropos17/Aegis/pull/1147
* feat: show correlated Claude post-tool reports by @antropos17 in https://github.com/antropos17/Aegis/pull/1148
* Add reviewed project policy creation for Claude Guard by @antropos17 in https://github.com/antropos17/Aegis/pull/1149
* Package Linux procfs sensor and connect startup by @antropos17 in https://github.com/antropos17/Aegis/pull/1150
* Inspect configured Gemini instruction candidates by @antropos17 in https://github.com/antropos17/Aegis/pull/1151
* Add bounded local audit chain consistency check by @antropos17 in https://github.com/antropos17/Aegis/pull/1153
* Scope observation cleanup to its active lease by @antropos17 in https://github.com/antropos17/Aegis/pull/1154
* Retain process control request outcomes by @antropos17 in https://github.com/antropos17/Aegis/pull/1152
* Add reviewed Gemini hook profile setup by @antropos17 in https://github.com/antropos17/Aegis/pull/1155
* Show security-event delivery loss and backlog by @antropos17 in https://github.com/antropos17/Aegis/pull/1156
* Gate Claude terminal launch on an accepted project snapshot by @antropos17 in https://github.com/antropos17/Aegis/pull/1157
* Review dynamic MCP call argument changes by @antropos17 in https://github.com/antropos17/Aegis/pull/1158
* Show bounded security audit admission rates by @antropos17 in https://github.com/antropos17/Aegis/pull/1159
* Reject Claude peer drift without native inspection by @antropos17 in https://github.com/antropos17/Aegis/pull/1160
* Show unavailable live explanation results accurately by @antropos17 in https://github.com/antropos17/Aegis/pull/1161
* docs: define Guard retry and approval acceptance by @antropos17 in https://github.com/antropos17/Aegis/pull/1162
* Connect audit rows to uniquely retained live observations by @antropos17 in https://github.com/antropos17/Aegis/pull/1163
* Report reviewed MCP gateway outcomes to the owner by @antropos17 in https://github.com/antropos17/Aegis/pull/1164
* Bind Windows selected-file deletion to reviewed handle by @antropos17 in https://github.com/antropos17/Aegis/pull/1165
* Show Claude Guard session status as a checked snapshot by @antropos17 in https://github.com/antropos17/Aegis/pull/1166
* Require a fresh process population for live explanations by @antropos17 in https://github.com/antropos17/Aegis/pull/1168
* Avoid stale Gemini profile readiness by @antropos17 in https://github.com/antropos17/Aegis/pull/1170
* Keep uncertain observations stoppable by @antropos17 in https://github.com/antropos17/Aegis/pull/1171
* Keep file-read Stop available during stale telemetry by @antropos17 in https://github.com/antropos17/Aegis/pull/1172
* Show confirmed monitoring pause without stale coverage by @antropos17 in https://github.com/antropos17/Aegis/pull/1173
* Explain duplicate-effect risk at each MCP approval by @antropos17 in https://github.com/antropos17/Aegis/pull/1174
* Test consumed MCP grant after withheld response by @antropos17 in https://github.com/antropos17/Aegis/pull/1175
* Test MCP grant across gateway process replacement by @antropos17 in https://github.com/antropos17/Aegis/pull/1176
* Qualify spent MCP grant after synthetic Windows crash by @antropos17 in https://github.com/antropos17/Aegis/pull/1177
* fix(guard): keep direct hook startup out of the GUI by @antropos17 in https://github.com/antropos17/Aegis/pull/1178
* feat(qualification): admit the reviewed current G1 installer by @antropos17 in https://github.com/antropos17/Aegis/pull/1179
* fix(guard): bind Windows hooks to confirmed owned native profiles by @antropos17 in https://github.com/antropos17/Aegis/pull/1180
* chore(qualification): bind G1 to the verified native-profile candidate by @antropos17 in https://github.com/antropos17/Aegis/pull/1181
* fix(policy): refuse reserved Windows device reads by @antropos17 in https://github.com/antropos17/Aegis/pull/1182
* fix(guard): retain receiver close-time reporting loss by @antropos17 in https://github.com/antropos17/Aegis/pull/1183
* test(guard): keep late after reports out of restarted sessions by @antropos17 in https://github.com/antropos17/Aegis/pull/1184
* fix(guard): preserve cleanup deadline after kill errors by @antropos17 in https://github.com/antropos17/Aegis/pull/1185
* fix(guard): disclose unconfirmed reporting closure by @antropos17 in https://github.com/antropos17/Aegis/pull/1186
* fix(guard): surface unknown child cleanup in reporting by @antropos17 in https://github.com/antropos17/Aegis/pull/1187
* chore(qualification): bind G1 to the verified Guard closure candidate by @antropos17 in https://github.com/antropos17/Aegis/pull/1188
* ci(g1): qualify one frozen installer on clean Windows x64 by @antropos17 in https://github.com/antropos17/Aegis/pull/1189
* docs(g1): record one clean Windows installer receipt by @antropos17 in https://github.com/antropos17/Aegis/pull/1190
* test(guard): prepare packaged existing-profile Claude qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/1191
* docs(g1): prepare a bounded human Guard journey by @antropos17 in https://github.com/antropos17/Aegis/pull/1192
* fix(qualification): pin current Claude for explicit Haiku test by @antropos17 in https://github.com/antropos17/Aegis/pull/1193
* docs(contributing): connect newcomer issue queues by @antropos17 in https://github.com/antropos17/Aegis/pull/1194
* fix(qualification): validate frozen SHA256 digest widths by @antropos17 in https://github.com/antropos17/Aegis/pull/1202
* fix(qualification): retain bounded provider failure metadata by @antropos17 in https://github.com/antropos17/Aegis/pull/1203
* docs: clarify AEGIS scope and contributor entry paths by @antropos17 in https://github.com/antropos17/Aegis/pull/1204
* docs(guard): record the second local owner journey by @antropos17 in https://github.com/antropos17/Aegis/pull/1209
* docs: guide newcomers to preview downloads and help by @antropos17 in https://github.com/antropos17/Aegis/pull/1210
* test(guard): include shipped Guard main-process modules in coverage by @costajohnt in https://github.com/antropos17/Aegis/pull/1222
* test(cli): keep the version route assertion current across releases by @antropos17 in https://github.com/antropos17/Aegis/pull/1223
* Show unassigned tasks in contributor queues by @antropos17 in https://github.com/antropos17/Aegis/pull/1224

## New Contributors
* @costajohnt made their first contribution in https://github.com/antropos17/Aegis/pull/1222

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.21.0-beta...aegis-v0.22.0-beta

## 0.21.0-beta (2026-10-27)

## What's Changed
* test(installer): qualify published 0.20.1 upgrade lifecycle by @antropos17 in https://github.com/antropos17/Aegis/pull/1047
* test(installer): qualify published release in native Windows 11 x64 by @antropos17 in https://github.com/antropos17/Aegis/pull/1049
* test(updater): qualify automatic update on native Windows 11 x64 by @antropos17 in https://github.com/antropos17/Aegis/pull/1050
* test(updater): qualify native Windows beta auto-update by @antropos17 in https://github.com/antropos17/Aegis/pull/1051
* test(installer): qualify all-users elevation and Finish launch by @antropos17 in https://github.com/antropos17/Aegis/pull/1052
* test(installer): qualify all-users automatic updates on Windows 11 x64 by @antropos17 in https://github.com/antropos17/Aegis/pull/1055
* build(deps): integrate Electron and fast-uri security updates by @antropos17 in https://github.com/antropos17/Aegis/pull/1056
* build(deps-dev): bump fast-uri from 3.1.8 to 3.1.9 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1053
* build(deps-dev): bump electron from 44.8.0 to 44.9.1 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1054
* feat(bench): add bounded Procmon CSV staging by @antropos17 in https://github.com/antropos17/Aegis/pull/1059
* feat(bench): evaluate declared three-run reproducibility by @antropos17 in https://github.com/antropos17/Aegis/pull/1060
* feat(bench): execute owned loopback transfer scenarios by @antropos17 in https://github.com/antropos17/Aegis/pull/1061
* feat(bench): execute bounded owned file-read scenarios by @antropos17 in https://github.com/antropos17/Aegis/pull/1062
* feat(bench): report recorded synthetic corpus results by @antropos17 in https://github.com/antropos17/Aegis/pull/1063
* fix(macos): preserve snapshots with truncated display names by @antropos17 in https://github.com/antropos17/Aegis/pull/1064
* feat(context): prepare bounded explicit JSONL tail reads by @antropos17 in https://github.com/antropos17/Aegis/pull/1068
* feat(bench): bind corpus runs to loaded scenario bytes by @antropos17 in https://github.com/antropos17/Aegis/pull/1065
* fix(build): require x64 for Windows packaging by @antropos17 in https://github.com/antropos17/Aegis/pull/1066
* fix(linux): preserve process identity with empty comm by @antropos17 in https://github.com/antropos17/Aegis/pull/1069
* fix(policy): encode Cedar path control characters by @antropos17 in https://github.com/antropos17/Aegis/pull/1067
* fix(pipeline): persist rejection loss across interruption by @antropos17 in https://github.com/antropos17/Aegis/pull/1070
* feat(bench): persist own-process resource sessions by @antropos17 in https://github.com/antropos17/Aegis/pull/1071
* feat(bench): supervise fixed own-resource collector by @antropos17 in https://github.com/antropos17/Aegis/pull/1073
* feat(policy): translate explicit schema-2 execution policies by @antropos17 in https://github.com/antropos17/Aegis/pull/1072
* feat(session-context): support bounded Windows JSONL tails by @antropos17 in https://github.com/antropos17/Aegis/pull/1074
* feat(bench): inspect supervised resource bundles offline by @antropos17 in https://github.com/antropos17/Aegis/pull/1075
* feat(policy): export explicitly selected policies to fresh Cedar files by @antropos17 in https://github.com/antropos17/Aegis/pull/1076
* feat(bench): corroborate Linux own CPU counters by @antropos17 in https://github.com/antropos17/Aegis/pull/1078
* feat(hooks): bind private reviews to expiring owner authority by @antropos17 in https://github.com/antropos17/Aegis/pull/1077
* feat(bench): validate retained Linux CPU bundles by @antropos17 in https://github.com/antropos17/Aegis/pull/1079
* docs: streamline completion plan execution by @antropos17 in https://github.com/antropos17/Aegis/pull/1080
* build(deps-dev): bump undici from 6.29.0 to 6.29.1 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1058
* fix(guard): retain uncertain hook mutation outcomes by @antropos17 in https://github.com/antropos17/Aegis/pull/1081
* fix(context): snapshot session selection before asynchronous reads by @antropos17 in https://github.com/antropos17/Aegis/pull/1082
* feat(bench): stage bounded raw auditd compound events by @antropos17 in https://github.com/antropos17/Aegis/pull/1083
* chore(dev): remove mutation campaigns and prioritize completed user flows by @antropos17 in https://github.com/antropos17/Aegis/pull/1084
* docs(plan): batch milestones and avoid duplicate merge approvals by @antropos17 in https://github.com/antropos17/Aegis/pull/1085
* docs: keep published download guidance current by @antropos17 in https://github.com/antropos17/Aegis/pull/1086
* docs: share delivery rules and prioritize completed behavior by @antropos17 in https://github.com/antropos17/Aegis/pull/1087
* feat(context): explain observations from local Claude history by @antropos17 in https://github.com/antropos17/Aegis/pull/1088
* docs(plan): apply honeypot and enterprise security review by @antropos17 in https://github.com/antropos17/Aegis/pull/1089
* feat(context): verify native Claude session ownership by @antropos17 in https://github.com/antropos17/Aegis/pull/1090
* feat(bench): measure controlled native task pairs by @antropos17 in https://github.com/antropos17/Aegis/pull/1093
* feat: review a separate Claude hook profile in Action control by @antropos17 in https://github.com/antropos17/Aegis/pull/1094
* fix: bind AI assessments to one process instance by @antropos17 in https://github.com/antropos17/Aegis/pull/1095
* fix(deps): qualify Cedar 4.14, Chokidar 6 and Electron 45 together by @antropos17 in https://github.com/antropos17/Aegis/pull/1100
* build(deps): bump the npm-minor-patch group with 5 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1096
* build(deps-dev): bump electron from 44.9.1 to 45.0.0 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1097
* build(deps): bump chokidar from 4.0.3 to 6.0.0 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1098
* build(deps): bump dependency-cruiser from 18.6.0 to 18.7.0 in /tools/development in the development-minor-patch group by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1099
* Measure controlled Windows worker CPU and working set by @antropos17 in https://github.com/antropos17/Aegis/pull/1101
* feat: review targeted Claude hook removal after session expiry by @antropos17 in https://github.com/antropos17/Aegis/pull/1102
* fix: explain live Claude transcripts during append by @antropos17 in https://github.com/antropos17/Aegis/pull/1103
* fix: read genuine Claude hook requests in Windows Electron by @antropos17 in https://github.com/antropos17/Aegis/pull/1104
* fix: apply saved file-watch exclusions without redundant restarts by @antropos17 in https://github.com/antropos17/Aegis/pull/1105
* fix: explain genuine Claude writes through real filesystem observations by @antropos17 in https://github.com/antropos17/Aegis/pull/1106
* feat: monitor one owner-selected project folder by @antropos17 in https://github.com/antropos17/Aegis/pull/1107
* test: qualify external Claude instance isolation and restart by @antropos17 in https://github.com/antropos17/Aegis/pull/1108
* fix: accept quoted ampersands in packaged hook paths by @antropos17 in https://github.com/antropos17/Aegis/pull/1109
* fix: disclose project watch coverage and setup by @antropos17 in https://github.com/antropos17/Aegis/pull/1110
* fix: avoid killing exited qualification child PIDs by @antropos17 in https://github.com/antropos17/Aegis/pull/1111
* docs: clarify release evidence and add a concise FAQ by @antropos17 in https://github.com/antropos17/Aegis/pull/1092
* docs: record private ASAR coverage and hook qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/1113
* fix: retain network snapshots across sensor interruptions by @antropos17 in https://github.com/antropos17/Aegis/pull/1112
* docs: record genuine packaged Claude hook result by @antropos17 in https://github.com/antropos17/Aegis/pull/1115
* fix: report newly observed unusual hours by @antropos17 in https://github.com/antropos17/Aegis/pull/1114
* fix: explain network provider failures by @antropos17 in https://github.com/antropos17/Aegis/pull/1116
* fix: separate empty radar guidance from risk scale by @antropos17 in https://github.com/antropos17/Aegis/pull/1117
* fix: track anomaly notifications by instance by @antropos17 in https://github.com/antropos17/Aegis/pull/1118
* fix: explain unavailable file observation by @antropos17 in https://github.com/antropos17/Aegis/pull/1119
* fix: avoid stale audit delivery status by @antropos17 in https://github.com/antropos17/Aegis/pull/1120
* fix: preserve pushed update status after read failure by @antropos17 in https://github.com/antropos17/Aegis/pull/1121
* fix: close pending Claude profile helper on shutdown by @antropos17 in https://github.com/antropos17/Aegis/pull/1122
* fix: recheck peer session registries by @antropos17 in https://github.com/antropos17/Aegis/pull/1123
* fix: stop late action route metadata checks by @antropos17 in https://github.com/antropos17/Aegis/pull/1124
* fix: show unavailable file watch groups in coverage by @antropos17 in https://github.com/antropos17/Aegis/pull/1125
* fix: verify owned Claude profile state before use by @antropos17 in https://github.com/antropos17/Aegis/pull/1126
* fix: clarify Observatory interactions and observation states by @antropos17 in https://github.com/antropos17/Aegis/pull/1127
* fix: keep estimated usage label on one line by @antropos17 in https://github.com/antropos17/Aegis/pull/1128
* docs: plan MCP approval target verification and argument diff by @antropos17 in https://github.com/antropos17/Aegis/pull/1129
* docs: refresh GitHub project status by @antropos17 in https://github.com/antropos17/Aegis/pull/1130
* test: compare session tail bytes efficiently by @antropos17 in https://github.com/antropos17/Aegis/pull/1131
* docs: plan executor evidence and state-bound approvals by @antropos17 in https://github.com/antropos17/Aegis/pull/1132
* test(installer): qualify frozen 0.21 beta candidate without publication by @antropos17 in https://github.com/antropos17/Aegis/pull/1133


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.20.1-beta...aegis-v0.21.0-beta

## 0.20.1-beta (2026-10-22)

## What's Changed
* ci: qualify Windows installer install, upgrade and uninstall in disposable guests by @antropos17 in https://github.com/antropos17/Aegis/pull/1043
* ci: correct installer profile writes and preserve driver diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/1045
* fix(installer): prevent sidebar overlap and qualify Windows 11 wizard by @antropos17 in https://github.com/antropos17/Aegis/pull/1046


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.20.0-beta...aegis-v0.20.1-beta

## 0.20.0-beta (2026-10-20)

## What's Changed
* docs(github): refresh verified 0.19.2 beta publication by @antropos17 in https://github.com/antropos17/Aegis/pull/778
* feat(ux): keep review context beside results by @antropos17 in https://github.com/antropos17/Aegis/pull/780
* fix(ux): preserve drafts and confirmed catalog changes by @antropos17 in https://github.com/antropos17/Aegis/pull/782
* feat(ux): simplify agent monitoring and live activity by @antropos17 in https://github.com/antropos17/Aegis/pull/783
* feat(ui): keep agent investigation in one workspace by @antropos17 in https://github.com/antropos17/Aegis/pull/784
* feat(ui): expose advanced workspaces in distinct continuous panels by @antropos17 in https://github.com/antropos17/Aegis/pull/785
* fix(ui): align workspace padding and spacing by @antropos17 in https://github.com/antropos17/Aegis/pull/786
* fix(ui): make Action control configuration visible first by @antropos17 in https://github.com/antropos17/Aegis/pull/787
* fix(ui): clarify workspace layouts and continuous review pages by @antropos17 in https://github.com/antropos17/Aegis/pull/788
* Refine radar motion, navigation and visual hierarchy by @antropos17 in https://github.com/antropos17/Aegis/pull/789
* Compact controls and reduce empty workspace spacing by @antropos17 in https://github.com/antropos17/Aegis/pull/790
* Bind native pipe admission to retained caller identity by @antropos17 in https://github.com/antropos17/Aegis/pull/791
* Support current Codex binaries in the bounded provider probe by @antropos17 in https://github.com/antropos17/Aegis/pull/792
* Import native sealed baselines into retained result review by @antropos17 in https://github.com/antropos17/Aegis/pull/793
* Add bounded cloud Windows enforcement qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/794
* docs(agents): disclose task-specific guidance by @antropos17 in https://github.com/antropos17/Aegis/pull/795
* fix(enforcement): pin grant ownership and verify guest process cleanup by @antropos17 in https://github.com/antropos17/Aegis/pull/796
* fix(mcp): reject lost grant receipts before dispatch by @antropos17 in https://github.com/antropos17/Aegis/pull/798
* fix(enforcement): recheck consumed operation records before dispatch by @antropos17 in https://github.com/antropos17/Aegis/pull/799
* feat(enforcement): exercise native Hyper-V lifecycle and Windows guest lab by @antropos17 in https://github.com/antropos17/Aegis/pull/797
* fix(enforcement): refuse replay after partial operation history loss by @antropos17 in https://github.com/antropos17/Aegis/pull/801
* fix(enforcement): qualify guest cancellation and bounded readiness by @antropos17 in https://github.com/antropos17/Aegis/pull/800
* feat(enforcement): inspect protected enrollment without granting launch by @antropos17 in https://github.com/antropos17/Aegis/pull/802
* fix(broker): close invalid HTTPS responses at headers by @antropos17 in https://github.com/antropos17/Aegis/pull/804
* fix(enforcement): refuse live-ledger replay after record loss by @antropos17 in https://github.com/antropos17/Aegis/pull/805
* test(enforcement): verify sealed project copy in fixed guest task by @antropos17 in https://github.com/antropos17/Aegis/pull/806
* feat(enforcement): add bounded guest standard-stream qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/803
* test(enforcement): allow bounded Windows image transfer time by @antropos17 in https://github.com/antropos17/Aegis/pull/807
* test(enforcement): qualify controlled guest owner lifetimes by @antropos17 in https://github.com/antropos17/Aegis/pull/808
* feat(session): own native caller endpoints with explicit pipe security by @antropos17 in https://github.com/antropos17/Aegis/pull/809
* fix(session): fence retained caller token changes and preserve effective-only admission by @antropos17 in https://github.com/antropos17/Aegis/pull/810
* fix(qualification): verify live stdio payload before cancellation by @antropos17 in https://github.com/antropos17/Aegis/pull/811
* feat(session): register retained callers before suspended execution by @antropos17 in https://github.com/antropos17/Aegis/pull/812
* docs(github): refresh source-backed repository presentation by @antropos17 in https://github.com/antropos17/Aegis/pull/813
* fix(mcp): capture approved request parameters before dispatch by @antropos17 in https://github.com/antropos17/Aegis/pull/814
* feat(enrollment): retain native observations in inactive lease by @antropos17 in https://github.com/antropos17/Aegis/pull/816
* fix(qualification): share retained stdio exit deadline by @antropos17 in https://github.com/antropos17/Aegis/pull/815
* fix(qualification): settle sealed verifier before measurement by @antropos17 in https://github.com/antropos17/Aegis/pull/817
* docs(enforcement): retain successful Windows 11 stdio evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/818
* fix(enforcement): deny impersonated retained caller contexts by @antropos17 in https://github.com/antropos17/Aegis/pull/819
* fix(enforcement): tolerate sibling activity on enrollment ancestors by @antropos17 in https://github.com/antropos17/Aegis/pull/820
* fix(observatory): use canonical complete resource totals by @antropos17 in https://github.com/antropos17/Aegis/pull/821
* fix(hooks): clear owned command input after evaluation by @antropos17 in https://github.com/antropos17/Aegis/pull/822
* feat(session): prepare retained callers before one-use release by @antropos17 in https://github.com/antropos17/Aegis/pull/823
* refactor(ui): remove unused renderer modules and artwork by @antropos17 in https://github.com/antropos17/Aegis/pull/824
* feat(session): retain caller enrollment across release and admission by @antropos17 in https://github.com/antropos17/Aegis/pull/825
* fix(session): remember recovered operation consumption by @antropos17 in https://github.com/antropos17/Aegis/pull/826
* feat(session): bootstrap retained callers through exact child stdin by @antropos17 in https://github.com/antropos17/Aegis/pull/827
* fix(session): recheck ledger store after absent record lookups by @antropos17 in https://github.com/antropos17/Aegis/pull/828
* feat(session): bind inactive callers to retained main authority by @antropos17 in https://github.com/antropos17/Aegis/pull/829
* fix(mcp): recheck credential store after handle close by @antropos17 in https://github.com/antropos17/Aegis/pull/830
* feat(enforcement): prepare retained main role inspection by @antropos17 in https://github.com/antropos17/Aegis/pull/831
* fix(qualification): reject aliased sealed-copy headers by @antropos17 in https://github.com/antropos17/Aegis/pull/834
* fix(qualification): reject mismatched measurement pairs by @antropos17 in https://github.com/antropos17/Aegis/pull/835
* feat(model-broker): cap owner output allowances by @antropos17 in https://github.com/antropos17/Aegis/pull/836
* fix(tokens): surface Claude dedup storage pauses by @antropos17 in https://github.com/antropos17/Aegis/pull/837
* chore(screenshots): remove obsolete Electron entry by @antropos17 in https://github.com/antropos17/Aegis/pull/838
* docs(tokens): explain storage pause accounting by @antropos17 in https://github.com/antropos17/Aegis/pull/839
* feat(discovery): surface local Docker agent candidates by @antropos17 in https://github.com/antropos17/Aegis/pull/840
* feat(discovery): add local Podman metadata candidates by @antropos17 in https://github.com/antropos17/Aegis/pull/841
* Add passive WSL running-distribution inventory by @antropos17 in https://github.com/antropos17/Aegis/pull/842
* Bound Docker metadata queries when the CLI never calls back by @antropos17 in https://github.com/antropos17/Aegis/pull/843
* fix(tokens): recover bounded usage batches at index capacity by @antropos17 in https://github.com/antropos17/Aegis/pull/844
* fix(linux): capture every monitored TCP socket owner by @antropos17 in https://github.com/antropos17/Aegis/pull/845
* perf(tokens): compact session keys in dedup ledger by @antropos17 in https://github.com/antropos17/Aegis/pull/846
* feat(containers): observe Docker configuration for matched candidates by @antropos17 in https://github.com/antropos17/Aegis/pull/847
* feat(tokens): restore committed Claude usage across restarts by @antropos17 in https://github.com/antropos17/Aegis/pull/848
* feat(containers): observe bounded Podman configuration by @antropos17 in https://github.com/antropos17/Aegis/pull/849
* feat(tokens): witness owned rollback journals across crashes by @antropos17 in https://github.com/antropos17/Aegis/pull/850
* feat(containers): explain observed host and privileged configuration by @antropos17 in https://github.com/antropos17/Aegis/pull/851
* fix(network): bound DNS enrichment per scan by @antropos17 in https://github.com/antropos17/Aegis/pull/853
* test(tokens): qualify packaged Claude accounting over time by @antropos17 in https://github.com/antropos17/Aegis/pull/852
* fix(qualification): refuse nonzero outer stdio helper exit by @antropos17 in https://github.com/antropos17/Aegis/pull/854
* fix(linux): treat empty lsof TCP fallback as healthy by @antropos17 in https://github.com/antropos17/Aegis/pull/855
* fix(containers): resolve Docker CLI from trusted install paths by @antropos17 in https://github.com/antropos17/Aegis/pull/856
* fix(watcher): observe home env files with chokidar 4 by @antropos17 in https://github.com/antropos17/Aegis/pull/857
* fix(network): canonicalize IPv4-mapped IPv6 endpoints by @antropos17 in https://github.com/antropos17/Aegis/pull/858
* fix(containers): validate every Docker executable symlink hop by @antropos17 in https://github.com/antropos17/Aegis/pull/859
* fix(containers): admit protected Podman CLI for each query by @antropos17 in https://github.com/antropos17/Aegis/pull/860
* fix(containers): cancel discovery while monitoring pauses by @antropos17 in https://github.com/antropos17/Aegis/pull/861
* fix(containers): retain agents beside Podman infra rows by @antropos17 in https://github.com/antropos17/Aegis/pull/862
* fix(qualification): verify per-identity token totals across restarts by @antropos17 in https://github.com/antropos17/Aegis/pull/863
* fix(containers): accept bounded long Docker and Podman names by @antropos17 in https://github.com/antropos17/Aegis/pull/864
* refactor(renderer): remove unused timeline helpers by @antropos17 in https://github.com/antropos17/Aegis/pull/865
* docs: date simulated Observatory gallery link by @antropos17 in https://github.com/antropos17/Aegis/pull/866
* fix(watch): scope ignored directories to watched roots by @antropos17 in https://github.com/antropos17/Aegis/pull/867
* fix(rules): reload on YAML addition and removal by @antropos17 in https://github.com/antropos17/Aegis/pull/868
* fix(watch): stop rule reloads during quit by @antropos17 in https://github.com/antropos17/Aegis/pull/869
* feat: add protected Windows installation transaction by @antropos17 in https://github.com/antropos17/Aegis/pull/870
* fix: bound hosted native compile diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/871
* feat: add dormant installed owner runtime by @antropos17 in https://github.com/antropos17/Aegis/pull/872
* test: connect installed owner hosted qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/873
* test: align hosted fixture executable bounds by @antropos17 in https://github.com/antropos17/Aegis/pull/874
* test: align hosted controller fixtures with installed owner gate by @antropos17 in https://github.com/antropos17/Aegis/pull/875
* test: update bounded owner composition executable caps by @antropos17 in https://github.com/antropos17/Aegis/pull/876
* test: report descendant filesystem probe outcomes by @antropos17 in https://github.com/antropos17/Aegis/pull/877
* fix: separate installed owner cleanup proof from behavior verdict by @antropos17 in https://github.com/antropos17/Aegis/pull/878
* fix: diagnose installed owner authority recheck substages by @antropos17 in https://github.com/antropos17/Aegis/pull/879
* fix(qualification): align shell controls with 37-case model by @antropos17 in https://github.com/antropos17/Aegis/pull/880
* fix(qualification): distinguish installed owner Job accounting failures by @antropos17 in https://github.com/antropos17/Aegis/pull/881
* test(qualification): add installed ACL security-right controls by @antropos17 in https://github.com/antropos17/Aegis/pull/882
* fix(session): seal installed supervisor Job membership by @antropos17 in https://github.com/antropos17/Aegis/pull/883
* fix(installation): identify protected uninstall failure checkpoints by @antropos17 in https://github.com/antropos17/Aegis/pull/884
* fix(session): report bounded installed admission checkpoints by @antropos17 in https://github.com/antropos17/Aegis/pull/885
* fix(qualification): stop mutation setup after positive refusal by @antropos17 in https://github.com/antropos17/Aegis/pull/886
* fix(qualification): bound token fixture DLL consistently by @antropos17 in https://github.com/antropos17/Aegis/pull/887
* fix(owner): observe natural exit before forced cleanup by @antropos17 in https://github.com/antropos17/Aegis/pull/888
* fix(owner): distinguish stage-seven precheck diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/889
* fix(owner): record pre-cleanup main exit diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/890
* test(authority): prove crash replay refusal by @antropos17 in https://github.com/antropos17/Aegis/pull/891
* refactor(hooks): share bounded input lifecycle by @antropos17 in https://github.com/antropos17/Aegis/pull/892
* fix(radar): reconcile page after agent list contracts by @antropos17 in https://github.com/antropos17/Aegis/pull/893
* docs: clarify token qualification after #637 closure by @antropos17 in https://github.com/antropos17/Aegis/pull/894
* fix(watch): recover terminated roots within live plans by @antropos17 in https://github.com/antropos17/Aegis/pull/895
* fix(actions): cancel on terminal output finish by @antropos17 in https://github.com/antropos17/Aegis/pull/896
* fix(radar): clear roster focus on Escape by @antropos17 in https://github.com/antropos17/Aegis/pull/897
* refactor(statistics): remove unused paths helper by @antropos17 in https://github.com/antropos17/Aegis/pull/898
* feat(observatory): connect agents with shared recorded files by @antropos17 in https://github.com/antropos17/Aegis/pull/899
* fix(exports): retain recorded process provenance in JSON by @antropos17 in https://github.com/antropos17/Aegis/pull/900
* fix(logger): persist only durable count during seed by @antropos17 in https://github.com/antropos17/Aegis/pull/901
* feat(observatory): add bounded radar zoom by @antropos17 in https://github.com/antropos17/Aegis/pull/902
* feat(process): record observed host editor ancestry by @antropos17 in https://github.com/antropos17/Aegis/pull/903
* feat(observatory): group observed editor hosts on radar by @antropos17 in https://github.com/antropos17/Aegis/pull/904
* fix(logging): snapshot legacy files before count scan by @antropos17 in https://github.com/antropos17/Aegis/pull/905
* test(observatory): click visible blank radar stage by @antropos17 in https://github.com/antropos17/Aegis/pull/906
* fix(observatory): restore disabled zoom contrast by @antropos17 in https://github.com/antropos17/Aegis/pull/907
* docs: refresh Observatory preview assets by @antropos17 in https://github.com/antropos17/Aegis/pull/909
* feat(observatory): show radar marker details on focus and hover by @antropos17 in https://github.com/antropos17/Aegis/pull/908
* fix(monitor): reject malformed GPU CSV fields by @antropos17 in https://github.com/antropos17/Aegis/pull/910
* refactor(renderer): remove retired update bridge by @antropos17 in https://github.com/antropos17/Aegis/pull/911
* fix(renderer): restore focus after ordinary toast removal by @antropos17 in https://github.com/antropos17/Aegis/pull/912
* fix(renderer): restore action focus after pending by @antropos17 in https://github.com/antropos17/Aegis/pull/913
* fix(renderer): restore catalog focus after filtered edit by @antropos17 in https://github.com/antropos17/Aegis/pull/914
* fix(renderer): preserve exception retry focus by @antropos17 in https://github.com/antropos17/Aegis/pull/915
* fix(renderer): preserve exception toggle focus during writes by @antropos17 in https://github.com/antropos17/Aegis/pull/916
* fix(renderer): retain audit controls focus while loading by @antropos17 in https://github.com/antropos17/Aegis/pull/917
* chore(renderer): remove retired threat report helper by @antropos17 in https://github.com/antropos17/Aegis/pull/918
* chore(renderer): retire unused fuzzy search utility by @antropos17 in https://github.com/antropos17/Aegis/pull/919
* fix(resource-monitor): sum GPU memory rows per PID by @antropos17 in https://github.com/antropos17/Aegis/pull/920
* refactor(renderer): remove retired command registry by @antropos17 in https://github.com/antropos17/Aegis/pull/921
* refactor(renderer): remove retired ring buffer by @antropos17 in https://github.com/antropos17/Aegis/pull/922
* refactor(renderer): remove retired sparkline utility by @antropos17 in https://github.com/antropos17/Aegis/pull/923
* refactor(renderer): remove retired stats and risk ring utilities by @antropos17 in https://github.com/antropos17/Aegis/pull/924
* fix(watcher): bound initial worker readiness by @antropos17 in https://github.com/antropos17/Aegis/pull/925
* fix(logger): exclude discarded writes from durable counts by @antropos17 in https://github.com/antropos17/Aegis/pull/926
* fix(owner): unblock installed inspection and qualification cleanup by @antropos17 in https://github.com/antropos17/Aegis/pull/927
* fix(qualification): admit pinned Windows11 guest inputs by @antropos17 in https://github.com/antropos17/Aegis/pull/928
* fix(qualification): retain refused Windows11 corpus observations by @antropos17 in https://github.com/antropos17/Aegis/pull/929
* fix(qualification): isolate Windows11 mutation actor startup by @antropos17 in https://github.com/antropos17/Aegis/pull/930
* feat(owner): bind read-only VM inspection to protected registration by @antropos17 in https://github.com/antropos17/Aegis/pull/931
* feat(installation): manage read-only VM registration across transactions by @antropos17 in https://github.com/antropos17/Aegis/pull/932
* feat(enforcement): bind registered VM disk observations by @antropos17 in https://github.com/antropos17/Aegis/pull/933
* feat(enforcement): require private VM storage ACL eligibility by @antropos17 in https://github.com/antropos17/Aegis/pull/936
* fix(session): refuse parent-backed private VM disks by @antropos17 in https://github.com/antropos17/Aegis/pull/937
* fix(qualification): recover from vanished Claude scratch children by @antropos17 in https://github.com/antropos17/Aegis/pull/938
* fix(qualification): retry stdio startup census growth by @antropos17 in https://github.com/antropos17/Aegis/pull/939
* fix(diagnostics): retain installed completion checkpoints by @antropos17 in https://github.com/antropos17/Aegis/pull/940
* feat(installer): create fresh protected VMs and image copies by @antropos17 in https://github.com/antropos17/Aegis/pull/941
* feat(enforcement): safely start protected guests and bounded agents by @antropos17 in https://github.com/antropos17/Aegis/pull/942
* docs: refresh GitHub capabilities and guest qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/943
* docs: organize the README for browsing and setup by @antropos17 in https://github.com/antropos17/Aegis/pull/945
* fix: enforce the closed protected guest result contract by @antropos17 in https://github.com/antropos17/Aegis/pull/946
* fix(session): bind installed inspection completion to its original operation by @antropos17 in https://github.com/antropos17/Aegis/pull/947
* feat: bind installed inspection to protected operation records by @antropos17 in https://github.com/antropos17/Aegis/pull/948
* feat(enforcement): observe fixed VM configuration by @antropos17 in https://github.com/antropos17/Aegis/pull/949
* feat(enforcement): retain registered VM configuration seals by @antropos17 in https://github.com/antropos17/Aegis/pull/950
* feat(enforcement): add inert native operation record core by @antropos17 in https://github.com/antropos17/Aegis/pull/951
* feat(enforcement): retain inactive runtime candidate records by @antropos17 in https://github.com/antropos17/Aegis/pull/952
* feat(enforcement): add bounded Hyper-V byte transport by @antropos17 in https://github.com/antropos17/Aegis/pull/953
* feat(enforcement): persist original-owner operation journal by @antropos17 in https://github.com/antropos17/Aegis/pull/954
* feat(installation): stage protected GUI bundle candidates by @antropos17 in https://github.com/antropos17/Aegis/pull/955
* fix(session): share caller admission decision deadline by @antropos17 in https://github.com/antropos17/Aegis/pull/956
* fix(installer): retain uncertain upgrade stage ownership by @antropos17 in https://github.com/antropos17/Aegis/pull/957
* fix(installer): preserve finite GUI failure diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/958
* fix(review): refuse FIFO substitutions without blocking by @antropos17 in https://github.com/antropos17/Aegis/pull/959
* chore(dev): unify current context and project skills by @antropos17 in https://github.com/antropos17/Aegis/pull/960
* feat(installation): retain protected GUI process ownership by @antropos17 in https://github.com/antropos17/Aegis/pull/961
* feat(dev): add Windows fixture CI and lifecycle reports by @antropos17 in https://github.com/antropos17/Aegis/pull/962
* fix(installation): qualify packaged GUI Start/Query/Stop lifecycle by @antropos17 in https://github.com/antropos17/Aegis/pull/963
* fix(monitoring): keep packaged observations fresh through startup by @antropos17 in https://github.com/antropos17/Aegis/pull/964
* fix: restore network refresh and verify packaged sensors by @antropos17 in https://github.com/antropos17/Aegis/pull/965
* fix(etw): qualify bounded diagnostics in packaged app by @antropos17 in https://github.com/antropos17/Aegis/pull/966
* fix(etw): verify issuers and recover collector crashes by @antropos17 in https://github.com/antropos17/Aegis/pull/967
* fix(etw): close pre-arm recovery and qualify failure boundaries by @antropos17 in https://github.com/antropos17/Aegis/pull/968
* fix(etw): recover after collector and guard loss by @antropos17 in https://github.com/antropos17/Aegis/pull/969
* fix(etw): recover after all three elevated helpers exit by @antropos17 in https://github.com/antropos17/Aegis/pull/970
* fix(etw): recover broker and all helpers through surviving main by @antropos17 in https://github.com/antropos17/Aegis/pull/971
* fix(etw): retain cleanup authority after original main loss by @antropos17 in https://github.com/antropos17/Aegis/pull/972
* fix(etw): recover after loss of custodian and all five peers by @antropos17 in https://github.com/antropos17/Aegis/pull/973
* fix(monitoring): show genuine agent sensitive-file reads in Events by @antropos17 in https://github.com/antropos17/Aegis/pull/975
* docs: simplify README and align repository contribution metadata by @antropos17 in https://github.com/antropos17/Aegis/pull/979
* ci: verify separately locked development tools by @antropos17 in https://github.com/antropos17/Aegis/pull/981
* chore(deps): bump dependency-cruiser from 18.3.1 to 18.6.0 in /tools/development in the development-minor-patch group by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/980
* chore(deps): bump the npm-minor-patch group across 1 directory with 14 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/944
* chore(deps-dev): update jsdom and align the Node 24 minimum by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/934
* fix(test): prepare Electron before Vitest workers start by @antropos17 in https://github.com/antropos17/Aegis/pull/982
* fix(test): require Node with the Windows TCP crash fix by @antropos17 in https://github.com/antropos17/Aegis/pull/983
* fix(monitoring): admit NVIDIA CLI and preserve unknown VRAM totals by @antropos17 in https://github.com/antropos17/Aegis/pull/984
* fix(etw): prepare detected agents for their first scoped read by @antropos17 in https://github.com/antropos17/Aegis/pull/976
* feat(etw): enable scoped reads in ordinary Windows packages by @antropos17 in https://github.com/antropos17/Aegis/pull/985
* fix(etw): preserve first-read attribution across idle renewal by @antropos17 in https://github.com/antropos17/Aegis/pull/986
* docs(roadmap): bootstrap completion plan and Wave 0 by @antropos17 in https://github.com/antropos17/Aegis/pull/987
* docs(roadmap): record completion Wave 0 baseline by @antropos17 in https://github.com/antropos17/Aegis/pull/988
* feat(pipeline): persist bounded security-event overflow by @antropos17 in https://github.com/antropos17/Aegis/pull/989
* feat(sensor): prepare JavaScript wire contract and identity helpers by @antropos17 in https://github.com/antropos17/Aegis/pull/990
* docs(bench): define W8 measurement qualification method by @antropos17 in https://github.com/antropos17/Aegis/pull/991
* test(policy): characterize ordered decisions and review outcomes by @antropos17 in https://github.com/antropos17/Aegis/pull/992
* feat(bench): add bounded synthetic write and deletion controls by @antropos17 in https://github.com/antropos17/Aegis/pull/993
* feat(context): add bounded private tool-call metadata adapter by @antropos17 in https://github.com/antropos17/Aegis/pull/994
* docs(windows): define recovery admission qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/995
* feat(sensor): add Rust sensor wire codec by @antropos17 in https://github.com/antropos17/Aegis/pull/996
* feat(context): preserve private tool metadata in event custody by @antropos17 in https://github.com/antropos17/Aegis/pull/998
* chore(sensor): register Linux and macOS crate roots by @antropos17 in https://github.com/antropos17/Aegis/pull/999
* feat(sensor): add the owned sensor host factory by @antropos17 in https://github.com/antropos17/Aegis/pull/1001
* build(sensor): pin the Linux boot clock dependency by @antropos17 in https://github.com/antropos17/Aegis/pull/1002
* feat(observatory): show preceding tool context in Details by @antropos17 in https://github.com/antropos17/Aegis/pull/1000
* feat(sensors): coordinate native provider lifecycle in main by @antropos17 in https://github.com/antropos17/Aegis/pull/1003
* feat(bench): evaluate bounded offline resource intervals by @antropos17 in https://github.com/antropos17/Aegis/pull/1009
* feat(ui): show sensor coverage and clear admission limits by @antropos17 in https://github.com/antropos17/Aegis/pull/1008
* feat: add bounded explicit session metadata reader by @antropos17 in https://github.com/antropos17/Aegis/pull/1010
* feat: collect bounded own-process resource observations by @antropos17 in https://github.com/antropos17/Aegis/pull/1011
* feat: plan reversible Claude hook configuration changes by @antropos17 in https://github.com/antropos17/Aegis/pull/1014
* feat(bench): add bounded owned loopback controls by @antropos17 in https://github.com/antropos17/Aegis/pull/1016
* feat(hooks): add private owned configuration transactions by @antropos17 in https://github.com/antropos17/Aegis/pull/1017
* test(coverage): qualify the dormant Electron preload bridge by @antropos17 in https://github.com/antropos17/Aegis/pull/1018
* feat(hooks): guard Windows target transactions by @antropos17 in https://github.com/antropos17/Aegis/pull/1019
* feat(hooks): retain private Windows backups by @antropos17 in https://github.com/antropos17/Aegis/pull/1020
* feat(packaging): prepare verified WinGet candidates by @antropos17 in https://github.com/antropos17/Aegis/pull/1021
* feat(hooks): connect private Windows transaction IO by @antropos17 in https://github.com/antropos17/Aegis/pull/1022
* feat(bench): score ordinary task false-alarm incidence by @antropos17 in https://github.com/antropos17/Aegis/pull/1023
* docs: add completion tooling entry points by @antropos17 in https://github.com/antropos17/Aegis/pull/1024
* feat(bench): derive resource intervals from acquisition windows by @antropos17 in https://github.com/antropos17/Aegis/pull/1025
* feat(release): verify selected Windows Authenticode artifacts by @antropos17 in https://github.com/antropos17/Aegis/pull/1026
* test(context): replay transcript metadata through audit custody by @antropos17 in https://github.com/antropos17/Aegis/pull/1029
* feat(release): bind Windows candidate verification to signed assets by @antropos17 in https://github.com/antropos17/Aegis/pull/1031
* feat(bench): retain full cohorts in paired task latency by @antropos17 in https://github.com/antropos17/Aegis/pull/1032
* feat(context): add Windows stable-file read provider by @antropos17 in https://github.com/antropos17/Aegis/pull/1033
* docs(etw): align summaries with ordinary capture by @antropos17 in https://github.com/antropos17/Aegis/pull/1034
* feat(policy): add explicit Cedar execution policies by @antropos17 in https://github.com/antropos17/Aegis/pull/997
* feat(sensors): add precise Linux procfs provider and framed service by @antropos17 in https://github.com/antropos17/Aegis/pull/1004
* feat(windows): add isolated ETW process diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/1005
* feat(sensors): isolate bounded macOS libproc reads by @antropos17 in https://github.com/antropos17/Aegis/pull/1006
* feat(windows): prepare protocol-10 owner restart qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/1007
* feat: retain native observation metadata through audit replay by @antropos17 in https://github.com/antropos17/Aegis/pull/1012
* feat(windows): bound diagnostic child supervision by @antropos17 in https://github.com/antropos17/Aegis/pull/1036
* feat: isolate Cedar evaluation in a one-shot worker by @antropos17 in https://github.com/antropos17/Aegis/pull/1013
* fix(policy): require natural Cedar worker exit by @antropos17 in https://github.com/antropos17/Aegis/pull/1038
* feat(sensor): forward historical observation metadata by @antropos17 in https://github.com/antropos17/Aegis/pull/1015
* chore: carry local workspace settings to current master by @antropos17 in https://github.com/antropos17/Aegis/pull/1039
* build(deps): bump the npm-minor-patch group across 1 directory with 3 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/1035
* refactor(renderer): remove retired trust badge utilities by @antropos17 in https://github.com/antropos17/Aegis/pull/1040
* feat(sensor): add dormant macOS identity adapter by @antropos17 in https://github.com/antropos17/Aegis/pull/1027
* feat(policy): bound dormant Windows Cedar evaluation by @antropos17 in https://github.com/antropos17/Aegis/pull/1028
* fix(smoke): include scoped file-read bridge method by @antropos17 in https://github.com/antropos17/Aegis/pull/1041
* fix(watcher): allow bounded project initialization progress by @antropos17 in https://github.com/antropos17/Aegis/pull/1042


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.19.2-beta...aegis-v0.20.0-beta

## 0.19.2-beta (2026-10-06)

## What's Changed
* docs(release): record verified 0.19.1 beta publication by @antropos17 in https://github.com/antropos17/Aegis/pull/767
* fix(posix-pid): strict PID validation in shared POSIX parsers by @antropos17 in https://github.com/antropos17/Aegis/pull/762
* fix(desktop): keep packaged renderer selection local by @antropos17 in https://github.com/antropos17/Aegis/pull/769
* test(linux): boot-ID and concurrent CLK_TCK race tests by @antropos17 in https://github.com/antropos17/Aegis/pull/763
* fix(watchers): recover after fast retry exhaustion by @antropos17 in https://github.com/antropos17/Aegis/pull/770
* fix(network): exclude IPv4 link-local endpoints by @antropos17 in https://github.com/antropos17/Aegis/pull/771
* test(log-files): operational-log storage boundary and failure tests by @antropos17 in https://github.com/antropos17/Aegis/pull/764
* test(audit-index): automated mutation gate for history-subsystem invariants by @antropos17 in https://github.com/antropos17/Aegis/pull/766
* chore(deps): defer unsupported TypeScript updates by @antropos17 in https://github.com/antropos17/Aegis/pull/772
* chore(deps-dev): bump typescript from 5.9.3 to 6.0.3 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/773
* fix(linux): bind process signals to observed instances by @antropos17 in https://github.com/antropos17/Aegis/pull/775
* chore(deps): defer incompatible Vite major updates by @antropos17 in https://github.com/antropos17/Aegis/pull/776
* fix(deps): update vulnerable source-map parser by @antropos17 in https://github.com/antropos17/Aegis/pull/777


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.19.1-beta...aegis-v0.19.2-beta

## 0.19.1-beta (2026-10-06)

This Windows beta keeps focused Settings controls visible above the save bar,
preserves keyboard focus in command search, adds an immediately saved option to
disable single-key shortcuts, confirms custom-agent deletion, scales catalog
captions and announces command-search results.

Electron is updated to 44.5.1. Public app requests explicitly decline OS client
certificates. Windows remains the primary platform; installer lifecycle,
Authenticode and native macOS/Linux qualification remain open.

## What's Changed
* docs(release): record verified 0.19.0 beta publication by @antropos17 in https://github.com/antropos17/Aegis/pull/758
* chore(dev): clarify skill routing and agent review scope by @antropos17 in https://github.com/antropos17/Aegis/pull/760
* fix(electron): qualify Electron 44 and decline client certificates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/751
* fix(types): prepare main checks for the native compiler by @antropos17 in https://github.com/antropos17/Aegis/pull/761
* fix(ui): resolve keyboard and catalog UX regressions by @antropos17 in https://github.com/antropos17/Aegis/pull/765


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.19.0-beta...aegis-v0.19.1-beta

## 0.19.0-beta (2026-10-05)

Live Observatory charts show recent resource and token activity. Claude transcript
deduplication uses a bounded run-scoped index; Windows observation startup, network
scan retries, localized exit confirmation and desktop spacing are corrected. Vitest
and its V8 coverage provider are updated together to 5.0.3.

The Windows installer and signed manifest are published and verified; installer
lifecycle, Authenticode and native macOS/Linux qualification remain open. See
[beta readiness](docs/BETA-READINESS.md) for the executed checks and limitations.

## What's Changed
* docs(release): record verified 0.18.1 beta publication by @antropos17 in https://github.com/antropos17/Aegis/pull/742
* fix(tokens): bound Claude dedup state without recounting usage by @antropos17 in https://github.com/antropos17/Aegis/pull/744
* feat(ui): add Liveline-inspired live charts by @antropos17 in https://github.com/antropos17/Aegis/pull/746
* fix(windows): probe native Restart Manager capability by @antropos17 in https://github.com/antropos17/Aegis/pull/747
* fix(network): retry scans skipped during process refresh by @antropos17 in https://github.com/antropos17/Aegis/pull/753
* fix(ui): clarify desktop exit and settings during outages by @antropos17 in https://github.com/antropos17/Aegis/pull/754
* fix(ui): match exit confirmation to app language and theme by @antropos17 in https://github.com/antropos17/Aegis/pull/755
* fix(ui): align sidebar exit button and add spacing by @antropos17 in https://github.com/antropos17/Aegis/pull/756
* chore(deps-dev): bump the npm-minor-patch group with 6 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/748
* chore(deps-dev): upgrade Vitest and coverage to 5.0.3 by @antropos17 in https://github.com/antropos17/Aegis/pull/757


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.18.1-beta...aegis-v0.19.0-beta

## 0.18.1-beta (2026-10-05)

Exited token-cost history now compacts after 256 recent exited records while
preserving active records, cumulative spend and uncertainty. Chokidar is updated
to 4.0.3 and Electron to 43.7.7, including Node 24.21.0 and Undici 7.29.1.
Claude transcript dedup state still needs a retention policy. Windows installer
installation/upgrade/uninstall, Authenticode and macOS/Linux qualification remain
open; see [beta readiness](docs/BETA-READINESS.md).

## What's Changed
* chore(release): record first beta publication and clear version override by @antropos17 in https://github.com/antropos17/Aegis/pull/737
* chore(deps): remove vulnerable Chokidar and development dependency paths by @antropos17 in https://github.com/antropos17/Aegis/pull/739
* fix(tokens): compact exited history while preserving run totals by @antropos17 in https://github.com/antropos17/Aegis/pull/740
* chore(deps): update Electron and embedded runtime to 43.7.7 by @antropos17 in https://github.com/antropos17/Aegis/pull/741


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.18.0-beta...aegis-v0.18.1-beta

## 0.18.0-beta (2026-10-01)

## What's Changed
* fix(logger): bound operational log growth and startup seeding by @antropos17 in https://github.com/antropos17/Aegis/pull/647
* fix(network): bound DNS concurrency per scan by @antropos17 in https://github.com/antropos17/Aegis/pull/649
* fix(security): block malformed Claude hook invocations by @antropos17 in https://github.com/antropos17/Aegis/pull/650
* fix: preserve monitoring state during partial identity loss by @antropos17 in https://github.com/antropos17/Aegis/pull/651
* fix: limit sequence operational log metadata by @antropos17 in https://github.com/antropos17/Aegis/pull/652
* Fix Restart Manager holder generation attribution by @antropos17 in https://github.com/antropos17/Aegis/pull/653
* fix: handle reserved custom agent names safely by @antropos17 in https://github.com/antropos17/Aegis/pull/654
* fix: reject network scans with stale process scope by @antropos17 in https://github.com/antropos17/Aegis/pull/655
* fix: bound alternation in custom path regexes by @antropos17 in https://github.com/antropos17/Aegis/pull/656
* fix: reject UNC paths before reveal filesystem access by @antropos17 in https://github.com/antropos17/Aegis/pull/657
* fix: classify local mapped and IPv6 network endpoints by @antropos17 in https://github.com/antropos17/Aegis/pull/658
* fix: escape untrusted AI analysis telemetry by @antropos17 in https://github.com/antropos17/Aegis/pull/659
* fix: clarify retained audit export scope by @antropos17 in https://github.com/antropos17/Aegis/pull/660
* fix: continue private report retention past sweep cap by @antropos17 in https://github.com/antropos17/Aegis/pull/661
* fix: report failed Windows handle scans in sensor health by @antropos17 in https://github.com/antropos17/Aegis/pull/662
* test: restore Windows Electron smoke coverage by @antropos17 in https://github.com/antropos17/Aegis/pull/663
* fix: enforce report retention cap across directory batches by @antropos17 in https://github.com/antropos17/Aegis/pull/664
* fix: bind Windows CWD to process generation by @antropos17 in https://github.com/antropos17/Aegis/pull/665
* fix(tokens): surface missing birth-time coverage by @antropos17 in https://github.com/antropos17/Aegis/pull/666
* fix: report skipped process scan intervals by @antropos17 in https://github.com/antropos17/Aegis/pull/667
* fix: clarify retained file-event rate by @antropos17 in https://github.com/antropos17/Aegis/pull/668
* feat(audit): surface current-session delivery loss by @antropos17 in https://github.com/antropos17/Aegis/pull/669
* fix(sensor): propagate POSIX handle query failures by @antropos17 in https://github.com/antropos17/Aegis/pull/670
* fix(audit): publish live delivery status by @antropos17 in https://github.com/antropos17/Aegis/pull/671
* fix(monitoring): reject stale file-handle owners after async scans by @antropos17 in https://github.com/antropos17/Aegis/pull/672
* fix(monitoring): bound handle dedup and retain overflow loss by @antropos17 in https://github.com/antropos17/Aegis/pull/673
* fix(monitoring): reset handle dedup on witnessed PID reuse by @antropos17 in https://github.com/antropos17/Aegis/pull/674
* docs(github): refresh 0.17 presentation and source references by @antropos17 in https://github.com/antropos17/Aegis/pull/675
* Add sensitive activity review and guarded process shortcut by @antropos17 in https://github.com/antropos17/Aegis/pull/676
* feat(actions): confirm selected Windows Job launches by @antropos17 in https://github.com/antropos17/Aegis/pull/677
* feat: isolate confirmed Windows actions in AppContainer by @antropos17 in https://github.com/antropos17/Aegis/pull/678
* perf: optimize bounded IPC event batching by @antropos17 in https://github.com/antropos17/Aegis/pull/680
* feat: expose Windows AppContainer route preflight by @antropos17 in https://github.com/antropos17/Aegis/pull/679
* perf(scan): overlap local runtime probes with CWD enrichment by @antropos17 in https://github.com/antropos17/Aegis/pull/681
* feat: persist sensitive alert review state by @antropos17 in https://github.com/antropos17/Aegis/pull/682
* feat: import one approved file into AppContainer action by @antropos17 in https://github.com/antropos17/Aegis/pull/683
* perf: skip premature file-event dedup sweeps by @antropos17 in https://github.com/antropos17/Aegis/pull/684
* fix: bind AppContainer executable to launch approval by @antropos17 in https://github.com/antropos17/Aegis/pull/685
* Track retained AppContainer workspaces privately by @antropos17 in https://github.com/antropos17/Aegis/pull/686
* Verify descendant loopback restriction in AppContainer tests by @antropos17 in https://github.com/antropos17/Aegis/pull/687
* Check AppContainer executable prerequisites before launch by @antropos17 in https://github.com/antropos17/Aegis/pull/688
* perf(scan): reuse process snapshot for IDE extension discovery by @antropos17 in https://github.com/antropos17/Aegis/pull/689
* docs(perf): record completed Windows post-sprint profile by @antropos17 in https://github.com/antropos17/Aegis/pull/690
* docs(protection): prepare enforcement E0 architecture review by @antropos17 in https://github.com/antropos17/Aegis/pull/691
* feat(protection): add inactive session supervisor protocol by @antropos17 in https://github.com/antropos17/Aegis/pull/692
* docs(protection): define token research limits and launch qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/693
* test(protection): qualify filesystem access and propose guest boundary by @antropos17 in https://github.com/antropos17/Aegis/pull/694
* test(protection): add VM admission and recovery fixture by @antropos17 in https://github.com/antropos17/Aegis/pull/695
* feat(enforcement): add native bootstrap qualification fixture by @antropos17 in https://github.com/antropos17/Aegis/pull/696
* feat(enforcement): qualify bounded channel and fixed Node/Git task by @antropos17 in https://github.com/antropos17/Aegis/pull/697
* feat(enforcement): integrate local qualification and result review by @antropos17 in https://github.com/antropos17/Aegis/pull/710
* feat(enforcement): qualify sealed host import fixtures by @antropos17 in https://github.com/antropos17/Aegis/pull/703
* test(enforcement): qualify scoped MCP workflows by @antropos17 in https://github.com/antropos17/Aegis/pull/704
* feat(enforcement): broker bounded model requests by @antropos17 in https://github.com/antropos17/Aegis/pull/705
* feat(enforcement): qualify provider adapter evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/706
* feat(enforcement): inspect retained result bundles by @antropos17 in https://github.com/antropos17/Aegis/pull/707
* feat(enforcement): correlate local decisions and observed effects by @antropos17 in https://github.com/antropos17/Aegis/pull/708
* feat(enforcement): verify offline helper artifacts by @antropos17 in https://github.com/antropos17/Aegis/pull/709
* test(windows): await bounded native fixture cleanup by @antropos17 in https://github.com/antropos17/Aegis/pull/711
* feat(ui): clarify local security actions and result review by @antropos17 in https://github.com/antropos17/Aegis/pull/712
* fix(enforcement): reject terminal input buffered before preview by @antropos17 in https://github.com/antropos17/Aegis/pull/713
* fix: preserve permission drafts and confirmed reset status by @antropos17 in https://github.com/antropos17/Aegis/pull/714
* fix(ui): keep footer status readable and keyboard accessible by @antropos17 in https://github.com/antropos17/Aegis/pull/715
* fix(audit): preserve readable history and truthful delivery state by @antropos17 in https://github.com/antropos17/Aegis/pull/716
* fix(updates): authenticate beta releases and preserve channel progression by @antropos17 in https://github.com/antropos17/Aegis/pull/717
* chore(deps): bump the npm-minor-patch group with 5 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/698
* fix(audit): bound chain tail recovery and preserve pending events by @antropos17 in https://github.com/antropos17/Aegis/pull/718
* fix(packaging): rebuild the production renderer before every package by @antropos17 in https://github.com/antropos17/Aegis/pull/719
* fix(tokens): bound Claude transcript reads across each scan by @antropos17 in https://github.com/antropos17/Aegis/pull/720
* docs(release): prepare beta channel, readiness and upgrade guidance by @antropos17 in https://github.com/antropos17/Aegis/pull/721
* test(windows): await fixture closure and isolate native helper builds by @antropos17 in https://github.com/antropos17/Aegis/pull/722
* chore(release): select the first beta version explicitly by @antropos17 in https://github.com/antropos17/Aegis/pull/723
* fix(ui): localize health states and preserve readable footer status by @antropos17 in https://github.com/antropos17/Aegis/pull/724
* fix(audit): seed historical counters in bounded cancellable turns by @antropos17 in https://github.com/antropos17/Aegis/pull/725
* test(mcp): wait for endpoint publication before observation by @antropos17 in https://github.com/antropos17/Aegis/pull/727
* test(ui): make lazy review readiness deterministic by @antropos17 in https://github.com/antropos17/Aegis/pull/728
* fix(tokens): account for Claude cache read and write pricing by @antropos17 in https://github.com/antropos17/Aegis/pull/726
* test(windows): await bounded Job fixture removal by @antropos17 in https://github.com/antropos17/Aegis/pull/729
* docs(beta): refresh public images and verified release scope by @antropos17 in https://github.com/antropos17/Aegis/pull/730
* docs(beta): keep release scope accurate across publication by @antropos17 in https://github.com/antropos17/Aegis/pull/731
* fix(tokens): bound Claude session registry reads by @antropos17 in https://github.com/antropos17/Aegis/pull/732
* fix(tokens): rotate bounded Claude scans to prevent starvation by @antropos17 in https://github.com/antropos17/Aegis/pull/733
* docs(beta): record final combined development checks by @antropos17 in https://github.com/antropos17/Aegis/pull/734
* test(sealed-import): clean owned corpora after fixture completion by @antropos17 in https://github.com/antropos17/Aegis/pull/735
* fix(deps): update beta runtime and vulnerable dependency ranges by @antropos17 in https://github.com/antropos17/Aegis/pull/736


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.17.0-alpha...aegis-v0.18.0-beta

## 0.17.0-alpha (2026-09-27)

## What's Changed
* feat(mcp): bind durable HTTP grants to selected route by @antropos17 in https://github.com/antropos17/Aegis/pull/534
* feat(mcp): bind durable grants to selected bearer by @antropos17 in https://github.com/antropos17/Aegis/pull/536
* feat(action): require review for selected allow actions by @antropos17 in https://github.com/antropos17/Aegis/pull/537
* test(action): verify review-required CLI boundary by @antropos17 in https://github.com/antropos17/Aegis/pull/538
* fix(action): show required review in coverage checks by @antropos17 in https://github.com/antropos17/Aegis/pull/539
* docs: refresh AI protection handoff by @antropos17 in https://github.com/antropos17/Aegis/pull/540
* feat(action): confirm exact selected file deletion by @antropos17 in https://github.com/antropos17/Aegis/pull/541
* feat(mcp): bind durable stdio grants to selected route by @antropos17 in https://github.com/antropos17/Aegis/pull/542
* test: avoid random UUID collision in handoff canary check by @antropos17 in https://github.com/antropos17/Aegis/pull/543
* fix(ui): clarify catalog risk and action check results by @antropos17 in https://github.com/antropos17/Aegis/pull/544
* feat(observatory): review file activity for current session by @antropos17 in https://github.com/antropos17/Aegis/pull/545
* feat(mcp): review selected file deletion through dedicated tool by @antropos17 in https://github.com/antropos17/Aegis/pull/546
* docs: refresh protection handoff after merged slices by @antropos17 in https://github.com/antropos17/Aegis/pull/547
* feat: observe selected file deletion route by @antropos17 in https://github.com/antropos17/Aegis/pull/548
* test: verify selected deletion with installed Claude by @antropos17 in https://github.com/antropos17/Aegis/pull/549
* feat(ui): guide selected-file deletion setup by @antropos17 in https://github.com/antropos17/Aegis/pull/550
* fix(security): keep provider key out of renderer settings by @antropos17 in https://github.com/antropos17/Aegis/pull/551
* feat(ui): show independent route evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/552
* fix: guard external links and renderer navigation by @antropos17 in https://github.com/antropos17/Aegis/pull/553
* fix(security): bound private HTML report storage by @antropos17 in https://github.com/antropos17/Aegis/pull/554
* feat(inventory): review selected Gemini CLI MCP settings by @antropos17 in https://github.com/antropos17/Aegis/pull/555
* feat(ui): show catalog signature ownership by @antropos17 in https://github.com/antropos17/Aegis/pull/556
* fix(security): gate audit IPC by renderer ownership by @antropos17 in https://github.com/antropos17/Aegis/pull/557
* feat(inventory): observe default Gemini instructions by @antropos17 in https://github.com/antropos17/Aegis/pull/558
* fix: guard settings and policy IPC mutations by renderer owner by @antropos17 in https://github.com/antropos17/Aegis/pull/559
* feat: add opt-in Gemini BeforeTool exact deny hook by @antropos17 in https://github.com/antropos17/Aegis/pull/560
* feat: protect Windows stdio MCP launch with Job Object by @antropos17 in https://github.com/antropos17/Aegis/pull/561
* fix: scope false-positive risk to matching file events by @antropos17 in https://github.com/antropos17/Aegis/pull/562
* feat: show MCP config declarations in local security by @antropos17 in https://github.com/antropos17/Aegis/pull/563
* feat: import cfgaudit SARIF as offline claims by @antropos17 in https://github.com/antropos17/Aegis/pull/564
* fix: assign Windows MCP child to Job at creation by @antropos17 in https://github.com/antropos17/Aegis/pull/565
* fix: bind cfgaudit absolute paths within selected root by @antropos17 in https://github.com/antropos17/Aegis/pull/566
* fix: distinguish selected actions from MCP gateway in Observatory by @antropos17 in https://github.com/antropos17/Aegis/pull/567
* fix: isolate Windows MCP Job helper environment by @antropos17 in https://github.com/antropos17/Aegis/pull/568
* feat: flag unpinned Bun and uv tool launches by @antropos17 in https://github.com/antropos17/Aegis/pull/569
* fix: prioritize severe local review findings by @antropos17 in https://github.com/antropos17/Aegis/pull/570
* feat: review broad Claude execution preapprovals by @antropos17 in https://github.com/antropos17/Aegis/pull/571
* fix: keep legacy provider key inactive until secure migration by @antropos17 in https://github.com/antropos17/Aegis/pull/572
* feat(ui): show unavailable file watch groups by @antropos17 in https://github.com/antropos17/Aegis/pull/573
* fix(security): redact token transcript parser errors by @antropos17 in https://github.com/antropos17/Aegis/pull/574
* feat(action): control selected Windows action descendants by @antropos17 in https://github.com/antropos17/Aegis/pull/575
* feat(security): flag Claude startup permission bypass by @antropos17 in https://github.com/antropos17/Aegis/pull/576
* fix(ui): label unavailable network snapshots by @antropos17 in https://github.com/antropos17/Aegis/pull/577
* feat(audit): record process population observation gaps by @antropos17 in https://github.com/antropos17/Aegis/pull/578
* feat(security): flag ignored Claude project strict allowlist by @antropos17 in https://github.com/antropos17/Aegis/pull/579
* perf(renderer): load local security workspace on demand by @antropos17 in https://github.com/antropos17/Aegis/pull/580
* fix(security): confirm AI analysis egress in main process by @antropos17 in https://github.com/antropos17/Aegis/pull/581
* fix(security): gate process control on fresh stamped identity by @antropos17 in https://github.com/antropos17/Aegis/pull/582
* fix(security): redact IPC rejection diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/583
* fix(security): restrict local IPC reads to owned renderer by @antropos17 in https://github.com/antropos17/Aegis/pull/584
* fix(ui): mark stale event rate unavailable by @antropos17 in https://github.com/antropos17/Aegis/pull/585
* fix(security): bind file dialog IPC to owned renderer by @antropos17 in https://github.com/antropos17/Aegis/pull/586
* fix: bind Windows process controls to verified handle by @antropos17 in https://github.com/antropos17/Aegis/pull/587
* fix(security): bind audit exports to renderer lifetime by @antropos17 in https://github.com/antropos17/Aegis/pull/588
* feat(security): flag Claude MCP server-wide auto-approval by @antropos17 in https://github.com/antropos17/Aegis/pull/589
* feat(security): flag Claude raw API body logging settings by @antropos17 in https://github.com/antropos17/Aegis/pull/590
* fix(ui): clarify automatic blocking scope by @antropos17 in https://github.com/antropos17/Aegis/pull/591
* fix: audit network provider observation gaps by @antropos17 in https://github.com/antropos17/Aegis/pull/592
* fix(security): redact network provider errors from health and logs by @antropos17 in https://github.com/antropos17/Aegis/pull/593
* docs: refresh AEGIS handoff and protection roadmap by @antropos17 in https://github.com/antropos17/Aegis/pull/594
* fix(main): redact scan failure log metadata by @antropos17 in https://github.com/antropos17/Aegis/pull/595
* fix(main): redact process sensor health errors by @antropos17 in https://github.com/antropos17/Aegis/pull/596
* fix(main): redact file watcher health errors by @antropos17 in https://github.com/antropos17/Aegis/pull/597
* fix: redact process snapshot sidecar diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/598
* fix: redact baseline persistence diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/599
* feat(ui): jump to action configuration check by @antropos17 in https://github.com/antropos17/Aegis/pull/600
* feat(audit): record file-watch coverage transitions by @antropos17 in https://github.com/antropos17/Aegis/pull/601
* fix: redact audit index diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/602
* fix: redact operational logger exception output by @antropos17 in https://github.com/antropos17/Aegis/pull/603
* feat(agents): recognize Kimi Code and Amp CLI names by @antropos17 in https://github.com/antropos17/Aegis/pull/604
* fix: bound process enumeration commands by @antropos17 in https://github.com/antropos17/Aegis/pull/605
* fix: redact sequence ingest diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/606
* fix: bound sequence loader failure diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/607
* fix: redact safe storage decryption diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/608
* fix: retry seen agent persistence after write failure by @antropos17 in https://github.com/antropos17/Aegis/pull/609
* fix: bound Anthropic analysis response diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/610
* fix: redact settings temp cleanup diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/611
* fix: roll back failed watchlist writes and redact IPC errors by @antropos17 in https://github.com/antropos17/Aegis/pull/612
* fix: retry fully lost file watch plan with bounded attempts by @antropos17 in https://github.com/antropos17/Aegis/pull/613
* fix: redact flat rule diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/614
* test: verify installed Claude hook adapter failure by @antropos17 in https://github.com/antropos17/Aegis/pull/615
* fix: omit rule filenames from reload IPC by @antropos17 in https://github.com/antropos17/Aegis/pull/616
* fix: retry after confirmed file watch worker death by @antropos17 in https://github.com/antropos17/Aegis/pull/618
* fix: redact token feed failure diagnostics by @antropos17 in https://github.com/antropos17/Aegis/pull/619
* docs: align release and protection handoff with source by @antropos17 in https://github.com/antropos17/Aegis/pull/617
* feat(observatory): align controls and add persistent rule switches by @antropos17 in https://github.com/antropos17/Aegis/pull/620
* fix(config): bound settings and catalog imports by @antropos17 in https://github.com/antropos17/Aegis/pull/621
* fix(logging): redact untrusted diagnostic text by @antropos17 in https://github.com/antropos17/Aegis/pull/622
* fix(rules): bound rule file reads by @antropos17 in https://github.com/antropos17/Aegis/pull/623
* fix(logging): retain only exact log files by @antropos17 in https://github.com/antropos17/Aegis/pull/624
* docs(readme): keep release download guidance current by @antropos17 in https://github.com/antropos17/Aegis/pull/625


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.16.0-alpha...aegis-v0.17.0-alpha

## 0.16.0-alpha (2026-09-26)

## What's Changed
* feat(installer): add Observatory Windows setup wizard by @antropos17 in https://github.com/antropos17/Aegis/pull/449
* feat(etw): measure bounded burst flow and broker forwarding by @antropos17 in https://github.com/antropos17/Aegis/pull/451
* perf(etw): forward validated frames without re-encoding by @antropos17 in https://github.com/antropos17/Aegis/pull/452
* perf(scanner): index process names once per scan by @antropos17 in https://github.com/antropos17/Aegis/pull/453
* perf(anomaly): score only newly emitted warnings by @antropos17 in https://github.com/antropos17/Aegis/pull/454
* perf(tray): avoid history scans and redundant native updates by @antropos17 in https://github.com/antropos17/Aegis/pull/455
* perf(network): classify shared remote addresses once per scan by @antropos17 in https://github.com/antropos17/Aegis/pull/456
* perf(anomaly): reuse profile lookups within deviation checks by @antropos17 in https://github.com/antropos17/Aegis/pull/457
* feat(bench): profile the live monitoring cycle by @antropos17 in https://github.com/antropos17/Aegis/pull/463
* perf(resources): query Windows counters without PowerShell startup by @antropos17 in https://github.com/antropos17/Aegis/pull/464
* perf(network): query the Windows TCP table directly by @antropos17 in https://github.com/antropos17/Aegis/pull/465
* perf(windows): remove recurring PowerShell observer startup by @antropos17 in https://github.com/antropos17/Aegis/pull/466
* feat(security): add scoped AI component inventory and protection plan by @antropos17 in https://github.com/antropos17/Aegis/pull/467
* fix(ui): recover failed workflows and improve compact layouts by @antropos17 in https://github.com/antropos17/Aegis/pull/468
* feat(inventory): parse configs and inspect explicit agent profiles by @antropos17 in https://github.com/antropos17/Aegis/pull/469
* feat(inventory): verify local package metadata and Git manifests by @antropos17 in https://github.com/antropos17/Aegis/pull/470
* feat(inventory): add reviewed snapshots and change detection by @antropos17 in https://github.com/antropos17/Aegis/pull/471
* feat(security): add bounded static review for agent packages by @antropos17 in https://github.com/antropos17/Aegis/pull/472
* feat(security): import offline Cisco analysis reports by @antropos17 in https://github.com/antropos17/Aegis/pull/473
* docs: translate Russian project text into English by @antropos17 in https://github.com/antropos17/Aegis/pull/474
* feat(security): inspect literal JavaScript process calls by @antropos17 in https://github.com/antropos17/Aegis/pull/475
* feat(security): inspect literal Python process calls by @antropos17 in https://github.com/antropos17/Aegis/pull/477
* feat(security): trace commands across selected source files by @antropos17 in https://github.com/antropos17/Aegis/pull/478
* feat(security): trace primitive function return values by @antropos17 in https://github.com/antropos17/Aegis/pull/479
* feat(static-analysis): track ordered shell redirections by @antropos17 in https://github.com/antropos17/Aegis/pull/480
* feat(static-analysis): review bounded instruction patterns by @antropos17 in https://github.com/antropos17/Aegis/pull/481
* feat(observatory): add local security review workspace by @antropos17 in https://github.com/antropos17/Aegis/pull/482
* fix(sequences): calibrate credential and TCP evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/483
* feat(sequences): correlate direct process relatives by @antropos17 in https://github.com/antropos17/Aegis/pull/484
* feat(sequences): correlate bounded ancestor paths by @antropos17 in https://github.com/antropos17/Aegis/pull/485
* fix(ui): prioritize sequence conclusions and events by @antropos17 in https://github.com/antropos17/Aegis/pull/486
* docs(security): define handoff evidence boundaries and next slice by @antropos17 in https://github.com/antropos17/Aegis/pull/487
* feat(security): import bounded offline subagent lifecycle evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/488
* docs(context): save AI protection handoff for next chat by @antropos17 in https://github.com/antropos17/Aegis/pull/489
* feat(events): add bounded lifecycle receiver boundary (B1) by @antropos17 in https://github.com/antropos17/Aegis/pull/490
* feat(events): add opt-in live lifecycle transport (B1) by @antropos17 in https://github.com/antropos17/Aegis/pull/491
* chore(dev): add source maps and scoped security tooling by @antropos17 in https://github.com/antropos17/Aegis/pull/492
* feat(policy): add experimental exact-input Bash hook by @antropos17 in https://github.com/antropos17/Aegis/pull/494
* feat(policy): correlate decisions with bounded after reports by @antropos17 in https://github.com/antropos17/Aegis/pull/495
* feat(policy): own explicitly approved direct process launches by @antropos17 in https://github.com/antropos17/Aegis/pull/496
* feat(policy): expose selected actions through bounded MCP stdio by @antropos17 in https://github.com/antropos17/Aegis/pull/497
* feat(policy): pin MCP action revisions for each connection by @antropos17 in https://github.com/antropos17/Aegis/pull/498
* feat(policy): confirm exact actions through a bounded terminal review by @antropos17 in https://github.com/antropos17/Aegis/pull/499
* feat(policy): bridge MCP calls to a separate operator review terminal by @antropos17 in https://github.com/antropos17/Aegis/pull/500
* test(policy): verify terminal review through installed Claude MCP by @antropos17 in https://github.com/antropos17/Aegis/pull/501
* feat(policy): check selected action routes without execution by @antropos17 in https://github.com/antropos17/Aegis/pull/502
* feat(policy): route an operator-selected MCP action catalog by @antropos17 in https://github.com/antropos17/Aegis/pull/503
* test: verify MCP catalog routing through installed Claude by @antropos17 in https://github.com/antropos17/Aegis/pull/504
* feat: add nonexecuting MCP catalog preflight by @antropos17 in https://github.com/antropos17/Aegis/pull/505
* feat: expose read-only MCP connection status by @antropos17 in https://github.com/antropos17/Aegis/pull/506
* feat: generate explicit MCP client configurations by @antropos17 in https://github.com/antropos17/Aegis/pull/507
* test: verify MCP status through installed Claude by @antropos17 in https://github.com/antropos17/Aegis/pull/508
* feat: show action configuration checks in Observatory by @antropos17 in https://github.com/antropos17/Aegis/pull/509
* feat(ui): guide users through monitoring and review tasks by @antropos17 in https://github.com/antropos17/Aegis/pull/510
* feat(ui): distinguish workspaces and fix navigation jumps by @antropos17 in https://github.com/antropos17/Aegis/pull/511
* docs: refresh GitHub project guides and verified links by @antropos17 in https://github.com/antropos17/Aegis/pull/512
* feat(coverage): observe live MCP routes and connection loss by @antropos17 in https://github.com/antropos17/Aegis/pull/513
* feat(desktop): refresh icons and add tray settings navigation by @antropos17 in https://github.com/antropos17/Aegis/pull/514
* feat(mcp): export opt-in observation configuration by @antropos17 in https://github.com/antropos17/Aegis/pull/515
* fix(desktop): restore packaged Windows startup by @antropos17 in https://github.com/antropos17/Aegis/pull/516
* test(observation): verify installed Claude connection lifecycle by @antropos17 in https://github.com/antropos17/Aegis/pull/517
* test(observatory): remove expensive global queries from view switching test by @antropos17 in https://github.com/antropos17/Aegis/pull/518
* test(actions): verify live observation during review and pending disconnect by @antropos17 in https://github.com/antropos17/Aegis/pull/519
* fix(observatory): prioritize dashboard evidence and compact review layout by @antropos17 in https://github.com/antropos17/Aegis/pull/520
* fix(observatory): keep returned activity focus visible after detail reflow by @antropos17 in https://github.com/antropos17/Aegis/pull/521
* test(observation): verify catalog terminal review lifecycle by @antropos17 in https://github.com/antropos17/Aegis/pull/522
* test(observation): verify running child cancellation by @antropos17 in https://github.com/antropos17/Aegis/pull/523
* test(observation): verify installed provider cancellation by @antropos17 in https://github.com/antropos17/Aegis/pull/525
* test(observation): verify abrupt MCP owner death by @antropos17 in https://github.com/antropos17/Aegis/pull/526
* test(observation): complete scoped B5 interruption cycle by @antropos17 in https://github.com/antropos17/Aegis/pull/527
* feat(mcp): gate selected stdio servers with exact tool grants by @antropos17 in https://github.com/antropos17/Aegis/pull/528
* feat(mcp): add finite loopback HTTP gateway by @antropos17 in https://github.com/antropos17/Aegis/pull/529
* feat(mcp): persist expiring one-attempt gateway grants by @antropos17 in https://github.com/antropos17/Aegis/pull/530
* feat(mcp): add explicit certificate-pinned HTTPS gateway by @antropos17 in https://github.com/antropos17/Aegis/pull/531
* feat(mcp): guard tool payloads with pinned known-secret policy by @antropos17 in https://github.com/antropos17/Aegis/pull/532
* chore(deps): bump the npm-minor-patch group across 1 directory with 8 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/524
* chore(deps-dev): bump @testing-library/jest-dom from 6.9.1 to 7.0.1 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/462
* chore(deps-dev): bump @types/node from 25.3.5 to 26.6.2 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/460
* chore(deps): update Svelte Prettier plugin and formatting by @antropos17 in https://github.com/antropos17/Aegis/pull/533


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.15.0-alpha...aegis-v0.16.0-alpha

## 0.15.0-alpha (2026-09-12)

## What's Changed
* docs: record verified 0.14.1-alpha release by @antropos17 in https://github.com/antropos17/Aegis/pull/363
* docs: record installed 0.14.1-alpha upgrade by @antropos17 in https://github.com/antropos17/Aegis/pull/365
* docs: record WSL observation recovery by @antropos17 in https://github.com/antropos17/Aegis/pull/366
* feat: add consent-driven signed Windows updates by @antropos17 in https://github.com/antropos17/Aegis/pull/367
* feat(ui): show navigation keyboard shortcut hints by @antropos17 in https://github.com/antropos17/Aegis/pull/368
* fix: recover WSL discovery after availability changes by @antropos17 in https://github.com/antropos17/Aegis/pull/369
* fix: reject incomplete audit exports by @antropos17 in https://github.com/antropos17/Aegis/pull/370
* fix: retain stale WSL observations through discovery outages by @antropos17 in https://github.com/antropos17/Aegis/pull/371
* perf: share fresh Windows process observations across scan stages by @antropos17 in https://github.com/antropos17/Aegis/pull/372
* perf: stream audit exports with atomic destination replacement by @antropos17 in https://github.com/antropos17/Aegis/pull/373
* perf: retire completed baseline instances after confirmed exits by @antropos17 in https://github.com/antropos17/Aegis/pull/374
* docs: reconcile remaining development roadmap with shipped work by @antropos17 in https://github.com/antropos17/Aegis/pull/375
* test: cover YAML failure boundaries and OpenClaw detection by @antropos17 in https://github.com/antropos17/Aegis/pull/376
* feat: observe fresh Linux process generations by @antropos17 in https://github.com/antropos17/Aegis/pull/377
* feat: group application process trees in data and cards by @antropos17 in https://github.com/antropos17/Aegis/pull/378
* fix: show skill names in observed file events by @antropos17 in https://github.com/antropos17/Aegis/pull/379
* feat: prepare Windows ETW measurement harness by @antropos17 in https://github.com/antropos17/Aegis/pull/380
* feat: add repeated ETW load measurements by @antropos17 in https://github.com/antropos17/Aegis/pull/381
* feat: compare ETW buffer budgets and sample sustained memory by @antropos17 in https://github.com/antropos17/Aegis/pull/382
* docs: update ETW results and new-session handoff by @antropos17 in https://github.com/antropos17/Aegis/pull/383
* docs(etw): design sensor boundary and offline B3 contract by @antropos17 in https://github.com/antropos17/Aegis/pull/384
* feat(etw): add offline protocol and session health contract by @antropos17 in https://github.com/antropos17/Aegis/pull/385
* feat(etw): add isolated broker collector lifecycle harness by @antropos17 in https://github.com/antropos17/Aegis/pull/386
* docs(etw): record successful real UAC session stop by @antropos17 in https://github.com/antropos17/Aegis/pull/387
* feat(etw): verify elevated cleanup through independent receipt pipe by @antropos17 in https://github.com/antropos17/Aegis/pull/388
* fix(ui): make activity controls and compact layouts usable by @antropos17 in https://github.com/antropos17/Aegis/pull/389
* fix(ui): quiet background scans and improve tab contrast by @antropos17 in https://github.com/antropos17/Aegis/pull/390
* feat(etw): verify broker death with independent query witness by @antropos17 in https://github.com/antropos17/Aegis/pull/391
* feat(etw): add controlled consent rejection probes by @antropos17 in https://github.com/antropos17/Aegis/pull/392
* docs(etw): retain unexpected early consent evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/393
* docs(etw): record verified refusal and late consent by @antropos17 in https://github.com/antropos17/Aegis/pull/394
* feat(etw): add bounded suspend lifecycle harness by @antropos17 in https://github.com/antropos17/Aegis/pull/395
* docs: align GitHub project pages with current behavior by @antropos17 in https://github.com/antropos17/Aegis/pull/396
* docs: refresh contributor credits and workflow examples by @antropos17 in https://github.com/antropos17/Aegis/pull/397
* docs: simplify README and remove outdated previews by @antropos17 in https://github.com/antropos17/Aegis/pull/398
* docs: restore star history chart by @antropos17 in https://github.com/antropos17/Aegis/pull/399
* feat(etw): connect bounded diagnostic file backend by @antropos17 in https://github.com/antropos17/Aegis/pull/400
* feat(ui): integrate Observatory desktop workspace by @antropos17 in https://github.com/antropos17/Aegis/pull/401
* fix(ui): restore reviewed Observatory layout and visual behavior by @antropos17 in https://github.com/antropos17/Aegis/pull/402
* fix(ui): preserve the approved Observatory template throughout desktop by @antropos17 in https://github.com/antropos17/Aegis/pull/403
* fix(ui): group agent processes and correct theme behavior by @antropos17 in https://github.com/antropos17/Aegis/pull/404
* fix(ui): clarify radar groups and separate monitoring panels by @antropos17 in https://github.com/antropos17/Aegis/pull/405
* feat(ui): add motion feedback throughout Observatory by @antropos17 in https://github.com/antropos17/Aegis/pull/406
* fix(radar): restore file and network resource layers by @antropos17 in https://github.com/antropos17/Aegis/pull/407
* fix(observatory): clarify resource identity and group repeated evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/408
* feat(ui): organize detail windows into readable tabs by @antropos17 in https://github.com/antropos17/Aegis/pull/409
* feat(ui): organize workspaces and add live performance monitors by @antropos17 in https://github.com/antropos17/Aegis/pull/410
* fix(charts): separate source clocks and correct live graph history by @antropos17 in https://github.com/antropos17/Aegis/pull/411
* fix: reconcile telemetry and settings workflows by @antropos17 in https://github.com/antropos17/Aegis/pull/412
* fix: preserve settings patches and resource collection history by @antropos17 in https://github.com/antropos17/Aegis/pull/413
* fix: align section grouping and preserve observation evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/414
* feat(ui): explain agent risk and worker processes by @antropos17 in https://github.com/antropos17/Aegis/pull/415
* fix(ui): simplify navigation and scope agent statistics by @antropos17 in https://github.com/antropos17/Aegis/pull/416
* perf(main): avoid redundant resource and token collection by @antropos17 in https://github.com/antropos17/Aegis/pull/417
* feat(ui): center monitoring on a shared agent workspace by @antropos17 in https://github.com/antropos17/Aegis/pull/418
* fix(ui): keep Monitoring global and unify control sizing by @antropos17 in https://github.com/antropos17/Aegis/pull/419
* fix(ui): remove jumping motion and preserve navigation scroll by @antropos17 in https://github.com/antropos17/Aegis/pull/420
* fix(monitoring): retain file transitions and recover DNS evidence by @antropos17 in https://github.com/antropos17/Aegis/pull/421
* perf(ui): share snapshot assessments and reuse clock formatters by @antropos17 in https://github.com/antropos17/Aegis/pull/422
* fix(ui): switch agent sections without scrolling by @antropos17 in https://github.com/antropos17/Aegis/pull/423
* fix(ui): keep evidence pagination and focus stationary by @antropos17 in https://github.com/antropos17/Aegis/pull/424
* fix(ui): separate activity panels and hold inspected intervals by @antropos17 in https://github.com/antropos17/Aegis/pull/426
* feat(ui): refine settings layout and precise controls by @antropos17 in https://github.com/antropos17/Aegis/pull/427
* fix(etw): keep process probes off the ingress drain by @antropos17 in https://github.com/antropos17/Aegis/pull/428
* docs(etw): record live mapper burst measurement by @antropos17 in https://github.com/antropos17/Aegis/pull/429
* feat(etw): report losses by collector stage by @antropos17 in https://github.com/antropos17/Aegis/pull/430
* test(etw): add repeatable live file load measurement by @antropos17 in https://github.com/antropos17/Aegis/pull/431
* perf(etw): encode output batches once and classify drops by @antropos17 in https://github.com/antropos17/Aegis/pull/432
* feat(etw): measure collector and main service intervals by @antropos17 in https://github.com/antropos17/Aegis/pull/433
* perf(etw): wake output pump on queued records by @antropos17 in https://github.com/antropos17/Aegis/pull/434
* feat(ui): make agent activity and protection limits clear by @antropos17 in https://github.com/antropos17/Aegis/pull/435
* feat(radar): make file and network relationships explorable by @antropos17 in https://github.com/antropos17/Aegis/pull/436
* fix(radar): keep selection clear of agent numbers by @antropos17 in https://github.com/antropos17/Aegis/pull/437
* fix(ui): keep watchlist feedback and controls together by @antropos17 in https://github.com/antropos17/Aegis/pull/438
* docs: align project instructions with Observatory and CI by @antropos17 in https://github.com/antropos17/Aegis/pull/439
* feat(ui): restore localization and make radar the default view by @antropos17 in https://github.com/antropos17/Aegis/pull/440
* fix(ui): smooth circular radar agent markers by @antropos17 in https://github.com/antropos17/Aegis/pull/441
* feat(ui): expose monitoring modes and add action icons by @antropos17 in https://github.com/antropos17/Aegis/pull/442
* feat(ui): distinguish file and network resource icons by @antropos17 in https://github.com/antropos17/Aegis/pull/443
* feat(ui): clarify process controls and resource details by @antropos17 in https://github.com/antropos17/Aegis/pull/444
* feat(ui): add section navigation icons by @antropos17 in https://github.com/antropos17/Aegis/pull/445
* ci(release): qualify signed Windows candidate without publishing by @antropos17 in https://github.com/antropos17/Aegis/pull/446
* fix(ci): stabilize Windows release qualification by @antropos17 in https://github.com/antropos17/Aegis/pull/448


**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.14.1-alpha...aegis-v0.15.0-alpha

## 0.14.1-alpha (2026-09-07)

## What's Changed
* build(deps): bump the npm-minor-patch group across 1 directory with 12 updates by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/350
* build(deps-dev): bump lint-staged from 16.3.2 to 17.4.1 by @dependabot[bot] in https://github.com/antropos17/Aegis/pull/351
* fix(deps): clear development dependency audit findings by @antropos17 in https://github.com/antropos17/Aegis/pull/359
* docs: record installed Windows upgrade verification by @antropos17 in https://github.com/antropos17/Aegis/pull/360
* chore: measure Windows watcher startup pauses by @antropos17 in https://github.com/antropos17/Aegis/pull/361
* perf: move evidence file watchers off the main thread by @antropos17 in https://github.com/antropos17/Aegis/pull/362

## New Contributors
* @dependabot[bot] made their first contribution in https://github.com/antropos17/Aegis/pull/350

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.14.0-alpha...aegis-v0.14.1-alpha

## 0.14.0-alpha (2026-09-07)

## What's Changed
* docs: link release verification from README, unpin progress.md Status by @antropos17 in https://github.com/antropos17/Aegis/pull/286
* docs: fix manifest scope, supported versions, and non-goal wording by @antropos17 in https://github.com/antropos17/Aegis/pull/288
* chore: remove deprecated SENSITIVE_RULES from constants.js by @antropos17 in https://github.com/antropos17/Aegis/pull/289
* docs: purge cut approaches from roadmap and blind-spot table by @antropos17 in https://github.com/antropos17/Aegis/pull/290
* chore: drop the dead sensitive-rule count from consistency-reviewer by @antropos17 in https://github.com/antropos17/Aegis/pull/291
* chore: drop the dangling SENSITIVE_RULES reference from rule-loader's header by @antropos17 in https://github.com/antropos17/Aegis/pull/292
* docs(memory-bank): record the 0.13.0-alpha release and the release-PR approval rule by @antropos17 in https://github.com/antropos17/Aegis/pull/293
* feat(shared): project internal events onto an ECS view at the boundary by @antropos17 in https://github.com/antropos17/Aegis/pull/294
* feat(health): sensor health for the secondary detectors, DEGRADED for an unread process table by @antropos17 in https://github.com/antropos17/Aegis/pull/295
* docs: record the actor-secret-hold flake and name the ETW sidecar by @antropos17 in https://github.com/antropos17/Aegis/pull/296
* feat(bench): B2.5 — confirm the catalogue against the oracle, then score the sensor by @antropos17 in https://github.com/antropos17/Aegis/pull/297
* fix(bench): close the three B2.5 findings, and correct one of them by @antropos17 in https://github.com/antropos17/Aegis/pull/302
* docs(memory-bank): record the ECS/health/B2.5 sessions and the corrected finding by @antropos17 in https://github.com/antropos17/Aegis/pull/303
* fix(tooling): point coverage include at toast.ts, not toast.js by @MsfPablo in https://github.com/antropos17/Aegis/pull/298
* fix(renderer): route SummaryCards labels through i18n by @MsfPablo in https://github.com/antropos17/Aegis/pull/301
* docs: align the Node.js requirement with engines in package.json by @MsfPablo in https://github.com/antropos17/Aegis/pull/299
* docs: name a branch prefix and issue labels that exist by @MsfPablo in https://github.com/antropos17/Aegis/pull/300
* docs: record the sequence-rules plan as a roadmap document and log session #2 by @antropos17 in https://github.com/antropos17/Aegis/pull/307
* feat(rules): load rules/sequences/ correlations with the full refusal matrix by @antropos17 in https://github.com/antropos17/Aegis/pull/308
* feat(rules): land rules/sequences/sequences.yaml with SEQ001, its parity test and derived counters by @antropos17 in https://github.com/antropos17/Aegis/pull/309
* feat(sequences): run the temporal_ordered state machine on an injected clock by @antropos17 in https://github.com/antropos17/Aegis/pull/310
* docs: correct the .prettierignore fixtures comment after #261 by @MsfPablo in https://github.com/antropos17/Aegis/pull/304
* docs: drop hand-maintained counts that sit outside the counts:check gate by @MsfPablo in https://github.com/antropos17/Aegis/pull/306
* refactor(rules): route rule-loader warnings through the structured logger by @MsfPablo in https://github.com/antropos17/Aegis/pull/305
* docs(memory-bank): record ai-mistakes #37-#39 and the #308-#310 progress entry by @antropos17 in https://github.com/antropos17/Aegis/pull/311
* feat(sequences): bound the engine, close states on agent-exit and emit an attributed detection by @antropos17 in https://github.com/antropos17/Aegis/pull/312
* feat(sequences): feed the engine through the five scan taps and init it from the loader by @antropos17 in https://github.com/antropos17/Aegis/pull/313
* docs: fix the fork-PR approval condition, the 300-line rule and the version pointer by @antropos17 in https://github.com/antropos17/Aegis/pull/314
* test(bench): stage a small executable in the actor secret-hold cases by @antropos17 in https://github.com/antropos17/Aegis/pull/317
* feat(sequences): emit the detection as an audit record, merge its score and expose engine stats by @antropos17 in https://github.com/antropos17/Aegis/pull/316
* fix(renderer): size summary cards by their strip, not the viewport by @antropos17 in https://github.com/antropos17/Aegis/pull/315
* feat(sequences): hot-reload rules/sequences through a second watcher and prove the path end to end by @antropos17 in https://github.com/antropos17/Aegis/pull/318
* test(sequences): prove the engine gate is load-bearing with four injected mutants by @antropos17 in https://github.com/antropos17/Aegis/pull/319
* docs(memory-bank): record #315, #319 and the queue audit; refresh two stale sentences by @antropos17 in https://github.com/antropos17/Aegis/pull/320
* chore(release): bump the llms version lines via release-please extra-files by @antropos17 in https://github.com/antropos17/Aegis/pull/321
* feat(ipc): retain sensitive events under file-access batcher capacity pressure by @antropos17 in https://github.com/antropos17/Aegis/pull/322
* feat(health): B5 — powerMonitor suspend/resume observation gap by @antropos17 in https://github.com/antropos17/Aegis/pull/323
* docs(roadmap): add audit-index roadmap, blocked on Electron >= 35 by @antropos17 in https://github.com/antropos17/Aegis/pull/324
* docs(media): capture the evidence chain to docs/media by @antropos17 in https://github.com/antropos17/Aegis/pull/325
* docs(memory-bank): ai-mistakes #41 — git worktree remove deletes through a node_modules junction by @antropos17 in https://github.com/antropos17/Aegis/pull/326
* feat(renderer): retain sensitive rows under the events store cap and count what fell off by @antropos17 in https://github.com/antropos17/Aegis/pull/327
* test(health): B8 — the cross-sensor umbrella suite over the real composer by @antropos17 in https://github.com/antropos17/Aegis/pull/329
* fix(health): read-mechanism ownership — the idle file read leaf is UNSUPPORTED, not STARTING forever by @antropos17 in https://github.com/antropos17/Aegis/pull/330
* fix(audit): filter history by type in main and open the D+1 file for a cursor in day D by @antropos17 in https://github.com/antropos17/Aegis/pull/331
* fix(renderer): agent card alerts on the same anomaly gate as the toast by @antropos17 in https://github.com/antropos17/Aegis/pull/333
* fix(health): an empty fleet is a confirmed zero on the file read leaf, not STARTING forever by @antropos17 in https://github.com/antropos17/Aegis/pull/335
* chore: Electron 33 -> 43.4.1, Node 22 -> 24 across CI, engines and docs by @antropos17 in https://github.com/antropos17/Aegis/pull/334
* docs(memory-bank): ai-mistakes #44 and #45 — conflict markers past a ;-chain, Permission denied without a junction by @antropos17 in https://github.com/antropos17/Aegis/pull/336
* feat(audit): audit index block 1 — node:sqlite projection written at flush, rebuilt from the JSONL by @antropos17 in https://github.com/antropos17/Aegis/pull/337
* chore: adapt project harness to Codex CLI by @antropos17 in https://github.com/antropos17/Aegis/pull/342
* fix: restrict project Codex sandbox permissions by @antropos17 in https://github.com/antropos17/Aegis/pull/343
* fix: preserve branch guard exit code on Windows by @antropos17 in https://github.com/antropos17/Aegis/pull/344
* docs: streamline project instructions for Astra by @antropos17 in https://github.com/antropos17/Aegis/pull/345
* docs: record Codex migration and PowerShell hook lesson by @antropos17 in https://github.com/antropos17/Aegis/pull/346
* feat: read audit history through the SQLite index by @antropos17 in https://github.com/antropos17/Aegis/pull/347
* docs: save session handoff after audit index merge by @antropos17 in https://github.com/antropos17/Aegis/pull/348
* fix: default export save dialogs to Downloads by @antropos17 in https://github.com/antropos17/Aegis/pull/349
* docs: align the audit-trail format with AuditRecordV1 and name the v0 marker by @MsfPablo in https://github.com/antropos17/Aegis/pull/340
* docs: point the demo Quick Start at the dev server, not the non-composing build:start pair by @MsfPablo in https://github.com/antropos17/Aegis/pull/341
* chore(deps): add dependabot.yml for grouped weekly npm updates by @MsfPablo in https://github.com/antropos17/Aegis/pull/338
* fix(release): generate changelog from merged pull requests by @antropos17 in https://github.com/antropos17/Aegis/pull/355
* fix(packaging): include detection rules and runtime icon by @antropos17 in https://github.com/antropos17/Aegis/pull/356
* fix(watchers): skip virtual ASAR watch roots by @antropos17 in https://github.com/antropos17/Aegis/pull/357

## New Contributors
* @MsfPablo made their first contribution in https://github.com/antropos17/Aegis/pull/298

**Full Changelog**: https://github.com/antropos17/Aegis/compare/aegis-v0.13.0-alpha...aegis-v0.14.0-alpha

## [0.13.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.12.0-alpha...aegis-v0.13.0-alpha) (2026-08-23)


### Features

* **ipc:** bound and coalesce the file-access display lane, surface its counters ([3d11071](https://github.com/antropos17/Aegis/commit/3d110712bfaa7dba92b04a7e7f2d99b9a4bcdcd0))
* **ipc:** bound and coalesce the file-access display lane, surface its counters ([7c264e5](https://github.com/antropos17/Aegis/commit/7c264e5bc78c60e7a7605d44c665140c8287ab56))
* **ipc:** bound the append buffer with capacity, coalescing and honest counters ([f2a26c7](https://github.com/antropos17/Aegis/commit/f2a26c74a5c3bd1adcace637fe2ed06794699288))
* **ipc:** bound the append buffer with capacity, coalescing and honest counters ([681db0e](https://github.com/antropos17/Aegis/commit/681db0e9e17cc4a3aeaed8f5d6fc4cfdffbebfe1))
* **release:** sign every release with an offline-verifiable Ed25519 manifest ([c52fba0](https://github.com/antropos17/Aegis/commit/c52fba01d97b43e1e27d0c7658bf7bbf44e79c21))
* **release:** sign every release with an offline-verifiable Ed25519 manifest ([5cbfea1](https://github.com/antropos17/Aegis/commit/5cbfea1ec34d90c406d02a97bc372f1c3876b9f7))


### Bug Fixes

* localize agent stats panel ([0b21a90](https://github.com/antropos17/Aegis/commit/0b21a909b71b869d79f8ff9352969637019949ba))
* localize agent stats panel ([0ef5ec3](https://github.com/antropos17/Aegis/commit/0ef5ec3c4813e18e662a78aa9f70c3ab65742579))
* **release:** name the unmatched file when a renamed asset was also altered ([ef1f0a8](https://github.com/antropos17/Aegis/commit/ef1f0a8099666d324f4938d6441fb7e0b8491455))
* **renderer:** correct GitHub org in demo banner link ([7684624](https://github.com/antropos17/Aegis/commit/768462459610db6bf9cf485386316d29922b30d9))
* **renderer:** correct GitHub org in demo banner link ([87f4eb2](https://github.com/antropos17/Aegis/commit/87f4eb2d360cff10b78f387ea9e5094fbfb4fd3c)), closes [#276](https://github.com/antropos17/Aegis/issues/276)


### Documentation

* **memory-bank:** record the first fork-PR merges and two review lessons ([3e6bf3a](https://github.com/antropos17/Aegis/commit/3e6bf3af5ae11658b7e01bec67930fdd5df78032))
* **memory-bank:** record the first fork-PR merges and two review lessons ([97b989b](https://github.com/antropos17/Aegis/commit/97b989ba1a16b6b109102bb42af461b3a918ab8a))
* replace machine-specific repository paths ([#269](https://github.com/antropos17/Aegis/issues/269)) ([c5e1c83](https://github.com/antropos17/Aegis/commit/c5e1c83add38a31a461b406a63a4eab52562ca0e))
* replace machine-specific repository paths ([#269](https://github.com/antropos17/Aegis/issues/269)) ([26a82da](https://github.com/antropos17/Aegis/commit/26a82da548a1647f4bf9b9cf8b8bcdb5c502e94f))
* **research:** record competitor-audit decisions in RESEARCH-BASELINE ([2a1c36a](https://github.com/antropos17/Aegis/commit/2a1c36a13e97b611f3e22b8a9e7a6e0c017a27b6))
* **research:** record competitor-audit decisions in RESEARCH-BASELINE ([63ab60a](https://github.com/antropos17/Aegis/commit/63ab60a430a88916d53690ad11aea017fad5ebdb))

## [0.12.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.11.0-alpha...aegis-v0.12.0-alpha) (2026-08-21)


### Features

* **bench:** a scenario that reaches the Restart Manager branch, and two that cannot exist ([aed4228](https://github.com/antropos17/Aegis/commit/aed4228a2a5e9f6b00865de29ded3e6d37f481d1))
* **bench:** add Bench V1 run skeleton and gate the bench tree ([51bf8ba](https://github.com/antropos17/Aegis/commit/51bf8baa883808bf18b22a1dc0557fff3f9a684d))
* **bench:** add the B2.3 Sysmon oracle adapter (offline contract closure) ([c048643](https://github.com/antropos17/Aegis/commit/c0486439e93a8c471b1d8b75b795eadebdd9f004))
* **bench:** B2.3 Sysmon oracle adapter — offline contract closure ([441d914](https://github.com/antropos17/Aegis/commit/441d91448512ec38c675fb601fd6c15e448ba6f9))
* **bench:** Bench V1 run skeleton and gate coverage for bench/ (B2.1) ([25351d4](https://github.com/antropos17/Aegis/commit/25351d429bf8cb17d1ee4228b492aafe45314920))
* **bench:** capture what the sensor recorded in arm A ([d027f0c](https://github.com/antropos17/Aegis/commit/d027f0c42cb255978144184fee426a6b4ab5fa92))
* **bench:** capture what the sensor recorded in arm A ([3143435](https://github.com/antropos17/Aegis/commit/3143435a5c929be63d0fd012a5e186e7278212c9))
* **bench:** join the catalogue against the observation set and write run-report.json ([6283f37](https://github.com/antropos17/Aegis/commit/6283f3749373dcffda562b298bad674212800e53))
* **bench:** join the catalogue against the observation set and write run-report.json ([76525d7](https://github.com/antropos17/Aegis/commit/76525d7cb622bac331b5cdf5bf4df14d23421183))
* **bench:** rebuild run-report.json from a recorded run directory ([e423e6c](https://github.com/antropos17/Aegis/commit/e423e6cf023f3c76cf7454dd2d0e521d1b69b0dd))
* **bench:** rebuild run-report.json from a recorded run directory ([55e111d](https://github.com/antropos17/Aegis/commit/55e111dbe024a6dfa052baad73ea3f480c04e977))
* **bench:** record which renderer produced a run report, and replay against it ([b58ba44](https://github.com/antropos17/Aegis/commit/b58ba447a88b50743ce746bfb8edd4a51bbe6d9d))
* **bench:** record which renderer produced a run report, and replay against it ([dc7e1ab](https://github.com/antropos17/Aegis/commit/dc7e1ab227169beff1d75d4ad1a28c64fa2dc78a))
* **bench:** scenario format, schema and the actor that emits the catalogue ([02f1d8c](https://github.com/antropos17/Aegis/commit/02f1d8cd19cffe765ccae276d291d483df78cfba))
* **bench:** scenario format, schema and the actor that emits the catalogue ([2cb4366](https://github.com/antropos17/Aegis/commit/2cb4366ccc692fc763a9a2677cf71d011c946948))
* **bench:** the trace replay harness, and a structural guard on the wiring it copies ([4d604af](https://github.com/antropos17/Aegis/commit/4d604af785266bb73b691a39d295b19ad88260b5))
* **bench:** the trace replay harness, and a structural guard on the wiring it copies ([6b10a6c](https://github.com/antropos17/Aegis/commit/6b10a6cb0bf0517f81a2c13a622f31bf66fd5e4e))
* **bench:** trace format — schema, environment, writer, reader and its refusals ([c9d3ad7](https://github.com/antropos17/Aegis/commit/c9d3ad728221b8e02e26d1fb5c42ad4bdf11415c))
* **bench:** trace format — schema, environment, writer, reader and its refusals ([31c8d60](https://github.com/antropos17/Aegis/commit/31c8d60cbe0c4d3fbfdde3701ab6b6bfc0cd2e3a))
* **bench:** trace recorder — input tap over published seams, offline derivation ([44f1b91](https://github.com/antropos17/Aegis/commit/44f1b9165f644ec770a11e070cf0589638199d44))
* **bench:** trace recorder — input tap over published seams, offline derivation ([95725ec](https://github.com/antropos17/Aegis/commit/95725ecbb3c7e5dc98237b731d818573e2a2cfca))
* **bench:** virtual clock and the preload that installs it ([d42e9a3](https://github.com/antropos17/Aegis/commit/d42e9a3336516f19ef624a4d5f68bf4a85e7cf15))
* **bench:** virtual clock and the preload that installs it ([bf02fba](https://github.com/antropos17/Aegis/commit/bf02fba5e4df1ff4c30fac9b1920b2f28b407eee))
* **identity:** generation witness gates cache reuse (Block 1, PR-A) ([f0487f5](https://github.com/antropos17/Aegis/commit/f0487f50169dd0d2b38a71db2ad8b863d19df0c1))
* **main:** app-level health derivation over the sensor leaves ([cd03e1e](https://github.com/antropos17/Aegis/commit/cd03e1e2e8730e5e89e6c1d4f75ea8747225e4f9))
* **main:** app-level health derivation over the sensor leaves ([67536b3](https://github.com/antropos17/Aegis/commit/67536b37e1c0284682ac838cfc1c0c4d437e43c6))
* **main:** compose app health into getStats and defer the stats payload ([ab0fab8](https://github.com/antropos17/Aegis/commit/ab0fab8c84841b112a8fd9f84bfdc756568fc61b))
* **main:** compose app health into getStats and defer the stats payload ([fa4b923](https://github.com/antropos17/Aegis/commit/fa4b923a3c2924370de5679e27f1095269a4948b))
* **main:** derive chokidar health from a watch-root plan registry ([0651285](https://github.com/antropos17/Aegis/commit/0651285483d02d83c77d05b70abd6721484adf49))
* **main:** derive chokidar health from a watch-root plan registry ([996629b](https://github.com/antropos17/Aegis/commit/996629b718d1b90f7febafec2ab7da0a5372fa12))
* **main:** emit per-agent resource records keyed by instanceId ([207b5b3](https://github.com/antropos17/Aegis/commit/207b5b3b2b2e4d4a3d26ccaf63d4d2c6355649c6))
* **main:** emit per-agent resource records keyed by instanceId ([e5db42a](https://github.com/antropos17/Aegis/commit/e5db42a00f5b9d2718d7a1d913fefc8be0df24f0))
* **main:** gate every agent-scoped consumer on population reliability ([5b0ceba](https://github.com/antropos17/Aegis/commit/5b0ceba0f1a58b4b1c498cfcc5956071e5a564e0))
* **main:** gate every agent-scoped consumer on population reliability ([e37b610](https://github.com/antropos17/Aegis/commit/e37b61003ed8f3d3e35617d5592ec742e60649dc))
* **platform:** choose the process-table provider, CIM as emergency fallback ([d6242c2](https://github.com/antropos17/Aegis/commit/d6242c2b7e657b9972721e68518d7495c9e6ff7a))
* **platform:** frame codec and supervised client for the snapshot sidecar ([0556974](https://github.com/antropos17/Aegis/commit/0556974f6dfb4b028612e32aef26d16ca0a52745))
* **process-utils:** gate cache reuse on a generation witness ([b255dc0](https://github.com/antropos17/Aegis/commit/b255dc0f0821f3d4dc0b23161a4698cd9c03ad47))
* **renderer:** gate empty agent states on populationState FAILED ([35177cd](https://github.com/antropos17/Aegis/commit/35177cdcf3095c72217b2e4b0b47dc548a8511f4))
* **renderer:** gate empty agent states on populationState FAILED ([933abd9](https://github.com/antropos17/Aegis/commit/933abd983fa1eb32fe49b06f3d238d5c177cbff0))
* **renderer:** name the degraded and failed sensors in the footer ([e07362e](https://github.com/antropos17/Aegis/commit/e07362e62b41034d3d686f04d9a57e2ef7adb048))
* **renderer:** name the degraded and failed sensors in the footer ([2c52200](https://github.com/antropos17/Aegis/commit/2c522009b9a911a945573ac29e9fe237eb9e2467))
* **renderer:** show per-instance CPU and memory on the agent card ([962b500](https://github.com/antropos17/Aegis/commit/962b50090ac8c0d0e8af897015af2aa444dc6a5a))
* **renderer:** show per-instance CPU and memory on the agent card ([f97e859](https://github.com/antropos17/Aegis/commit/f97e859fbff01058430941c85e051c8e0d65500a))
* **sidecar:** NtQuerySystemInformation snapshot sidecar and its build ([7af3d04](https://github.com/antropos17/Aegis/commit/7af3d04a92fd627907580e1a4fe89485dd377c6f))
* **sidecar:** NtQuerySystemInformation snapshot sidecar and its build (Block 1, PR-B) ([26770b5](https://github.com/antropos17/Aegis/commit/26770b5af56c5602de7b1199b01d25742c74b021))


### Bug Fixes

* **audit-logger:** clamp getEntriesBefore limit and validate beforeTs ([8086dff](https://github.com/antropos17/Aegis/commit/8086dff1fe021fee3b575ba638e90d99fed29bf5))
* **bench:** drop the kind-order refusal — it guarded a constraint this path lacks ([c1232a7](https://github.com/antropos17/Aegis/commit/c1232a77a0d6f8049c689a04f97829a17d9caf3c))
* **bench:** fail legibly when a run directory already exists ([82bfeda](https://github.com/antropos17/Aegis/commit/82bfeda5aa1924296b8f3c54c9f259cee7f85417))
* **bench:** name the reason a Sysmon version is absent on a non-Windows host ([01159fb](https://github.com/antropos17/Aegis/commit/01159fb31073f757fcd1e3124da23af45b59ada3))
* **bench:** never leave the sensor running when an arm-A run dies ([b2de92b](https://github.com/antropos17/Aegis/commit/b2de92bc8edf2c1af604e82204af7590ffafbf4e))
* **bench:** prove the live write path's byte parity and correct two overclaims ([3f23a41](https://github.com/antropos17/Aegis/commit/3f23a41d1b89ae53a59778e7af364489d7e3391d))
* **bench:** prove the live write path's byte parity and correct two overclaims ([0153aee](https://github.com/antropos17/Aegis/commit/0153aee46beed6974e1629c811b6e0ee2f8679ab))
* **bench:** the hold suite raced its own cleanup, and went red for the wrong reason ([afc5792](https://github.com/antropos17/Aegis/commit/afc5792e803924b1f11135e558fefedb3a79c4d1))
* bound the audit read path and cut secrets-rule path false positives ([ce033d6](https://github.com/antropos17/Aegis/commit/ce033d677417ecebeb59b307707b3e889d5b328b))
* **counts:** make largest-file counters derived-only so prose cannot drift ([c775142](https://github.com/antropos17/Aegis/commit/c775142899d2b98b38b8291802b665a6c0b637c7))
* **counts:** make largest-file counters derived-only so prose cannot drift ([080905b](https://github.com/antropos17/Aegis/commit/080905b284b19e4be6571d08f7504e25a7754131))
* **main:** assert lossCount at the sensor-health record boundary ([932eb15](https://github.com/antropos17/Aegis/commit/932eb157e02894b5f56b77a9145e6aaa48637899))
* **main:** assert lossCount at the sensor-health record boundary ([3f980d8](https://github.com/antropos17/Aegis/commit/3f980d89d5e373300009b544532624049185364f))
* **main:** own process/network leaf health at the provider boundary ([e901919](https://github.com/antropos17/Aegis/commit/e9019195f30376e981a2f4e75c99733ade912697))
* **main:** own process/network leaf health at the provider boundary ([28f77b1](https://github.com/antropos17/Aegis/commit/28f77b1380a5c0b0f004b5e40cc5c5d907a84244))
* **platform:** re-export getSnapshotHealth so the leaf is read through the façade ([b18552d](https://github.com/antropos17/Aegis/commit/b18552d5124b259a6257df400324cb164a429155))
* **platform:** re-export getSnapshotHealth so the leaf is read through the façade ([ca1ffd9](https://github.com/antropos17/Aegis/commit/ca1ffd906d2c23a3a69e30af5c9f521629d5078b))
* **process-utils:** never stamp a birth time a cache answered ([47323c9](https://github.com/antropos17/Aegis/commit/47323c9e56e2e0ef7f28db22c9bfccd585849182))
* **process-utils:** never stamp a birth time a cache answered ([258d053](https://github.com/antropos17/Aegis/commit/258d05357d0646276232387e6c6e7b7035404953))
* **process-utils:** prove the process generation from a fresh OS birth time ([3284868](https://github.com/antropos17/Aegis/commit/32848682161238635a963a114c559c8c9a8683f3))
* **process-utils:** prove the process generation from a fresh OS birth time ([46b7289](https://github.com/antropos17/Aegis/commit/46b72897df3212d18f8adde8b35ff17eb20c8de3))
* **process-utils:** read the cwd generation off the agent record ([c69d95a](https://github.com/antropos17/Aegis/commit/c69d95ac7df1e9cc588788cb2fe5262f37efe3f2))
* **renderer:** colour every risk indicator from one band classifier ([8ca51dd](https://github.com/antropos17/Aegis/commit/8ca51dd03bd0faeaf4015dac19b608f6761c4939))
* **renderer:** colour every risk indicator from one band classifier ([d1b5683](https://github.com/antropos17/Aegis/commit/d1b568312d1a645c405bd938e67669937d625683))
* **rules:** let a digit bound the secrets keywords, and name the password stores ([c52bfce](https://github.com/antropos17/Aegis/commit/c52bfce7a86ae7d6b7b90cff644c1c819153cfba))
* **rules:** let a digit bound the secrets keywords, and name the password stores ([7da8897](https://github.com/antropos17/Aegis/commit/7da8897f3a66861078ea77ba1dc8c45e1fa0d09d))
* **rules:** word-bound secrets patterns SC003/SC005/SC006 ([a37fb28](https://github.com/antropos17/Aegis/commit/a37fb280f03b98d1b6b5e73a3d2c3d61435c3718))
* **session-tracker:** freeze sessions on identity degradation instead of splitting them ([b62729f](https://github.com/antropos17/Aegis/commit/b62729fe2853ab9e95a418cb39597cc6b0c8888b))
* **session-tracker:** freeze sessions on identity degradation instead of splitting them ([9262543](https://github.com/antropos17/Aegis/commit/92625430aa419f1e6cc13a7fb66476139d9f4a2c))
* **tooling:** scope lint-staged to the file set format:check gates ([abbbe2b](https://github.com/antropos17/Aegis/commit/abbbe2b0b528736918820982df4faf4ea02a5866))
* **tooling:** scope lint-staged to the file set format:check gates ([9115cb2](https://github.com/antropos17/Aegis/commit/9115cb225ca29ad7940a9852ba209fb7d3299e55))


### Performance

* **bench:** measure the snapshot against the CIM observation it replaces ([7a78a03](https://github.com/antropos17/Aegis/commit/7a78a038e9b08c9ee66d2d600eb3f52d078331ab))


### Code Refactoring

* **main:** extract the watch-root registry into its own module ([59e08c6](https://github.com/antropos17/Aegis/commit/59e08c65f10b6e78ac99632aa4419ce51f41413a))
* **main:** extract the watch-root registry into its own module ([41f11e7](https://github.com/antropos17/Aegis/commit/41f11e7ebf5c3046d4be61ab909daad3dda95c29))
* **renderer:** drop the unread unattributedAgentResource store ([3fde4ac](https://github.com/antropos17/Aegis/commit/3fde4ac13dec1a5eb97c6fba0b4951c1ba37b2c0))
* **renderer:** drop the unread unattributedAgentResource store ([5b11ff2](https://github.com/antropos17/Aegis/commit/5b11ff24d8412a65a9d545d4e85f222b60140c3c))
* **renderer:** rename resourceUsage store to monitorResourceUsage ([0a14307](https://github.com/antropos17/Aegis/commit/0a14307105fda6fe8c62b20e2b60371ee3c79dc5))
* **renderer:** rename resourceUsage store to monitorResourceUsage ([f2aa0b0](https://github.com/antropos17/Aegis/commit/f2aa0b0cb06ca50937143d9a5b2ceecbca1b975f))


### Documentation

* **ai-mistakes:** correct entry 23 to Node 22 and drop the npm pin ([1a5a821](https://github.com/antropos17/Aegis/commit/1a5a82141f623052f12e27379f5dfa868b0bf62f))
* align counted declarations with derived values, counts:check blocking ([4c09f26](https://github.com/antropos17/Aegis/commit/4c09f26a6eb42a709630602af87c03587196917b))
* align counted declarations with derived values, counts:check blocking ([785a688](https://github.com/antropos17/Aegis/commit/785a6885f8057e444eebead2d0a9fcdd0224d3c1))
* **assets:** rebuild social preview and screenshots from current sources ([f7083dd](https://github.com/antropos17/Aegis/commit/f7083dd8aabc985555d95c99f2563fa27c275a2d))
* **assets:** rebuild social preview and screenshots from current sources ([9118708](https://github.com/antropos17/Aegis/commit/9118708c35ee0a5d2fa4ec82d7b1231b41799f3b))
* **bench:** the virtual clock, and correcting a list that this branch falsifies ([2e75419](https://github.com/antropos17/Aegis/commit/2e754194c812eeff27f2bfa652f12b71ba798ffa))
* **canon:** absorb the Kernel-File ETW recon into RESEARCH-BASELINE section 6 ([43d1c26](https://github.com/antropos17/Aegis/commit/43d1c26848914fb14a2fac1719d3c9dd33e049dd))
* **canon:** absorb the Kernel-File ETW recon into RESEARCH-BASELINE section 6 ([c308aec](https://github.com/antropos17/Aegis/commit/c308aec82b422d52825205888cad3d7162c5889d))
* **canon:** close the three Kernel-File recon leftovers ([99924ae](https://github.com/antropos17/Aegis/commit/99924ae991936362dd83691fd1c3925e4e182d23))
* **canon:** close the three Kernel-File recon leftovers ([c8774ac](https://github.com/antropos17/Aegis/commit/c8774ac33c1850385266b22d335b22a9e68b293b))
* **canon:** scope the FILEIO keyword line and restore the header-PID prohibition ([642395d](https://github.com/antropos17/Aegis/commit/642395da93dd051f102ce8bbf31e60406e196b93))
* **canon:** scope two section 6 claims back to their recon labels ([2cc2e15](https://github.com/antropos17/Aegis/commit/2cc2e15d58c9e0de06916f0e363a4230b1c95f27))
* **canon:** scope two section 6 claims back to their recon labels ([3fc0a9a](https://github.com/antropos17/Aegis/commit/3fc0a9a9dc4782d9955c881d9b1499da05bac453))
* correct the src/main module count and log why counters drift ([f9583f6](https://github.com/antropos17/Aegis/commit/f9583f68724a83752d68fa23c1ec8900948ff018))
* correct the src/main module count and log why counters drift ([47ccc04](https://github.com/antropos17/Aegis/commit/47ccc047ea92abd8623b97ecc15f2a69de42b8a5))
* **counts:** state what the largest-file scanner does not cover ([6eb79dd](https://github.com/antropos17/Aegis/commit/6eb79dda777dd2043419ad797c4487114d2a91c9))
* derive the verification list from ci.yml and branch protection ([7062b69](https://github.com/antropos17/Aegis/commit/7062b6908a4127b49cad023c8b54a9c5581c76e6))
* derive three CLAUDE.md figures, land two re-verified recon documents ([7a27b5d](https://github.com/antropos17/Aegis/commit/7a27b5d5b3db4364bb1018bb1808605e17317b57))
* derive three CLAUDE.md figures, land two re-verified recon documents ([9f443e7](https://github.com/antropos17/Aegis/commit/9f443e74f4186d747f37c809a6847fca2da0fbd4))
* DEVELOPMENT.md as-of header + agent-resource-usage channel row; ([c4a99f4](https://github.com/antropos17/Aegis/commit/c4a99f43afcab88b5f8aa20d478b2d8bcd714bf2))
* drop stale test-count pill, fix .Codex/ paths in Codex skills port ([127e85d](https://github.com/antropos17/Aegis/commit/127e85d1fc13ac4aca4a3376f926e1bda3c30583))
* drop stale test-count pill, fix .Codex/ paths in Codex skills port ([9450b32](https://github.com/antropos17/Aegis/commit/9450b323cf448d13cde41c3ec04baa3dbbbb2566))
* **event-schema-status:** date the Gate 3 coverage figure against the current tree ([09b004c](https://github.com/antropos17/Aegis/commit/09b004c8893407c1a47f9c321db4c2e3776a2b1c))
* **event-schema-status:** date the Gate 3 coverage figure against the current tree ([a47aad9](https://github.com/antropos17/Aegis/commit/a47aad9a50a96735a7d3e4b8ceb88ba2be64fc7d))
* **identity:** correct the identity-freshness claims [#206](https://github.com/antropos17/Aegis/issues/206) falsified ([24912ed](https://github.com/antropos17/Aegis/commit/24912ed85f2a537db3a0d9c6a232d244f85fcbc9))
* **identity:** correct the identity-freshness claims [#206](https://github.com/antropos17/Aegis/issues/206) falsified ([4ac784c](https://github.com/antropos17/Aegis/commit/4ac784c2c8e4401caa47580685bf15db41368ed3))
* **identity:** name the snapshot sidecar as the win32 birth-time source ([71b5f57](https://github.com/antropos17/Aegis/commit/71b5f57dee050fba3af487133fc2ec7325de9c5f))
* **identity:** name the snapshot sidecar as the win32 birth-time source ([60f5960](https://github.com/antropos17/Aegis/commit/60f59602bf311032c74499ba64a344be9dd8c0a9))
* **identity:** reprice the per-tick freshness cost on the snapshot sidecar ([eeb0b58](https://github.com/antropos17/Aegis/commit/eeb0b583d8d5b0a524a01260113295ece4d0d1f5))
* **memory-bank:** commit the Generation v2 baseline and log Block 1 ([e857b63](https://github.com/antropos17/Aegis/commit/e857b632a3d6cc6bd2840e5d810dd99a5f73e782))
* **memory-bank:** mark the scan-loop flake entry resolved ([7f1917c](https://github.com/antropos17/Aegis/commit/7f1917cc14bac7bebf9514c6ab1d3208b539ad88))
* **memory-bank:** record birth-time freshness block ([32ed386](https://github.com/antropos17/Aegis/commit/32ed38661358a50d1a7be4a00061c04a837dbbaa))
* **memory-bank:** record birth-time freshness block ([d90fc30](https://github.com/antropos17/Aegis/commit/d90fc30c01d74554128945f6bb6b3064c033096c))
* **memory-bank:** record the generation-witness seq status and the verify-gate approach ([da18540](https://github.com/antropos17/Aegis/commit/da18540e721cbd60fafe4bdfa62c5bf60769c4d3))
* **memory-bank:** record the scan-loop recycled-pid flake verdict ([2ba4998](https://github.com/antropos17/Aegis/commit/2ba4998f4bf69f8a9f00d7d336d7240d7a2fe1fd))
* **memory-bank:** record the scan-loop recycled-pid flake verdict ([51cccbe](https://github.com/antropos17/Aegis/commit/51cccbe2fbc5a88878e017e007cc9d4cda1b9469))
* presentation polish ([f643bbc](https://github.com/antropos17/Aegis/commit/f643bbc2b4b538532618a2e745f52080e20edaf1))
* **recon:** freeze Microsoft-Windows-Kernel-File ETW static recon ([8334300](https://github.com/antropos17/Aegis/commit/8334300872c4068b98510dfa03ba9766f8cfafde))
* **recon:** freeze Microsoft-Windows-Kernel-File ETW static recon ([cde94d8](https://github.com/antropos17/Aegis/commit/cde94d869eeaf0e8e22802ad366f2fd37b3eb097))
* refresh the vitest counter for the recycled-pid test ([d5ad03a](https://github.com/antropos17/Aegis/commit/d5ad03a227e89bbb96408e24844be5a5cdfcdc32))
* replace the stale test figures with measured ones ([4f22d4e](https://github.com/antropos17/Aegis/commit/4f22d4e1c74e227e0c1355ec1de151d36201d857))
* rewrite README around measured claims; date four stale doc headers ([78d3d10](https://github.com/antropos17/Aegis/commit/78d3d109a102c797c3051ae0569d4c027b5d5862))
* rewrite README around measured claims; date four stale doc headers ([c4a99f4](https://github.com/antropos17/Aegis/commit/c4a99f43afcab88b5f8aa20d478b2d8bcd714bf2))
* state the gate set honestly and unstale audit-check step 7 ([92cd3a8](https://github.com/antropos17/Aegis/commit/92cd3a832e84b0f3a33f75513f8bedd3c267da83))
* state the gate set honestly and unstale audit-check step 7 ([9941c34](https://github.com/antropos17/Aegis/commit/9941c34f1ebb0ac6510bf69a7569d1e684a57fa5))

## [0.11.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.10.0-alpha...aegis-v0.11.0-alpha) (2026-08-11)


### Features

* add kilo/opencode/grok agents + doc-count sync ([e0bd752](https://github.com/antropos17/Aegis/commit/e0bd752fcc661e6e829b87c1a40531450a1afa52))
* add opencode/grok/kilo to agent catalog ([69bb19d](https://github.com/antropos17/Aegis/commit/69bb19d191be3ca35492e03e1bf697d0245b67d8))
* agent card PID list ([#56](https://github.com/antropos17/Aegis/issues/56)) ([7f1e7b3](https://github.com/antropos17/Aegis/commit/7f1e7b35a99a1c48b78a9e6a3590d2e4cf36818f))
* **agents:** add 4 read-only pre-v1.0 audit subagents ([c836893](https://github.com/antropos17/Aegis/commit/c83689315a3287f5855989a573d7cbd3bf99cd14))
* **agents:** track existing operational agents (auditor/researcher/shipper/ui-designer) ([31b8a1e](https://github.com/antropos17/Aegis/commit/31b8a1ededda252385436bed33b84727bf0ebae1))
* **audit:** bound the write buffer and make the loss it causes visible ([f750481](https://github.com/antropos17/Aegis/commit/f750481338df82c37cbec4849fa9598d76827111))
* **audit:** bound the write buffer and make the loss it causes visible ([17d6ee5](https://github.com/antropos17/Aegis/commit/17d6ee5b484027700a6a03bbe7676017bd61fa1a))
* **audit:** record instanceId on file and network audit entries ([3d28557](https://github.com/antropos17/Aegis/commit/3d285572ad9dba7b4b617ce01062f972ca07c1ef))
* **blocklist:** alert-only agent quarantine/watchlist (module only) ([74f3cde](https://github.com/antropos17/Aegis/commit/74f3cde0cd4d661422b9b62b9b2888ad49bb8a80))
* **blocklist:** alert-only agent quarantine/watchlist module ([1bac0ee](https://github.com/antropos17/Aegis/commit/1bac0eefbf9675f53bb6d37cbee1370b46d3aba8))
* confirm dialog + own-PID self-guard for process stop (C-10 A) ([6291b8a](https://github.com/antropos17/Aegis/commit/6291b8a2bb9ab8d4c7e29f3a95bfd3f71f0a9ae1))
* confirm dialog + own-PID self-guard for process stop (C-10 A) ([b1c3fbc](https://github.com/antropos17/Aegis/commit/b1c3fbc84572b30aa1a24dca0863ebc3aadc58ed))
* **detect:** surface WSL-inner and IDE-extension agents ([4697ced](https://github.com/antropos17/Aegis/commit/4697ced3667659e873c191e12a662287b4e9744b))
* **detect:** WSL + IDE-extension process-invisible detection ([05bc4a7](https://github.com/antropos17/Aegis/commit/05bc4a773495e50cbae6a057358135965ef4b861))
* **events:** surface Event Schema v1 attribution on the Timeline tooltip ([fe601cb](https://github.com/antropos17/Aegis/commit/fe601cbf486e99722112efff163873bd9fea3c06))
* expand agent card shows full PID list ([#56](https://github.com/antropos17/Aegis/issues/56)) ([2c9e163](https://github.com/antropos17/Aegis/commit/2c9e163da658f9516202e2a7d2aa40306610d127))
* **file-watcher:** hot read-detect cycle on crown-jewel secret dirs ([77297b1](https://github.com/antropos17/Aegis/commit/77297b177ebb5a8f40febfafecd319cf6305cd04))
* **file-watcher:** hot read-detect cycle on crown-jewel secret dirs (10s RM poll) ([a1d77a7](https://github.com/antropos17/Aegis/commit/a1d77a77c0041719b0588549997e4f38d3200f54))
* **health:** define sensor health state model ([273dedc](https://github.com/antropos17/Aegis/commit/273dedc36ce540986ee3085f71637ed2102d4e9a))
* **health:** distinguish process scan failure from empty fleet ([7461209](https://github.com/antropos17/Aegis/commit/74612093f4bb316084150455793328ba5a554575))
* **health:** report degraded sensors instead of a silent all-clear ([dd0b3cb](https://github.com/antropos17/Aegis/commit/dd0b3cbf982a441cecb54bb34b585e278e60d202))
* **health:** track filesystem sensor reliability ([0c1afab](https://github.com/antropos17/Aegis/commit/0c1afab2375018d78b8601bad6ea1bf728371a35))
* **health:** track network observation reliability ([536c06c](https://github.com/antropos17/Aegis/commit/536c06c688ba4438e36b63690477bd8e9904d238))
* **integration:** wire resource-monitor, token-tracker, blocklist + mount RiskIndex ([2d5ba09](https://github.com/antropos17/Aegis/commit/2d5ba09c49637fd823aa5daa81692c719ac5cc23))
* **integration:** wire resource-monitor, token-tracker, blocklist + mount RiskIndex ([1c32a58](https://github.com/antropos17/Aegis/commit/1c32a58022ef7fb876f1d14143d166da1880498a))
* **main:** carry instanceId on FileEvent and NetworkConnection ([ff7d2a1](https://github.com/antropos17/Aegis/commit/ff7d2a15580deea419fd76637c43d1773133ede3))
* **main:** stamp instanceId on injected pid-0 agents ([869bcdf](https://github.com/antropos17/Aegis/commit/869bcdf896d097429f46910b3b142caa7c9c98e5))
* **network:** classify every endpoint with a verdict that can be checked ([926f7c6](https://github.com/antropos17/Aegis/commit/926f7c63866c6211ea43b5a67fc9c044b0085875))
* **network:** endpoint verdicts, Event Schema attribution, demo engine out of the prod bundle ([7ea5cc3](https://github.com/antropos17/Aegis/commit/7ea5cc3144a2f6233684dcc0dca393be95d987ad))
* **network:** show the verdict and the rule behind it in the Network panel ([66436ad](https://github.com/antropos17/Aegis/commit/66436ad035176ea96d3b20de4d7846147227c2dd))
* per-agent token + cost readout in agent card ([5379f18](https://github.com/antropos17/Aegis/commit/5379f1851d6509c0d9184c036e3a02649f47aeb9))
* per-agent token + cost readout in agent card ([25bbfa3](https://github.com/antropos17/Aegis/commit/25bbfa3288c78e180e2254c71552101b002e22aa))
* **process-utils:** surface OS process start-time (epoch-ms) for PID-reuse guard ([0892577](https://github.com/antropos17/Aegis/commit/0892577e2055a2c356a72b817abe624b27b4e7f4))
* **process-utils:** surface OS process start-time (epoch-ms) for PID-reuse guard ([58acccf](https://github.com/antropos17/Aegis/commit/58acccfeab3b5ff1b505100828e884d1872fc6a9))
* **process:** identify processes by pid+startTime, not pid alone ([5fb84e9](https://github.com/antropos17/Aegis/commit/5fb84e952c61c0da9bd1c15b33736856cbb56e7e))
* **process:** identify processes by pid+startTime, not pid alone ([4def43b](https://github.com/antropos17/Aegis/commit/4def43b6f61b9787ba6c9eb0d02371dcf1172de3))
* **protection:** config-dir monitoring for kilo/opencode/grok ([1c3c2d6](https://github.com/antropos17/Aegis/commit/1c3c2d625c25774f405e56641f9cf4749fa456dc))
* **protection:** config-dir monitoring for kilo/opencode/grok + self-access exemptions ([34acce3](https://github.com/antropos17/Aegis/commit/34acce3111316d6a29b7ce65a1d836197609ed49))
* **renderer:** add RiskIndex fleet-wide worst-case risk index component ([4471fea](https://github.com/antropos17/Aegis/commit/4471fea82c746d7a43fa52db45e241cc7dd102a5))
* **renderer:** honest agent-card actions - watchlist, view details, acknowledge ([fc1c05b](https://github.com/antropos17/Aegis/commit/fc1c05ba7ac5f188a3c6112c22534bb16f76ccd0))
* **renderer:** honest agent-card actions — watchlist, view details, acknowledge ([402d78e](https://github.com/antropos17/Aegis/commit/402d78ebb42df43ff644834574d70ef79e4b3aac))
* **renderer:** RiskIndex fleet-wide worst-case risk index component ([9006865](https://github.com/antropos17/Aegis/commit/90068657d3a6ed6c7e2926e7087277228eddace9))
* **renderer:** stamp demo payloads with a provenance marker ([74886f1](https://github.com/antropos17/Aegis/commit/74886f1f22c470bac77ca4fd4869143a19e3dfac))
* **resource-monitor:** per-PID CPU/RAM + optional NVIDIA GPU memory ([8c14def](https://github.com/antropos17/Aegis/commit/8c14def70b1004b81701d6a75b32ea5dff5ea160))
* **resource-monitor:** per-PID CPU/RAM + optional NVIDIA GPU memory ([2e418d0](https://github.com/antropos17/Aegis/commit/2e418d018a2befe87b84f13a545b80e736cfac91))
* **risk:** weigh a flagged endpoint above an unidentified one ([c299a85](https://github.com/antropos17/Aegis/commit/c299a85d4c856995be0dbd485061aa3451b17065))
* **scan-loop:** add performance.now timing instrumentation under logger.debug scan ([508cbe4](https://github.com/antropos17/Aegis/commit/508cbe49347c61f3acde6a474b9a0efcf935054b))
* **scan-loop:** timing instrumentation under logger.debug scan ([41ddee3](https://github.com/antropos17/Aegis/commit/41ddee306230eee22a27c223ab8332f004605517))
* tamper-evident hash-chained audit log ([bec42df](https://github.com/antropos17/Aegis/commit/bec42dfc982780f3b8f9ef71babff287fc5357f1))
* tamper-evident hash-chained audit log ([b5112d7](https://github.com/antropos17/Aegis/commit/b5112d770b0ea87046dd9324c15945cb3e2b73b0))
* **token-feed:** extensible per-PID token-feed reader + Claude Code adapter ([286317e](https://github.com/antropos17/Aegis/commit/286317e61aaf9f900b0b7a1c1c27b81ad626ff29))
* **token-feed:** extensible per-PID token-feed reader + Claude Code adapter ([6940e5e](https://github.com/antropos17/Aegis/commit/6940e5eae1fba808d04293d03c503f1934921a68))
* **token-feed:** sum Claude Code subagent transcript usage ([5e507b2](https://github.com/antropos17/Aegis/commit/5e507b2b70f1431dc58e4db4453a5c37a314a948))
* **token-feed:** sum Claude Code subagent transcript usage ([2853d0a](https://github.com/antropos17/Aegis/commit/2853d0aedd95062e8da8f4ff8747df3067c9a8c9))
* **token:** key cost records by instanceId so a recycled pid starts clean ([cd7a7bc](https://github.com/antropos17/Aegis/commit/cd7a7bcf7559adbcb696e1816dcf45e7fd566559))
* **token:** key cost records by instanceId so a recycled pid starts clean ([9549f59](https://github.com/antropos17/Aegis/commit/9549f5985e9abbabd6d70b75e5d61caed5d461d1))
* **token:** per-agent token + cost tracker (module only) ([1830899](https://github.com/antropos17/Aegis/commit/1830899dc712736fc9f48a253416595129bf40e8))
* **token:** per-agent token + cost tracker (module only) ([f11d8b7](https://github.com/antropos17/Aegis/commit/f11d8b79d6f4118d14030253f33e95b36c3eda64))
* **ui:** compact muted per-PID list in agent card ([1cea61c](https://github.com/antropos17/Aegis/commit/1cea61c1751d47fda43ba6a6c5b6019591df767b))
* **ui:** compact muted per-PID list in agent card ([f20db6d](https://github.com/antropos17/Aegis/commit/f20db6db583c37c9292f4dbe4864146c37b4b676))
* **ui:** material icon buttons, larger + higher contrast, drop card glow ([7d38c46](https://github.com/antropos17/Aegis/commit/7d38c4674b0563e1e73dd2b8f0b6fe9971cc7ebe))
* **ui:** material icon PID buttons, more contrast, drop card glow ([5a34d4a](https://github.com/antropos17/Aegis/commit/5a34d4aaa5fd502d55158fee19694c13438b7efe))
* **win32:** honest read-detect via Restart Manager ([9639b9f](https://github.com/antropos17/Aegis/commit/9639b9f97165252b2beb185a4338af84f8762ae9))
* **win32:** honest read-detect via Restart Manager (rm-hold events) ([89403d5](https://github.com/antropos17/Aegis/commit/89403d59aaa21a7f5fe52bce0673f12c00bf39dc))
* wire token-feed reader into live scan loop + footer token readout ([067aae9](https://github.com/antropos17/Aegis/commit/067aae987a8bf1455f633a38b48aa97e1bb23e86))
* wire token-feed reader into live scan loop + footer token readout ([b0ac0ba](https://github.com/antropos17/Aegis/commit/b0ac0babc8ec35367a5fd7c554f4b6c92cc39532))


### Bug Fixes

* **a11y:** Esc closes modals, keyboard fixes ([ea484b6](https://github.com/antropos17/Aegis/commit/ea484b65743e3cd14e91101fce11beb36a863b12))
* **a11y:** Esc closes modals, keyboard fixes ([7adb97c](https://github.com/antropos17/Aegis/commit/7adb97c18e79681404613edead6b8970fe6b9ff1))
* **a11y:** keyboard-accessible kill/suspend + palette commands ([2259e48](https://github.com/antropos17/Aegis/commit/2259e4867b8d4b1b138aaa852730e18f3c6be616))
* **a11y:** keyboard-accessible kill/suspend + palette commands ([d4d5b89](https://github.com/antropos17/Aegis/commit/d4d5b89725a91c374e441e53b3c4685b52dbdca3))
* add current model pricing (opus-4-8, sonnet-4-6) to token-tracker ([01fc959](https://github.com/antropos17/Aegis/commit/01fc9591b4ba75643d7485195a6c70106de5549e))
* add current model pricing (opus-4-8, sonnet-4-6) to token-tracker ([b65dacf](https://github.com/antropos17/Aegis/commit/b65dacfcfb83a3efe617297a451ca1a0ea35ad7b))
* add reentrancy guard to doProcessScan to prevent overlapping scans (C-02) ([2eff148](https://github.com/antropos17/Aegis/commit/2eff14869db10277e6a35da5d386a72131ffb33e))
* add reentrancy guard to doProcessScan to prevent overlapping scans (C-02) ([6a0e02e](https://github.com/antropos17/Aegis/commit/6a0e02e5c8fc035ab71ea79e342c0f8f5d8c189b))
* **agents:** allow auditor to run build/test, deny mutations ([400eac4](https://github.com/antropos17/Aegis/commit/400eac4cb55941d0d750ee375a3d6485c1c48e2e))
* **agents:** stop allowlisting shared cloud infrastructure per agent ([a6f42e0](https://github.com/antropos17/Aegis/commit/a6f42e0721acc66fdca6433c30458443d64e2fbb))
* attribute file events to owning agent (C-01) ([d7c3d83](https://github.com/antropos17/Aegis/commit/d7c3d830979ed1cc002227361d443f48534fb48b))
* attribute file events to owning agent (C-01) ([dc70e51](https://github.com/antropos17/Aegis/commit/dc70e51fa2c2cf42195b4b686e5fde72a2bf7835))
* **attribution:** never blame a substitute agent for an unowned file event ([609f653](https://github.com/antropos17/Aegis/commit/609f6538a5592c581f149afdca228251ba7f958d))
* **attribution:** stop a blank agent name leaking into exports and the LLM prompt ([f2f5570](https://github.com/antropos17/Aegis/commit/f2f55700481c80936bd7c62d1a74befa63adb52e))
* **attribution:** surface unattributed events to every consumer ([a4d4ec0](https://github.com/antropos17/Aegis/commit/a4d4ec07830a4a931dea52cbd5ecca115f4d001f))
* **attribution:** three-state attribution — never blame a substitute agent (C-01) ([be53e44](https://github.com/antropos17/Aegis/commit/be53e44e2a1988ec85025386754609f285a8cdd8))
* **build:** keep the demo engine out of the production bundle ([ae609ce](https://github.com/antropos17/Aegis/commit/ae609ced5a7fadcc3548407bdd9d9fde8f789a2f))
* dedup process-names so each name maps to one agent (C-04) ([28bbe2b](https://github.com/antropos17/Aegis/commit/28bbe2b023f7fc16cc4122827f7c419cc89a528c))
* dedup process-names so each name maps to one agent (C-04) ([4c1b8b6](https://github.com/antropos17/Aegis/commit/4c1b8b6387a7d9f0f8b84ef80e1d8b965f58a7be))
* **deps:** regenerate lockfile with npm 10 so npm ci can install ([065cbcf](https://github.com/antropos17/Aegis/commit/065cbcf1c03f3c98b13957085ae9ec4d9fa4a6a8))
* **deps:** regenerate the lockfile with npm 10 so npm ci resolves ([a6dccc7](https://github.com/antropos17/Aegis/commit/a6dccc7f526113911c697db5f717476fba383d57))
* **deps:** upgrade js-yaml to 5.2.3 ([826d094](https://github.com/antropos17/Aegis/commit/826d094bfddff5f652077041d274e16410bc873f))
* **deps:** upgrade js-yaml to 5.2.3 ([a91f2e1](https://github.com/antropos17/Aegis/commit/a91f2e174811b77e0b86703ff21a7def2488d2a7))
* **detection:** track agent sessions across polling gaps ([dce2947](https://github.com/antropos17/Aegis/commit/dce2947c670360143356fa6dd5147ce26190f792))
* **events:** preserve and isolate file evidence by instance ([2015467](https://github.com/antropos17/Aegis/commit/2015467486f78171cd24cc9a8255bfd67d831edb))
* honest preset labels + resume own-PID guard test ([09f242f](https://github.com/antropos17/Aegis/commit/09f242f401df289b0399c1f6ac230beeb48b70f1))
* honest preset labels + resume own-PID guard test ([7d179aa](https://github.com/antropos17/Aegis/commit/7d179aa1273c62aa842d6af7849934d93c0c1142))
* **hooks:** branch-guard skips out-of-repo and gitignored paths ([05c53d3](https://github.com/antropos17/Aegis/commit/05c53d3372ffaebdb683f31ff5a13f1337336656))
* **hooks:** branch-guard skips out-of-repo and gitignored paths ([4d45cb4](https://github.com/antropos17/Aegis/commit/4d45cb41a31c477b696000c38046efa648b5e97c))
* **identity:** stamp instanceId before model attachment ([c36967d](https://github.com/antropos17/Aegis/commit/c36967dd2813c6b318b27336500947acc4e4e8a9))
* **main:** key the cwd cache on pid and process name ([064245e](https://github.com/antropos17/Aegis/commit/064245e43ae211368ade17d1a4e691d967c7a1ac))
* **main:** start file watchers when the renderer has already loaded ([0ac6d51](https://github.com/antropos17/Aegis/commit/0ac6d51ebbb64f8811178db6a4eacb4cc11031da))
* polling-gap — eager enter, lazy exit ([abea37d](https://github.com/antropos17/Aegis/commit/abea37d8c0f0383b0dae54f8cc205685a4201b4f))
* re-queue audit events on flush failure so write errors don't lose logs (C-03) ([771b911](https://github.com/antropos17/Aegis/commit/771b9112aac8bf328f6cb8f778f5b7fb83e235c2))
* re-queue audit events on flush failure so write errors don't lose logs (C-03) ([b502ee6](https://github.com/antropos17/Aegis/commit/b502ee64e3f36c4d2f71cc812b5cf55b952fbeb4))
* **renderer:** align risk labels and scales with their semantics ([757c92d](https://github.com/antropos17/Aegis/commit/757c92dce828dd02215cefd0bcf7616b5e07c2ec))
* **renderer:** correct SummaryCards agent and risk metrics ([a6a5c11](https://github.com/antropos17/Aegis/commit/a6a5c112784de63762ec84a2675cf2e60b191c82))
* **renderer:** correct SummaryCards monitoring duration semantics ([f29f0f9](https://github.com/antropos17/Aegis/commit/f29f0f9b2c031acecd6eae15b60757f51e4940d7))
* **renderer:** drop explicit .ts extension from fleet-risk import ([0b61150](https://github.com/antropos17/Aegis/commit/0b61150d408bc887d6dbf0cc735c65b1bf1ef564))
* **renderer:** make Events per minute time-reactive ([c825603](https://github.com/antropos17/Aegis/commit/c825603693f405618a3544d2654d1d9287aaa557))
* **renderer:** make sensitive summary metric semantically accurate ([ddba7bf](https://github.com/antropos17/Aegis/commit/ddba7bf1eedae0069d3d6e995f017370e5e3caa9))
* **renderer:** make the summary and risk metrics mean what they say ([ddecf91](https://github.com/antropos17/Aegis/commit/ddecf91a79bcfb9adc3a3843d7ad34bbc750ca1a))
* **rules:** anchor SC003/SC004/SC007 to basename (C-05) ([bbf49fa](https://github.com/antropos17/Aegis/commit/bbf49fa1d1eceb6b7399d603c537f7fa6cffc380))
* **rules:** anchor SC003/SC004/SC007 to basename (C-05) ([fb73b28](https://github.com/antropos17/Aegis/commit/fb73b286a80222b9e9d6544d3e1a42388ab1f706))
* seed anomaly-toast tracker on first non-empty scores to prevent toast storm (C-12) ([603b82d](https://github.com/antropos17/Aegis/commit/603b82d1b921a1789de308ff02dd72ff23c771c7))
* seed anomaly-toast tracker on first render to prevent toast storm (C-12) ([9e30bb5](https://github.com/antropos17/Aegis/commit/9e30bb5a1dd9a81352767399237fcd65c2e1a781))
* **skills:** safe push target + correct tracked-internals check ([89face1](https://github.com/antropos17/Aegis/commit/89face1094c91c7bdbbae997ba2bb137f761ce39))
* **tsconfig:** split shared base out of root so the renderer is actually type-checked ([8ed4233](https://github.com/antropos17/Aegis/commit/8ed42338e087b717ed30986cea58121f467fefba))
* **tsconfig:** split shared base out of root so the renderer is actually type-checked ([b3442e3](https://github.com/antropos17/Aegis/commit/b3442e39392c65ac075295a02f7f8efbf94f7b9b))
* **ui:** show unique agent count in Total Agents card ([d2b9b73](https://github.com/antropos17/Aegis/commit/d2b9b73b3513922c8b4082db23492929e52e34b5))
* **ui:** show unique agent count instead of process count in Total Agents card ([c686fe4](https://github.com/antropos17/Aegis/commit/c686fe4d5742733ec1fdf9296f731140cbf508df))
* **ux:** drop redundant firstScanDone in demo mode ([a41d0c4](https://github.com/antropos17/Aegis/commit/a41d0c44c1f746d9f18eaf19d362149e0a690725))
* **ux:** empty state when no agents detected ([8ba4989](https://github.com/antropos17/Aegis/commit/8ba4989d13b3ee9ab5ce79859b5bd5575ed57344))
* **ux:** empty state when no agents detected ([b52da3d](https://github.com/antropos17/Aegis/commit/b52da3d29b5e2a3e4a8d93bc6b935f1fb84f615c))
* **ux:** remove dead palette commands, wire working export ([5e6fb41](https://github.com/antropos17/Aegis/commit/5e6fb41d27fa610d08b7519f9ef1dfd0ebec4eea))
* **ux:** remove dead palette commands, wire working export ([cb60777](https://github.com/antropos17/Aegis/commit/cb60777ca4ce28652c355f6b2856420e8754f679))
* **watcher:** key knownHandles by instanceId so a recycled pid starts clean ([ed5946a](https://github.com/antropos17/Aegis/commit/ed5946a07ab39813dd34f52f9ff3606af978d2d3))
* **watcher:** key knownHandles by instanceId so a recycled pid starts clean ([64640aa](https://github.com/antropos17/Aegis/commit/64640aa334948a2d541c84042bc57b64f6da0314))
* **win32:** honest read-detection — probe handle.exe, drop .Modules false-positive ([7ac875f](https://github.com/antropos17/Aegis/commit/7ac875f65200ce022974cb0539ea38a123a01441))
* **win32:** honest read-detection — probe handle.exe, drop .Modules false-positive ([6773f72](https://github.com/antropos17/Aegis/commit/6773f728ef9bf751117aa3c678ead89edb2fe25a))


### Performance

* **file-watcher:** bounded-concurrency file handle scan ([ca0ce88](https://github.com/antropos17/Aegis/commit/ca0ce88981a68285effab117cada81c3c263527d))
* **file-watcher:** bounded-concurrency file handle scan (6.2s-&gt;~1.5s) ([4698e32](https://github.com/antropos17/Aegis/commit/4698e3272eb70a7435bd7634df16406b458cb69c))
* instrument win32 spawn timing (measure-only) ([4a3e8b8](https://github.com/antropos17/Aegis/commit/4a3e8b8a3c0eefe17976af21e4dbeb535c97a975))
* instrument win32 spawn timing (measure-only) ([d3590e3](https://github.com/antropos17/Aegis/commit/d3590e38b58804162c265d0fd5fcfac13241c91a))
* **radar:** cache agent positions, rebuild only on agent change ([1a9ca4d](https://github.com/antropos17/Aegis/commit/1a9ca4da9afc2b1d26f2310455cd6d29495e1453))
* **radar:** cache agent positions, rebuild only on agent change ([0c4b357](https://github.com/antropos17/Aegis/commit/0c4b35701435d19c6276d38de0d7a939732dca65))
* virtualize NetworkPanel (content-visibility), stable list keys, cap GroupedFeed ([fe9be1e](https://github.com/antropos17/Aegis/commit/fe9be1e6e662f548e738d8d5045403b9bf151ab9))
* virtualize NetworkPanel (content-visibility), stable list keys, cap GroupedFeed ([976e379](https://github.com/antropos17/Aegis/commit/976e379afdafef2764d41840440bd4805669b83b))


### Code Refactoring

* complete the identity migration - instance-keyed correlation end to end ([e71b3e8](https://github.com/antropos17/Aegis/commit/e71b3e855ba8286354543330cc9251d3e4158f6c))
* extract RM_CSHARP to rm-csharp.js ([97b789c](https://github.com/antropos17/Aegis/commit/97b789ce68aa7d22bf937186b67679be9151bb29))
* extract RM_CSHARP to rm-csharp.js ([164cb84](https://github.com/antropos17/Aegis/commit/164cb84eee3e5e29f53d41b632a783307f2719d3))
* extract settings-validation from ipc-handlers ([89ff5e2](https://github.com/antropos17/Aegis/commit/89ff5e2691a18b455fe176ea075662c77d4e7ab0))
* extract settings-validation from ipc-handlers ([a1bc79c](https://github.com/antropos17/Aegis/commit/a1bc79c0ccfbafe5887af2e27a902f24658bba3f))
* hoist sensitive-dir list to constants (single source of truth) ([ad4c4c8](https://github.com/antropos17/Aegis/commit/ad4c4c8a22300f8dacc1ad0daba0e89e49e49ed9))
* hoist sensitive-dir list to constants (single source of truth) ([9fdcd6f](https://github.com/antropos17/Aegis/commit/9fdcd6fb664f2190de96fb1b78cb5fbf0fa2af74))
* hoist the duplicated instanceId reader and cache-name helper ([e207e24](https://github.com/antropos17/Aegis/commit/e207e2444cc7b957672a9badc3552ccc6716401a))
* **identity:** finish the instanceId migration in main ([ca0636e](https://github.com/antropos17/Aegis/commit/ca0636ed52f4c044ce1ac8b6f94cf8781ce87621))
* **identity:** make durable instanceKey definition explicit ([5867971](https://github.com/antropos17/Aegis/commit/5867971dadb5520b5dd00d7a4ab0eb10dda41d3b))
* **identity:** remove residual runtime id fallbacks ([1de5d4e](https://github.com/antropos17/Aegis/commit/1de5d4e2a76331b5479d46d5a055166b72656a41))
* **main:** key the live anomaly bucket on instanceId ([975ed1a](https://github.com/antropos17/Aegis/commit/975ed1a71b8222812c666d8b5696416b8c8323ab))
* remove dead code (C-19, C-20) ([d78759e](https://github.com/antropos17/Aegis/commit/d78759ed477fd73b70f4efcbdc3ea4bc42d02829))
* remove dead code (C-19, C-20) ([c891e60](https://github.com/antropos17/Aegis/commit/c891e604f9f9c721db76db913aeb6c314a5e9b56))
* **renderer:** correlate risk on the canonical instanceId ([222502f](https://github.com/antropos17/Aegis/commit/222502fe1d62f16b485553483513a576ceed1743))
* **renderer:** key acknowledgement by instanceId, keep watchlist name ([50f7a5a](https://github.com/antropos17/Aegis/commit/50f7a5a3ff968f46d3b53c5c44f796b58c444087))
* **renderer:** key renderer state on instanceId (steps 8-11) ([f32ab4b](https://github.com/antropos17/Aegis/commit/f32ab4b074e7289c4aa579ffe86eb33cabcbf4d5))
* **renderer:** key risk anomaly scores on instanceId ([8da38f4](https://github.com/antropos17/Aegis/commit/8da38f42440a0712a278862164d42a9b7dda0e53))
* **renderer:** key timeline trajectory and dedup on instanceId ([546e553](https://github.com/antropos17/Aegis/commit/546e553dd20c28816a8fbdcd2ab0b257d106f4cf))
* **renderer:** select and focus agents by instanceId ([c83b768](https://github.com/antropos17/Aegis/commit/c83b768ecb3150225ed5b29a0d1f9358ded79abf))


### Documentation

* add master development plan ([#142](https://github.com/antropos17/Aegis/issues/142)) ([9d19214](https://github.com/antropos17/Aegis/commit/9d192147616de0f810bf0eaf4ac7fae54d708fdd))
* **agents:** add Agent Fleet table + /review-v1; track commands/; pre-approve audit inspection cmds ([e156975](https://github.com/antropos17/Aegis/commit/e1569753c0250b17b7a62f9d69638dc7b750cdaa))
* correct subagent N-line dedup claim to defensive (live smoke: 1 line/id on subagents) ([2949f6b](https://github.com/antropos17/Aegis/commit/2949f6bdce577c1fb754d175426563a6b26e7a16))
* correct subagent N-line dedup claim to defensive (live smoke: 1 line/id on subagents) ([780fcfa](https://github.com/antropos17/Aegis/commit/780fcfa5fc2e4c49c8dc09eb9698b9b500f12571))
* correct the IPC tables, risk formula and platform claims against source ([56167ad](https://github.com/antropos17/Aegis/commit/56167ade406cb4d7be583187d98b1a2260d02f02))
* honest no-hooks positioning, monitor-first, fix TS overstatement ([281bf31](https://github.com/antropos17/Aegis/commit/281bf314c2ab230b036971bab482a04100f626ad))
* honest no-hooks positioning, monitor-first, fix TS overstatement ([b5e1b26](https://github.com/antropos17/Aegis/commit/b5e1b267edcfcc6b98e647858511a4b91c5c8a57))
* launch polish, badges, sync numbers ([2b2169c](https://github.com/antropos17/Aegis/commit/2b2169cb44cb3bc0587c73898facc07e7ccf6b43))
* **memory-bank:** redact usernames, fix module count, log side-edit lesson ([099518f](https://github.com/antropos17/Aegis/commit/099518f97510aabd10ad519ac4544875cc3645d8))
* re-derive every count from source and delete two claims that describe nothing ([b500ee6](https://github.com/antropos17/Aegis/commit/b500ee65d96713b70d2e1bbfa72e42b1a7ebd52b))
* re-derive every factual claim from source (51 drifts, incl. an IPC table that documented 11 nonexistent channels) ([456ce76](https://github.com/antropos17/Aegis/commit/456ce76fea4f2b81512af9c846a33797a6ae910e))
* re-orient Phase 2 Tier 0 - utilityProcess deferred to Phase 5 (Windows measured async) ([0fe64dc](https://github.com/antropos17/Aegis/commit/0fe64dc652e87ada9ba13eccd27520a786dba7b7))
* re-orient Phase 2 Tier 0 (measure-gate verdict) ([b7bb3b9](https://github.com/antropos17/Aegis/commit/b7bb3b9b6f83500e4c3190fc6c186ec5a6706810))
* record that the anomaly bucket moved to instanceId ([3d8129b](https://github.com/antropos17/Aegis/commit/3d8129bbf0462d283573b89805181c266feb7090))
* record that the renderer identity migration landed ([a469690](https://github.com/antropos17/Aegis/commit/a46969094d301a91f3417301848c5caea9571bcc))
* record the identity recon and the state of the migration ([2f49438](https://github.com/antropos17/Aegis/commit/2f49438f5b1d9afc933eda2b18a14fe27369e8a3))
* record the main-screen numbers recon ([fe9317c](https://github.com/antropos17/Aegis/commit/fe9317ca43d05ce43ec8fc41555b0bd2962b01c9))
* resync every count with the code, drop the pre-Svelte plan ([99a0b91](https://github.com/antropos17/Aegis/commit/99a0b916788ad2597d6186ca0248ecdb1cdd11bf))
* resync every count with the code, drop the pre-Svelte plan ([b7d43c8](https://github.com/antropos17/Aegis/commit/b7d43c8857b0ba3aa7dcb80b84c7d8f0eb1e90c8))
* **roadmap:** define sensor health degraded architecture ([2998877](https://github.com/antropos17/Aegis/commit/29988771955f65959b584b13ea97776a13c78ae8))
* sync agent count 107 -&gt; 110 ([caad4e2](https://github.com/antropos17/Aegis/commit/caad4e2b3af1c9243fd2fabf5fb20c6a980b2121))
* sync IPC and test counts after the audit-stats channel landed ([743e330](https://github.com/antropos17/Aegis/commit/743e3305f25997ce3d17809a40dc59998eaf4fce))
* sync IPC and test counts after the audit-stats channel landed ([4362e6b](https://github.com/antropos17/Aegis/commit/4362e6bc730fc0753021899fc7d74f70367f9c54))
* sync remaining agent count ([90ca4b5](https://github.com/antropos17/Aegis/commit/90ca4b5f79b9dcff6c97ec885b8f1a06da0936ba))
* sync remaining agent count 107 -&gt; 110 ([27b0e63](https://github.com/antropos17/Aegis/commit/27b0e63f5582eb6591deb03fc7c980b98b3c20f1))
* sync test counters with npm test output (1075 pass / 4 skip, 68 files) ([76cfdbc](https://github.com/antropos17/Aegis/commit/76cfdbccd19b16085e9d7c9337ff5f7e8db48bcb))
* sync test/module/signature counts after instanceId rollout ([22970e4](https://github.com/antropos17/Aegis/commit/22970e41f346eef22e2d4cfdc18f8cb2ec1256bf))
* sync test/module/signature counts after instanceId rollout ([72054cc](https://github.com/antropos17/Aegis/commit/72054cc3722b59360145099a31978ee6a5d497ed))
* update all metadata to v0.10.0-alpha ([82a8a8a](https://github.com/antropos17/Aegis/commit/82a8a8a28fcd9b645be9157fadb80317b994cfaf))
* update all metadata to v0.10.0-alpha (707 tests, 23 modules, 43 components) ([a08b08f](https://github.com/antropos17/Aegis/commit/a08b08f9b48f028bd11da1cba0a38170670c1105))
* update rule count 70 → 73 ([2e91b26](https://github.com/antropos17/Aegis/commit/2e91b267f6d637b0ec3577b2ab123725299839f0))
* update screenshots to v0.10.0 Fancy UI ([28835d6](https://github.com/antropos17/Aegis/commit/28835d68fa573f4abe33ba7ce0416d1a77e11e38))
* update screenshots to v0.10.0 Fancy UI ([224fcd3](https://github.com/antropos17/Aegis/commit/224fcd356055d9e6f5a94fface5badc5e6d8f7b8))

## [0.10.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.9.1-alpha...aegis-v0.10.0-alpha) (2026-03-09)


### Features

* Command Palette (Ctrl+K) — fuzzy search, keyboard nav, 22 commands ([994e691](https://github.com/antropos17/Aegis/commit/994e69194b73b9127bad21d2c8f7a66c69f36d59))
* **command-palette:** add command palette store ([7adce84](https://github.com/antropos17/Aegis/commit/7adce843c673da088f5e8953fdabc851093010d5))
* **command-palette:** add CommandPalette UI component ([78b4eba](https://github.com/antropos17/Aegis/commit/78b4ebaeebe461810f0a48dc2337776d40789763))
* **command-palette:** add fuzzy search with tests ([068cf2b](https://github.com/antropos17/Aegis/commit/068cf2b32eff0fc87c2788f7e23f19c279448eed))
* **command-palette:** add types and command registry ([b80c242](https://github.com/antropos17/Aegis/commit/b80c242effa9c0c84cfed45a398f3ce705354f4e))
* **command-palette:** integrate with App and wire actions ([a238836](https://github.com/antropos17/Aegis/commit/a2388366f9912c53d51a44ccfc4c1ede24833d5d))


### Bug Fixes

* **ci:** resolve svelte-check, eslint errors for command palette and ipc ([78da6b3](https://github.com/antropos17/Aegis/commit/78da6b3f553acdd820983b2b1d826b299288c155))
* **renderer:** suppress import.meta TS1470 in ipc store ([e65cf4c](https://github.com/antropos17/Aegis/commit/e65cf4c49f45986e7a377fa85cb7f7ed543e4d2c))
* **security:** explicit sandbox, CSP hardening, symlink protection, timer cleanup ([4e77fcc](https://github.com/antropos17/Aegis/commit/4e77fcc2ea8f1efea59dbba2795f3addecbab963))
* **security:** explicit sandbox, CSP hardening, symlink protection, timer cleanup ([52e301d](https://github.com/antropos17/Aegis/commit/52e301d49949cfba11246ef9bb8da138038afda6))
* **security:** harden IPC handlers — HTML injection, path traversal, process authorization ([3d123dc](https://github.com/antropos17/Aegis/commit/3d123dc399607f371d0ea47a9780b02016606f88))
* **security:** harden IPC handlers — HTML injection, path traversal, process authorization ([c653b75](https://github.com/antropos17/Aegis/commit/c653b75bb50e2758f547993188aa427b7168122a))
* **security:** sanitize LLM prompt inputs against injection ([cfc3877](https://github.com/antropos17/Aegis/commit/cfc38771d9578c556eb595109691d18e4323e15d))
* **security:** sanitize LLM prompt inputs against injection ([75840be](https://github.com/antropos17/Aegis/commit/75840be130a9fa4791135f247aeb5467867b201e))
* **security:** validate IPC inputs — settings, config import, false positives, regex ([b97de54](https://github.com/antropos17/Aegis/commit/b97de545c8b4627d1c8ae219da7445c0d83fd37d))
* **security:** validate IPC inputs — settings, config import, false positives, regex ([7dbf914](https://github.com/antropos17/Aegis/commit/7dbf91425a2f1b23733dd285f0d905199ce323e5))
* suppress import.meta TS1470 in ipc.ts ([918f4bc](https://github.com/antropos17/Aegis/commit/918f4bc1b3f5b8dedb3e997f7b404c0218eaacb5))


### Code Refactoring

* **renderer:** migrate 4 store files to TypeScript ([11caf43](https://github.com/antropos17/Aegis/commit/11caf43d1a256d22ef49c861c025e3783870b9a9))
* **renderer:** migrate ipc store to TypeScript ([af92a0c](https://github.com/antropos17/Aegis/commit/af92a0cd640257bc07d8b210964da9cbfc2c6f6c))
* **renderer:** migrate risk store to TypeScript ([a162123](https://github.com/antropos17/Aegis/commit/a1621235a6100270b42a973556c45f98bc38d73b))
* **renderer:** migrate theme store to TypeScript ([1d61582](https://github.com/antropos17/Aegis/commit/1d615823d00f08366d0c90832ef56d512a61c97c))
* **renderer:** migrate toast store to TypeScript ([2436c1a](https://github.com/antropos17/Aegis/commit/2436c1ac4d515ab12e0ff3055ab9a8aa6c97da73))

## [0.9.1-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.9.0-alpha...aegis-v0.9.1-alpha) (2026-03-09)


### Bug Fixes

* deduplicate agent dropdown entries ([#98](https://github.com/antropos17/Aegis/issues/98)) ([f0b6c19](https://github.com/antropos17/Aegis/commit/f0b6c1978fcd8cd18a57bb91cbf45f84eac8fdd4))
* **docs:** update broken file references in design-system skill ([5071384](https://github.com/antropos17/Aegis/commit/50713848d262ff8b4f342dcc4de544f9e5db362c))
* **lint:** replace Map with plain object in agent grouping ([6715d8b](https://github.com/antropos17/Aegis/commit/6715d8b2ffe0c10e40c921e8d0fd00033990bf17))
* **lint:** replace Map with plain object in agent grouping ([#99](https://github.com/antropos17/Aegis/issues/99)) ([43b8510](https://github.com/antropos17/Aegis/commit/43b8510d16952e578a960e214624ea8785f35425))
* **ui:** deduplicate agent dropdown with count in brackets ([67e2b20](https://github.com/antropos17/Aegis/commit/67e2b20f7c5fe8ca13479903e0c862679b44e74b))
* update broken file references in design-system skill ([#100](https://github.com/antropos17/Aegis/issues/100)) ([aae8906](https://github.com/antropos17/Aegis/commit/aae89069f2a5500fc4f0cabd8df5e5ede154791c))


### Performance

* **rules:** add category index for O(1) rule lookup by category ([b552fb4](https://github.com/antropos17/Aegis/commit/b552fb4ec8a27e1c2a84da3656bd778e35bc3ca3))


### Documentation

* optimize aegis-context description + update context after PR [#95](https://github.com/antropos17/Aegis/issues/95) ([17d574d](https://github.com/antropos17/Aegis/commit/17d574dded821b3fafff5b67ab869c7dcfd31254))

## [0.9.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.8.2-alpha...aegis-v0.9.0-alpha) (2026-03-08)


### Features

* add ci-monitor skill for CI watching and repo health ([bc5c860](https://github.com/antropos17/Aegis/commit/bc5c860fcd51a10836def814a5a4ff7a5afa6764))
* add pr-monitor and ci-monitor skills with /loop support ([#91](https://github.com/antropos17/Aegis/issues/91)) ([2766c10](https://github.com/antropos17/Aegis/commit/2766c109ccc167cabe61e265d175187eb9723676))
* add pr-monitor skill for PR triage and /loop monitoring ([77b959d](https://github.com/antropos17/Aegis/commit/77b959d0f3aa2a8b61f01a67fb2dbf1e3ef5cc88))


### Bug Fixes

* **security:** catch block fallbacks + navigation lock ([5f9859a](https://github.com/antropos17/Aegis/commit/5f9859a18f6c776d7b413dcc0a4ada09392f0486))
* **security:** encrypt API key at rest using Electron safeStorage ([db7b15d](https://github.com/antropos17/Aegis/commit/db7b15d86a04b1acf528b6388c2f7781c7e0b34d))
* **security:** encrypt API key at rest using Electron safeStorage ([8dba03c](https://github.com/antropos17/Aegis/commit/8dba03c0ed0f6c044df5c2e10a542b25ef5f7c89))
* **security:** replace swallowed exceptions with console.error fallback ([08acfe1](https://github.com/antropos17/Aegis/commit/08acfe19af0c74d82662b36953f6d628de02a77f))
* **security:** restrict BrowserWindow navigation and new-window ([e96a94f](https://github.com/antropos17/Aegis/commit/e96a94fa31778fc5acc582c499ac96b248292ae9))


### Documentation

* add /loop tasks and new skills to CLAUDE.md ([5c2fb21](https://github.com/antropos17/Aegis/commit/5c2fb2173fad46f3b2ccb44f8db3b487ea1ddfe9))
* add new skills to aegis-context reference ([a4e621e](https://github.com/antropos17/Aegis/commit/a4e621e99a7a587c705ff892ed80e99ca9c99212))
* add security audit report and social preview assets ([9176620](https://github.com/antropos17/Aegis/commit/91766201bde10eed6b3042709e861e6604dc8a89))
* update project context to v0.8.2-alpha (v16) ([f3d6287](https://github.com/antropos17/Aegis/commit/f3d62875cd06ff4049d2dcdc485282b3c00af1bf))
* update project context to v0.8.2-alpha (v16) ([bab4d7e](https://github.com/antropos17/Aegis/commit/bab4d7e6fff5273feca04b4ce5c77f2080160e69))

## [0.8.2-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.8.1-alpha...aegis-v0.8.2-alpha) (2026-03-08)


### Bug Fixes

* **test:** replace tautological formatBytes tests with boundary and behavioral assertions ([18e1c52](https://github.com/antropos17/Aegis/commit/18e1c52255720311de21ea6e23064de2b1d69403))
* **test:** replace tautological formatBytes tests with boundary and behavioral assertions ([70ebc36](https://github.com/antropos17/Aegis/commit/70ebc3658776510667c26a384542a306b5afacf2))

## [0.8.1-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.8.0-alpha...aegis-v0.8.1-alpha) (2026-03-08)


### Documentation

* document demo mode in README Quick Start section ([947991b](https://github.com/antropos17/Aegis/commit/947991ba15340d0de5db6d4d1bb1b0aba41407c9))
* document demo mode in README Quick Start section ([e125a6c](https://github.com/antropos17/Aegis/commit/e125a6c6c8bf3728b2ac4fbb642336b7d5f52a66)), closes [#76](https://github.com/antropos17/Aegis/issues/76)
* **readme:** add v0.8.0-alpha to release history ([dbc7c21](https://github.com/antropos17/Aegis/commit/dbc7c21b72160e5e6394cdca08dca6412f92321d))
* **readme:** add v0.8.0-alpha to release history, fix CSP description ([8e04eb6](https://github.com/antropos17/Aegis/commit/8e04eb63be5012d9d5d120df6235361127162a0b))
* **readme:** update Star History chart to timeline format ([20bb034](https://github.com/antropos17/Aegis/commit/20bb034a18c4b172f317dac69cc63583f4b2c6f2))
* **readme:** update Star History chart to timeline format ([415c791](https://github.com/antropos17/Aegis/commit/415c79147189a641b30a841c58a518d94bfdeffa))

## [0.8.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.7.0-alpha...aegis-v0.8.0-alpha) (2026-03-05)


### Features

* **demo:** enrich demo — 12 agents, 25 events, informative banner ([#69](https://github.com/antropos17/Aegis/issues/69)) ([bd01ac8](https://github.com/antropos17/Aegis/commit/bd01ac87b8888446e77dac223b33cbc937b5b461))
* **demo:** enrich demo with 12 agents, 25 events, informative banner ([a03b7b0](https://github.com/antropos17/Aegis/commit/a03b7b0b4112aac7da5efc58f17566ff56f36a86))
* **demo:** polish all tabs for browser demo — mock data for Rules, Reports, Settings ([d18d95a](https://github.com/antropos17/Aegis/commit/d18d95a17a3b35511c31fe2a4e26a516ce2526d0))
* **demo:** polish all tabs for browser demo ([#68](https://github.com/antropos17/Aegis/issues/68)) ([e41fae2](https://github.com/antropos17/Aegis/commit/e41fae21a63ccded456c5ebac477b897eaba343e))
* **ui:** add skeleton loading states for ActivityTab and RulesTab ([30bbe1b](https://github.com/antropos17/Aegis/commit/30bbe1bab1552414faa4d514b53063e4efda09cb))


### Bug Fixes

* **ipc:** add try-catch to all async ipc handlers ([dc22669](https://github.com/antropos17/Aegis/commit/dc2266922c2b862171ccb6b369d6317164a1f6b6))
* **lint:** use SvelteSet for reactive set in App.svelte ([a4b0cfd](https://github.com/antropos17/Aegis/commit/a4b0cfd6ddded14ffa35124a298fa5024bdfd72f))
* **memory:** add caps to prevAnomalyKeys, knownHandles, eventDedupMap, dnsCache ([b5cde3b](https://github.com/antropos17/Aegis/commit/b5cde3bd72ce1d04672b3cc1c1b92f4f7c61c42b))
* **preload:** return cleanup functions for all IPC listeners ([e0ecd76](https://github.com/antropos17/Aegis/commit/e0ecd765131d5ddadaf2cc4cee7eb18cda258973))
* **ui:** defer ReportsTab rendering to prevent UI freeze ([5f3e03f](https://github.com/antropos17/Aegis/commit/5f3e03f5cc6b72fc35fb8284127c3e9da656ee8c))
* **ui:** fix uptime text overflow and pin feed filters (L1, L2) ([c033572](https://github.com/antropos17/Aegis/commit/c033572605e444714d15b52450e6188cfa854b5a))
* **ui:** improve contrast for warning-level readability issues (W1-W4) ([ee2bf38](https://github.com/antropos17/Aegis/commit/ee2bf389cedd0c960edb624e4feac734fef4bb5b))
* **ui:** layout fixes + skeleton loading states + ReportsTab freeze fix ([858951f](https://github.com/antropos17/Aegis/commit/858951fec96b63eed684764bdd691d561e5fe561))
* **ui:** resolve 7 critical contrast issues (WCAG AA) ([f889c55](https://github.com/antropos17/Aegis/commit/f889c555f4808662f3840db49ae4fa2c34172cf3))
* **ui:** resolve 7 critical contrast issues from visual audit ([e635975](https://github.com/antropos17/Aegis/commit/e6359758e4d79e359110e6ca91f07e9feb440f5d))


### Performance

* comprehensive performance optimization (A-J) ([aaadf08](https://github.com/antropos17/Aegis/commit/aaadf08119cee59d6c1544d17109d06a3e19d718))
* **css:** reduce backdrop-filter from 33 to 5 instances ([77e5374](https://github.com/antropos17/Aegis/commit/77e5374f68baf818b4f60bafd8535f32b2088a85))
* **css:** replace width transitions with transform scaleX ([e63377d](https://github.com/antropos17/Aegis/commit/e63377db57308c830e3f34da963a84374fc2e83e))
* **demo:** stagger initial seeding + delay intervals ([#70](https://github.com/antropos17/Aegis/issues/70)) ([f709d72](https://github.com/antropos17/Aegis/commit/f709d727d4e2290f67cda5dd43cdb752fd4f4b2d))
* **demo:** stagger initial seeding + delay intervals to prevent startup freeze ([c2731f6](https://github.com/antropos17/Aegis/commit/c2731f658c0c8b802716f5543e722df8c4a787ec))
* **ipc:** route stats-update and file-access through existing batchers ([3c1bb4c](https://github.com/antropos17/Aegis/commit/3c1bb4c73e5a2e6b89a882a3419e01ac648aea9f))
* **main:** replace O(n) filters with running counters in getStats ([09ba8e6](https://github.com/antropos17/Aegis/commit/09ba8e6de632725d637d6dcb759195c7b32f8be6))
* **renderer:** coalesce scan-batch store updates into single tick ([58b6827](https://github.com/antropos17/Aegis/commit/58b6827f7ef0f1d9b081ca64d0332d76c3ce5257))


### Code Refactoring

* **renderer:** consolidate 1s timers into shared tick store ([2c46303](https://github.com/antropos17/Aegis/commit/2c46303b346e8a61d3aff8e45feed0c2e7b29503))
* **renderer:** consolidate effects, add rAF cleanup ([7eed9f2](https://github.com/antropos17/Aegis/commit/7eed9f263bf11a215ddea43e2d56bbaded73d7ac))


### Documentation

* Fancy UI screenshots + capture script ([#67](https://github.com/antropos17/Aegis/issues/67)) ([4aa089c](https://github.com/antropos17/Aegis/commit/4aa089ca739f81ab5da9420e06d6dd8e7a84ab16))
* overhaul Download section — honest install, release table, fix 404 GIF ([8297c57](https://github.com/antropos17/Aegis/commit/8297c5740fb5efd701da1f49f044750f7108b8a8))
* sync test counts and versions across all documentation ([ed63d87](https://github.com/antropos17/Aegis/commit/ed63d876a5f19adf159422f581f9a17976b2851a))
* sync test counts and versions across all documentation ([02c3d18](https://github.com/antropos17/Aegis/commit/02c3d18255a057cf5de7bcc3da03bac81cf2702d))
* update README for v0.7.0-alpha (568 tests, YAML rulesets, Fancy UI) ([e533a5c](https://github.com/antropos17/Aegis/commit/e533a5c1d4339b74f80bff016435ff17c0f49ada))
* update README for v0.7.0-alpha (568 tests, YAML rulesets, Fancy UI) ([8fe3e4b](https://github.com/antropos17/Aegis/commit/8fe3e4b47956e6d2f53c850fee9cf429253dee51))
* update screenshots with Fancy UI v0.5.0 ([d04cd99](https://github.com/antropos17/Aegis/commit/d04cd99a9f72d108213bb7bdf4f419f27ed6a53b))
* update screenshots with Fancy UI v0.7.0, add capture script, fix gitignore ([b8acd46](https://github.com/antropos17/Aegis/commit/b8acd460bb17974f3ce56ded7999001f23374514))

## [0.7.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.6.0-alpha...aegis-v0.7.0-alpha) (2026-03-04)


### Features

* **rules:** add IPC endpoints + hot-reload watcher for YAML rules [R4] ([e986358](https://github.com/antropos17/Aegis/commit/e986358783d865d88ee8d8890aef5e9f4bd700dd))
* **rules:** add YAML rule loader with JSON Schema validation [R1] ([db2b496](https://github.com/antropos17/Aegis/commit/db2b496f7776a5417c3f5965fdfdb299532aade6))
* **rules:** migrate all SENSITIVE_RULES to typed YAML rulesets [R2] ([20fce07](https://github.com/antropos17/Aegis/commit/20fce07682642ab2c02ed40b5e8eb3c23fb08a23))
* **rules:** wire rule-loader into file-watcher, deprecate SENSITIVE_RULES [R3] ([74500dd](https://github.com/antropos17/Aegis/commit/74500dd76c59bc3edb2080946c49c72297a554e3))
* **rules:** YAML rulesets with hot-reload and IPC (R1-R4) ([3c9072f](https://github.com/antropos17/Aegis/commit/3c9072f8eb81d8df1dae86c23dc74aff8c68aa9d))

## [0.6.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.5.0-alpha...aegis-v0.6.0-alpha) (2026-03-03)


### Features

* **ui:** add skeleton loading for pre-scan state ([cf02d81](https://github.com/antropos17/Aegis/commit/cf02d81742a2d3b83aff44085311dd233c5932ba))


### Bug Fixes

* cleanup  timers and reactive loop in Timeline ([8637f5a](https://github.com/antropos17/Aegis/commit/8637f5a43415f98bf8b7c6c6dbc0cc2e40891e53))
* guard getStats against undefined scanner during early IPC ([eba8091](https://github.com/antropos17/Aegis/commit/eba80919665769f923e1b0fd9ee2734a1becdbbd))
* move tray.init to critical path before ready-to-show ([e9972ad](https://github.com/antropos17/Aegis/commit/e9972adfa03af0dc59fdacb08dff268acf4b5b2d))


### Performance

* add depth limits to chokidar watchers (18s-&gt;2s) ([9c5812f](https://github.com/antropos17/Aegis/commit/9c5812faf011bd6730b4fca57a646d73ecc5c5aa))
* batch PowerShell CWD lookup (54 spawns-&gt;1) ([cb414b1](https://github.com/antropos17/Aegis/commit/cb414b158c90a85ee1805c7e6cbef6b6987cea7b))
* defer non-critical module loading until after ready-to-show ([0d1d22e](https://github.com/antropos17/Aegis/commit/0d1d22e2d9dd300e5f2df6c812064a499529254a))
* fix startup freeze + dead code cleanup + renderer optimizations (120s-&gt;1s) ([09bb6ca](https://github.com/antropos17/Aegis/commit/09bb6caf351cc133c3ad92a84de2707ee34b3a73))
* lazy module loading + skeleton UI (eliminate perceived startup lag) ([e3d0880](https://github.com/antropos17/Aegis/commit/e3d088091a434d00f4f1230fcaba5850c8a638fc))
* pre-build events index to eliminate O(N*M) in AgentCard ([12e4772](https://github.com/antropos17/Aegis/commit/12e4772b10455c34368838fd579d426e8c1cab52))
* replace sync fs reads with in-memory counters in loggers ([47a926f](https://github.com/antropos17/Aegis/commit/47a926ff3e823e9727514ba3e05a7bcc8b63c2e3))


### Code Refactoring

* remove 12 dead exports, 11 dead CSS vars, @types/electron ([c7b5f8b](https://github.com/antropos17/Aegis/commit/c7b5f8bd8693298a2b80b4fb603259bae609a58a))
* remove 17 dead IPC channels ([f1555bf](https://github.com/antropos17/Aegis/commit/f1555bf0eaf8813e992d36b7fdb1c444c2bf50ed))


### Documentation

* sync context files for v0.5.0-alpha ([c28b7f7](https://github.com/antropos17/Aegis/commit/c28b7f7e5dd52eca24c9a16177ef5cc476b7088a))
* sync context files for v0.5.0-alpha ([e4d89c9](https://github.com/antropos17/Aegis/commit/e4d89c97fe93a1fa521a10be6d102bf2621a3f4b))

## [0.5.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.4.0-alpha...aegis-v0.5.0-alpha) (2026-03-03)


### Features

* add vis-timeline and d3 dependencies ([652917c](https://github.com/antropos17/Aegis/commit/652917c6d0f6b23fe2123ae4b0e6e37c489edab6))
* AgentGraph component with force-directed layout ([1d14ccd](https://github.com/antropos17/Aegis/commit/1d14ccd6458b685373942858787da9a6de128209))
* AgentStatsPanel — sortable agent statistics table ([6108ed5](https://github.com/antropos17/Aegis/commit/6108ed5bee594fb13a84b10b1ebe7a7e460b9b23))
* EventFeed — live terminal-style event stream ([5b1b61a](https://github.com/antropos17/Aegis/commit/5b1b61aeb00f316ddd28b09c1258c67c05ca04f2))
* fancy aegis UI redesign v0.5.0-alpha (F1.1-F4.3) ([f5c461c](https://github.com/antropos17/Aegis/commit/f5c461c534f64e64939b946fb3dd34e71fdf6076))
* move Timeline and Graph to separate tabs with bug fixes ([acc99b1](https://github.com/antropos17/Aegis/commit/acc99b15f1ac2c2c4aad7a47ade468a92e730ae9))
* Stats tab, cleanup Timeline/Feed, Follow in Activity (#timeline-graph) ([752a6d8](https://github.com/antropos17/Aegis/commit/752a6d8b1208a4a80c3390c31f608529a92565fd))
* **ui:** add background atmosphere effect [F4.3] ([6306d19](https://github.com/antropos17/Aegis/commit/6306d19824e22f974630672c727bad857f62a760))
* **ui:** add design system tokens and local fonts [F1.1] ([7c6fec6](https://github.com/antropos17/Aegis/commit/7c6fec620827861149df89961a3c0e2e8bb85012))
* **ui:** add feed item animations and severity colors [F3.1] ([fdb2544](https://github.com/antropos17/Aegis/commit/fdb2544f7d66a1d78467e1abcb917febf39062e6))
* **ui:** add footer mini charts for CPU and memory [F3.2] ([3a1fa6d](https://github.com/antropos17/Aegis/commit/3a1fa6d0d50d801f853205a390843733dba860b8))
* **ui:** add risk ring SVG gauge with glow and pulse [F4.1] ([fe08cad](https://github.com/antropos17/Aegis/commit/fe08cad1dff7818a2d3326d1d6a5be2d15d80d47))
* **ui:** add sparkline SVG component [F2.1] ([b29e24a](https://github.com/antropos17/Aegis/commit/b29e24a04e2a0f0ebdd7653c66df514f6f5aa478))
* **ui:** add summary cards component with animated counters and trend arrows [F1.3] ([909e7b3](https://github.com/antropos17/Aegis/commit/909e7b349da2fd9f57a17773e56627255266c412))
* **ui:** add summary cards component with threat metrics [F1.3] ([42f7e76](https://github.com/antropos17/Aegis/commit/42f7e76a103f52832e5a4f3bd0cfc2e1cf158236))
* **ui:** add tab switch transitions [F3.3] ([01d4c2d](https://github.com/antropos17/Aegis/commit/01d4c2d02b426b613e70c153eec400dfdaa38e51))
* **ui:** add trust badge component [F2.2] ([60ef2ed](https://github.com/antropos17/Aegis/commit/60ef2edf0b1e82c03044ebf58eb8ff54df7de151))
* **ui:** redesign agent card with sparkline, badge, spotlight [F2.3] ([3ccd1b5](https://github.com/antropos17/Aegis/commit/3ccd1b5fa0270edaebdb9c913b49ec8b2c30989f))
* **ui:** redesign Shield tab with bento grid layout [F1.2] ([06b876d](https://github.com/antropos17/Aegis/commit/06b876d5ceda1d76531480d3ba326bc1bbe837e4))
* **ui:** typography pass — consistent font tokens across all components [F4.2] ([cbf8446](https://github.com/antropos17/Aegis/commit/cbf844656eaeced81b24fae22a55db53c4217b14))
* VisTimeline component with agent groups and event items ([b7adbe0](https://github.com/antropos17/Aegis/commit/b7adbe0e3abd8a0bdab8654a44c55f01d861d172))


### Bug Fixes

* clean up tab navigation ([8893d84](https://github.com/antropos17/Aegis/commit/8893d84fd517f07ee64b0aa20e6f1fb4f66f6271))
* convert svelte components to JSDoc style for eslint compatibility ([13dd271](https://github.com/antropos17/Aegis/commit/13dd2716002539aad6af341f8b57dfcef153f166))
* **lint:** configure eslint-plugin-svelte with TypeScript parser ([45e4343](https://github.com/antropos17/Aegis/commit/45e434356ba5f430dfd9f4a1cbbb5d8adaabac08))
* **lint:** configure eslint-plugin-svelte with TypeScript parser ([f91c721](https://github.com/antropos17/Aegis/commit/f91c72122054f140bba41af754d6591a4f7dbb49))
* remove Event Timeline from Shield tab ([a58144c](https://github.com/antropos17/Aegis/commit/a58144cd2c2542b53c44343b9ab920b4061dcf4e))
* tune graph simulation forces and layout (WIP) ([a8a8773](https://github.com/antropos17/Aegis/commit/a8a8773eaeaa6027d2b816230f9abc9eefc9bc3f))


### Code Refactoring

* integrate VisTimeline into main dashboard ([b84d734](https://github.com/antropos17/Aegis/commit/b84d7344e9d825931bfbf78689e1aa8f04984cc4))
* merge Feed into Activity tab ([6acb3e7](https://github.com/antropos17/Aegis/commit/6acb3e7f5c2c26baff9a8851dd606bda48ff680c))
* update tab navigation (Stats + Feed) ([33a4d70](https://github.com/antropos17/Aegis/commit/33a4d7069f7d142ecf36c5a25abd4225220b7f3c))


### Documentation

* polish README for Dev.to launch — tighten badges, update test count to 489, clean changelog ([5b5d9f4](https://github.com/antropos17/Aegis/commit/5b5d9f491a2174a1bf417361d85aa5d3cafd5e66))
* sync context files for v0.4.0-alpha — update counts, version, limits ([cc1a362](https://github.com/antropos17/Aegis/commit/cc1a362327d1de682451f78d030970d619e6f1d3))
* update context for Stats tab and tab cleanup ([ab82f90](https://github.com/antropos17/Aegis/commit/ab82f90000783e37171999518ca95d908633edc8))

## [0.4.0-alpha](https://github.com/antropos17/Aegis/compare/aegis-v0.3.1-alpha...aegis-v0.4.0-alpha) (2026-03-03)


### Features

* add JSDoc type annotations using shared type definitions ([a737a08](https://github.com/antropos17/Aegis/commit/a737a084de64bc95aa6298ea1df719c9e6eb1601))
* add TypeScript type definitions for all data structures ([f36fea9](https://github.com/antropos17/Aegis/commit/f36fea9d33da676ee4215eb8b0f2d4427a173c77))
* redesign AgentCard, FeedFilters, and Timeline UI ([d177e68](https://github.com/antropos17/Aegis/commit/d177e687a3c23cf9019b7f7a05cf216dc5773b1f))
* TypeScript infrastructure — tsconfig, 34 types, ESLint TS, ESM test migration, JSDoc annotations (P5-B.0) ([c480a73](https://github.com/antropos17/Aegis/commit/c480a73d4dacaf7d13db859ff0b2142a24ecd3cc))


### Bug Fixes

* add missing await in ipc-handlers.test.js:346 ([0570652](https://github.com/antropos17/Aegis/commit/0570652f4fec77a72f2e8900395146f0e9ac7179))
* add PID validation to POSIX platform functions and IPC boundary ([b0fc17b](https://github.com/antropos17/Aegis/commit/b0fc17b560cfab55c70aed5264203312a9004cd9))
* deduplicate agents in dropdowns, cards, and reports table ([73b55a1](https://github.com/antropos17/Aegis/commit/73b55a1e3e7c71f33f1b49be4e985e99b2675483))
* platform index test compares export shape instead of function toString (CJS/ESM interop) ([fa75cb4](https://github.com/antropos17/Aegis/commit/fa75cb442b6cc5c9bee409929b72de380db8a26f))
* platform index test uses function identity comparison compatible with CJS/ESM interop ([5690d5d](https://github.com/antropos17/Aegis/commit/5690d5d2991306b9f19f4f1e572f21b7f98d4b7f))
* resolve a11y and CSS build warnings ([6a91fff](https://github.com/antropos17/Aegis/commit/6a91fff12b57339fc90c69a9f707d8afd34402e7))


### Performance

* eliminate dev server fallback on production start (~2s boot improvement) ([dbe466e](https://github.com/antropos17/Aegis/commit/dbe466e146179792057f02e32b934ebddbfbd348))
* eliminate tab switch lag — show/hide pattern, IPC batching, enrichedAgents cache ([c29f593](https://github.com/antropos17/Aegis/commit/c29f5935b2d6022f6dc7a2d3b243ec33b9508396))
* reduce IPC flood at startup — chokidar exclusions, warmup ramp-up, network debounce, stats batch 1s ([8106bee](https://github.com/antropos17/Aegis/commit/8106beedfd1a0b56e48943e1d695423414cd110d))
* skip store updates in hidden tabs — active prop propagation ([b2cfde9](https://github.com/antropos17/Aegis/commit/b2cfde9ef4eef8a10c2ec37ae885f3fca26735b7))
* skip store updates in hidden tabs — active prop propagation ([fc50527](https://github.com/antropos17/Aegis/commit/fc50527961837886a47b4766e7bdef772d9c6b3d))


### Code Refactoring

* split AgentDatabaseCrud.svelte into sub-components ([a3bb506](https://github.com/antropos17/Aegis/commit/a3bb506d1398a0ffc182092f2b7a5fbd6808ee7e))
* split GroupedFeed.svelte into sub-components ([e71d24f](https://github.com/antropos17/Aegis/commit/e71d24f6a470d471e055f1cd05a44fe8a670c6c3))
* split Timeline.svelte into sub-components ([36b1999](https://github.com/antropos17/Aegis/commit/36b1999184efba2fa278f180cf133b49c9d5d79f))


### Documentation

* add TypeScript guidelines to CONTRIBUTING.md ([0d8345a](https://github.com/antropos17/Aegis/commit/0d8345a924adbe42ef28d545383d9a3fd7b2132a))
* add TypeScript rules to CLAUDE.md ([cd75102](https://github.com/antropos17/Aegis/commit/cd75102c284147ffe415b67af8c13d5bfce37791))
* post-release badges, links, counts update for v0.3.1-alpha ([940cded](https://github.com/antropos17/Aegis/commit/940cded42a52b44d888eda29b5a838d834ba0d60))
* update context files for P5-B.0 completion, boot perf fix, and TS workflow ([38c2180](https://github.com/antropos17/Aegis/commit/38c2180bd85fc1901e8e6a27672248f8017888bf))
* update test count to 489, add Skills section to CLAUDE.md ([384bcc0](https://github.com/antropos17/Aegis/commit/384bcc00f39e07749f5e6ab06088ccc101b83b57))

## [0.3.1-alpha](https://github.com/antropos17/Aegis/compare/v0.3.0-alpha...aegis-v0.3.1-alpha) (2026-03-02)


### Features

* **a11y:** add keyboard shortcuts and accessibility improvements ([#51](https://github.com/antropos17/Aegis/issues/51)) ([8a996e4](https://github.com/antropos17/Aegis/commit/8a996e407508352ad3d15d4acb15fbfa0bd56505)), closes [#17](https://github.com/antropos17/Aegis/issues/17)
* activity feed process grouping with expandable details ([c573b69](https://github.com/antropos17/Aegis/commit/c573b69c4cc62dde1ba86f5df0f70130b8972e63))
* AEGIS v0.1.0-alpha — AI Agent Privacy Shield ([a398591](https://github.com/antropos17/Aegis/commit/a3985910faaa41426d822c6464d427a4a6d3d53e))
* **agents:** add 8 new agent signatures to database ([#50](https://github.com/antropos17/Aegis/issues/50)) ([484353f](https://github.com/antropos17/Aegis/commit/484353fb20bf39e3be0cea1f311b44e4dc91ba0e))
* **ci:** automated releases with release-please ([#58](https://github.com/antropos17/Aegis/issues/58)) ([7120694](https://github.com/antropos17/Aegis/commit/7120694a785413b55b3471dc3d55b646bb59b86c))
* clickable file paths (reveal in explorer) + copyable network addresses ([e0fd69c](https://github.com/antropos17/Aegis/commit/e0fd69c4f3b55c44b438235c938a5146f918037b))
* **community:** false positive marking, agent DB contribution, scan badge (#P4.15-17) ([73851fc](https://github.com/antropos17/Aegis/commit/73851fc5f760252087aa1df8e451a9dceb1394cb))
* container/VM + local LLM detection (88→95 agents) ([dbfa1c1](https://github.com/antropos17/Aegis/commit/dbfa1c10bd853149b58dfb8efff69d87a758d38f))
* **core:** HTTP scoring, user-agent detection, API indicator, HW accel toggle (#P4.11-14) ([e7d3958](https://github.com/antropos17/Aegis/commit/e7d39584dfe8e9ba3eaa461f0e1d76774c8038f4))
* cross-platform support (macOS/Linux), unified UI scaling, and comprehensive test suite ([#37](https://github.com/antropos17/Aegis/issues/37)) ([4abfe6f](https://github.com/antropos17/Aegis/commit/4abfe6fe436a1383a3e47fe14f988cd8d4aab067))
* **demo:** add browser-only demo mode and development guide (closes [#10](https://github.com/antropos17/Aegis/issues/10)) ([d8e682d](https://github.com/antropos17/Aegis/commit/d8e682dc5bdb995f991d3eb53327cb3205d16da7))
* **demo:** add browser-only demo mode with simulated agent data ([1269416](https://github.com/antropos17/Aegis/commit/12694167c2ff5164897227f5ebfc0222cf20a944)), closes [#10](https://github.com/antropos17/Aegis/issues/10)
* **detection:** add local LLM runtime detection (Ollama, LM Studio, vLLM, llama.cpp) — 97 agents ([84a0e99](https://github.com/antropos17/Aegis/commit/84a0e99894d5f03268c2632b22460c5c85f3c55c))
* expand agent database with Qwen-Agent, CodeWhisperer aliases, Gemini CLI patterns ([#46](https://github.com/antropos17/Aegis/issues/46)) ([d589c3f](https://github.com/antropos17/Aegis/commit/d589c3f207d6b5f88648fb28352f2730e4d4f71f))
* **file-watcher:** add configurable ignore list for .git/node_modules ([#11](https://github.com/antropos17/Aegis/issues/11)) ([febc626](https://github.com/antropos17/Aegis/commit/febc626055879d33435f326c197de815b3c5ceb3))
* **i18n:** add internationalization support with English base ([b967a74](https://github.com/antropos17/Aegis/commit/b967a7416745415c2efe2aa5199beeb0afc0899d))
* **i18n:** add internationalization support with English base ([#53](https://github.com/antropos17/Aegis/issues/53)) ([8b82929](https://github.com/antropos17/Aegis/commit/8b829296f0a8ae1b074f0daccdd815bf6a33fb1c))
* **i18n:** add internationalization support with English base ([#53](https://github.com/antropos17/Aegis/issues/53)) ([71ea7d3](https://github.com/antropos17/Aegis/commit/71ea7d322a1f62541b4b67f191ed42fe6f3ef3fb))
* integrate LLM runtime detection into scan pipeline + CLI JSON output (--scan-json) ([2ae6b02](https://github.com/antropos17/Aegis/commit/2ae6b02b878a7532e033159a3b11eaaef3eb0dd7))
* **ipc:** add event batching to prevent UI freeze on high-frequency events ([48063cd](https://github.com/antropos17/Aegis/commit/48063cd586d016b27ad28a57b830f9825575e06c))
* multi-dimensional scoring, LLM runtime detection, CLI ([d28fa3b](https://github.com/antropos17/Aegis/commit/d28fa3b0a3458674b574d666e3e8f8c971b943f6))
* Phase 1 — AI agent config file protection (Hudson Rock threat vector) ([3936c50](https://github.com/antropos17/Aegis/commit/3936c501823c2b8aa8d79a27d6ea3bebbaf419bc))
* Phase 2 — behavioral anomaly detection with baseline deviation alerts ([ddb9e8c](https://github.com/antropos17/Aegis/commit/ddb9e8c25d4cc9c59f8951b89a0b568230b19b29))
* Phase 3 — AI-powered threat analysis via Anthropic API ([3af65c5](https://github.com/antropos17/Aegis/commit/3af65c5694f0692be5b4ab0978f4ae1887684009))
* Phase 4+5 — real-time timeline, dashboard metrics, persistent audit logging ([a332209](https://github.com/antropos17/Aegis/commit/a332209792296aa417d22179d746ddea60415961))
* **scoring:** multi-dimensional anomaly scoring (network/fs/process/baseline) ([26d3e64](https://github.com/antropos17/Aegis/commit/26d3e647861f739564078952a8cd03a32418b2d9))
* show unique agent count vs process count in header and reports ([#55](https://github.com/antropos17/Aegis/issues/55)) ([0a57d45](https://github.com/antropos17/Aegis/commit/0a57d452654461b8b38b42043ca63475e740c48e)), closes [#53](https://github.com/antropos17/Aegis/issues/53)
* solar system radar with lightning effects ([407b061](https://github.com/antropos17/Aegis/commit/407b06165364df0a5df24374cef53fa0a550cb22))
* toast notification system ([#15](https://github.com/antropos17/Aegis/issues/15)) ([11fec75](https://github.com/antropos17/Aegis/commit/11fec756be1cd3d7f71ed89d1ceaca9b97111820))
* **ui:** copy PID, relative time, path truncation, autoscroll (#P4.1-5) ([922fdbd](https://github.com/antropos17/Aegis/commit/922fdbd88b99d7160a5255cc919a7c0ed66f42a0))
* **ui:** threat flash, hotkeys, open location, OOM protect, zip export (#P4.6-10) ([be898a2](https://github.com/antropos17/Aegis/commit/be898a241c0fed5ff5b9db89f27035a4e0215f10))


### Bug Fixes

* address critical issues from PR [#37](https://github.com/antropos17/Aegis/issues/37) code review ([3ab4fac](https://github.com/antropos17/Aegis/commit/3ab4fac6c541c485331d8c5bde6dc7ae0d45e29f))
* correct author name ([921f2d2](https://github.com/antropos17/Aegis/commit/921f2d26f737300fbe2e2a730840ad3728b1c47d))
* critical issues from PR [#37](https://github.com/antropos17/Aegis/issues/37) code review ([f43a7e9](https://github.com/antropos17/Aegis/commit/f43a7e97156da3f6d3adf6af3b1ef8788f904f38))
* **docs:** update test counts, productName, lint rule ([235f493](https://github.com/antropos17/Aegis/commit/235f493a534cac749e5d0190b28e43ddae455a24))
* group agent cards by name, show PIDs inside expand ([c7b5800](https://github.com/antropos17/Aegis/commit/c7b58004b50d333a33313e26ed8d85d2f67f3764))
* integrate annotateWorkingDirs into periodic and startup scan pipelines ([#44](https://github.com/antropos17/Aegis/issues/44)) ([72a3022](https://github.com/antropos17/Aegis/commit/72a30229e1afc6b681dd1ad268f75efea0999169)), closes [#2](https://github.com/antropos17/Aegis/issues/2)
* lazy init settings/baselines path — resolve app.getPath crash on startup ([8ca7817](https://github.com/antropos17/Aegis/commit/8ca78177c40cc02cd10c068876bd5d3ccb176011))
* port risk scoring rebalance to Svelte + remove legacy files ([207eb5c](https://github.com/antropos17/Aegis/commit/207eb5c623923bef06b55e2f9cc4ac566c9eeb94))
* radar canvas visibility — increase grid/label/sweep opacity ([052af52](https://github.com/antropos17/Aegis/commit/052af5220f92062d1a7bd25e2a8306fd0e8a5472))
* radar canvas visibility — increase grid/label/sweep opacity for dark theme ([72980fb](https://github.com/antropos17/Aegis/commit/72980fb4960c47e864668e147d72bc6421cc82c3))
* radar centering + light theme visibility ([07511f8](https://github.com/antropos17/Aegis/commit/07511f8821e5684d7477d8b6a995b1203d0c5a6d))
* radar dark background ([2e5403a](https://github.com/antropos17/Aegis/commit/2e5403a764a85b7a0871d7cc540e6e2cf24491bc))
* rebalance risk scoring — self-access exemption, dedup, diminishing returns ([054ff8b](https://github.com/antropos17/Aegis/commit/054ff8baca086802ce1b2cd4526395b3f5c73201))
* remove duplicate/wrong author name ([9afe1a2](https://github.com/antropos17/Aegis/commit/9afe1a2547faa7ad76bd42a3321e23e04d3f4894))
* remove unused path import in anomaly-detector ([950677a](https://github.com/antropos17/Aegis/commit/950677a28c78a1fadc1c4c15dc850235e13d2906))
* remove WSL from agent DB, add event dedup (30s window) ([7b1b5cf](https://github.com/antropos17/Aegis/commit/7b1b5cf2680951b3b45f7e47224b0b89be8d0be6))
* replace hardcoded colors with design tokens, update docs ([1cd9945](https://github.com/antropos17/Aegis/commit/1cd9945d10b3d338ab1023c42e53d739fbe781b8))
* resolve 10 UI bugs from full audit ([4607c9b](https://github.com/antropos17/Aegis/commit/4607c9b58cfe687c28a057e96a078022924ac514))
* resolve 4 HIGH issues from PR [#37](https://github.com/antropos17/Aegis/issues/37) code review ([#41](https://github.com/antropos17/Aegis/issues/41)) ([700486c](https://github.com/antropos17/Aegis/commit/700486c72ce5948a9aa39cee3f9a11235b9ca8db))
* resolve black screen in packaged exe (CSP + path fix) ([c42839b](https://github.com/antropos17/Aegis/commit/c42839bbac70c0a2b55773f9fba43088eb748eb0))
* resolve PR [#52](https://github.com/antropos17/Aegis/issues/52) review — CSS dupe, cleanup leak, split demo-pools, add tests ([1ed2237](https://github.com/antropos17/Aegis/commit/1ed22376720f8686274059c2f4cac2fe4797e98c))
* robust JSON extraction for AI threat analysis ([40a5930](https://github.com/antropos17/Aegis/commit/40a5930c766567caf5e9cf27f602b49202d748db))
* **scanner:** graceful EPERM handling prevents crash on elevated processes ([c42a483](https://github.com/antropos17/Aegis/commit/c42a483c1dc7be7e5d065cd134222d40949bac00))
* settings modal — add export/import config buttons ([25ff634](https://github.com/antropos17/Aegis/commit/25ff634e96f937582d2d98eab9f5ae9a6adc6de4))
* split oversized files, fix bg flash, cleanup, update CLAUDE.md ([e089e4b](https://github.com/antropos17/Aegis/commit/e089e4b9dc4242b3857eff38d80ad04ff24cb660))
* threat analysis JSON parsing, table header overlap, version bump ([577ff7c](https://github.com/antropos17/Aegis/commit/577ff7c586aa6ec33ece445fac69b98a6b431968))
* **ui:** replace hardcoded rgba colors with design tokens + eslint-plugin-svelte ([566f251](https://github.com/antropos17/Aegis/commit/566f2512f21b3cff17522f8d1e2537c284217e7c))
* unset ELECTRON_RUN_AS_NODE in start script for IDE terminal compatibility ([ee4b65a](https://github.com/antropos17/Aegis/commit/ee4b65abafc890b7792ba1d6335c96f0d1888833))


### Performance

* defer file watchers and lazy-load modules for faster startup ([e6a87cd](https://github.com/antropos17/Aegis/commit/e6a87cdebc7e39535d5f8c4e77ece847715fe104))
* defer non-critical startup ops phase 2 (+150-400ms) ([4390ca3](https://github.com/antropos17/Aegis/commit/4390ca3456754c6d8edeea6902b868870c07444d))


### Code Refactoring

* DRY platform code + align test API contracts ([#43](https://github.com/antropos17/Aegis/issues/43)) ([6cb45b7](https://github.com/antropos17/Aegis/commit/6cb45b7b9a3613ae6277d28c3a3d5237adfbe9bc))
* extract IPC handlers from main.js + fresh screenshot ([1e75bbb](https://github.com/antropos17/Aegis/commit/1e75bbb52783f1d8f920a4729010beaa38fef872))
* simplify — align all components to M3 tokens ([c968e23](https://github.com/antropos17/Aegis/commit/c968e236c10e76b9a606307188c1ae46fcd29987))
* simplify AgentCard — extract gradeToColor, consolidate pidAction ([1db102d](https://github.com/antropos17/Aegis/commit/1db102d26e530acd888a6fb49bb5ab53441ed570))
* simplify steps 12-15 ([09e60a5](https://github.com/antropos17/Aegis/commit/09e60a54c34ffe9c1ecc9c9bbd596a7b340328a5))
* split 4 large files into focused modules ([578c490](https://github.com/antropos17/Aegis/commit/578c49096a7f907d1a4368c3663aa36d6ee08048))
* split 4 large files into focused modules ([d6fccff](https://github.com/antropos17/Aegis/commit/d6fccff24048dad643fd3d620d6b090e4e253e92)), closes [#3](https://github.com/antropos17/Aegis/issues/3)


### Documentation

* add AGENTS.md for AI agent contributors ([4fa07f1](https://github.com/antropos17/Aegis/commit/4fa07f14b7a959e7f72c6bd63129b9779ad7b4f6))
* add animated demo GIF to README ([#34](https://github.com/antropos17/Aegis/issues/34)) ([dc8c97a](https://github.com/antropos17/Aegis/commit/dc8c97acbb0d26a73300fa875ed34567f2cf5ad0))
* add CHANGELOG.md (Keep a Changelog format) ([220596e](https://github.com/antropos17/Aegis/commit/220596efbf3810a7d1ab8193f3a4206bdb8836b6))
* add CI badge to README ([8c1b8ef](https://github.com/antropos17/Aegis/commit/8c1b8ef10cfa3d3a4349d859e4199db833c6e6e2))
* add competitor comparison table ([cf452dd](https://github.com/antropos17/Aegis/commit/cf452dd72814a82cba5018145ad3ce8093333bf2))
* add development guide with tech stack best practices ([988c48d](https://github.com/antropos17/Aegis/commit/988c48d32295dda9588167cd0fc09a22cbe22658))
* add ROADMAP.md with master plan ([df67dee](https://github.com/antropos17/Aegis/commit/df67dee5d46b5eba9a910f67757a615de14a1270))
* add SUPPORT.md, label good-first-issues ([b4d1d85](https://github.com/antropos17/Aegis/commit/b4d1d85ea0046183cd7593e118d08e561ee3cf36))
* add test groups breakdown table to README ([0093b1c](https://github.com/antropos17/Aegis/commit/0093b1c2d43b88b6a4495763a734042ec4aa8858))
* add travisbreaks to contributors, update agent count to 106 ([e8ccaf0](https://github.com/antropos17/Aegis/commit/e8ccaf0645785830d33d4608f8850da01589c942))
* add trimmed demo GIF for README ([7c08bea](https://github.com/antropos17/Aegis/commit/7c08bea219f1cb8821a3f1aee54984724e46b3e7))
* add trimmed demo GIF to README ([#34](https://github.com/antropos17/Aegis/issues/34)) ([138da08](https://github.com/antropos17/Aegis/commit/138da08eebadc109ff0ce30cd30156ae582451ec))
* add UI screenshots for Activity, Rules, Reports, Settings ([d934722](https://github.com/antropos17/Aegis/commit/d9347227b1a580a9746a72fac55efb685ceb6522))
* add UI screenshots for all tabs ([#34](https://github.com/antropos17/Aegis/issues/34)) ([7214196](https://github.com/antropos17/Aegis/commit/72141961670a6a4b05d1f985c942d45af09b83b0))
* add UI screenshots to README ([419a386](https://github.com/antropos17/Aegis/commit/419a3863fac5e2a382e51f2b7431a0dff3b76f2e))
* bump supported version to 0.3.x in SECURITY.md ([40e3f32](https://github.com/antropos17/Aegis/commit/40e3f323740e20083d71e3b37a867431dd9bc07c))
* fix all placeholders, outdated info, and garbled UTF-8 for public launch ([28bce5a](https://github.com/antropos17/Aegis/commit/28bce5ac74be18f1290d4f77624f7d52c70dbd02))
* fix case-sensitive dir name in CONTRIBUTING.md ([9f36bb2](https://github.com/antropos17/Aegis/commit/9f36bb26a97e9008ff480db20acf0d83ba25b43a))
* fix stack description — Svelte 5, not vanilla JS ([0fc5ca2](https://github.com/antropos17/Aegis/commit/0fc5ca2c5dd0d5f264bc6d1c31219e8b86e858af))
* polish README for public launch ([f07d79e](https://github.com/antropos17/Aegis/commit/f07d79ec2520470b91dfa4cff78ea767bce9e123))
* polish README, fresh screenshots, update contributors and changelog ([1470407](https://github.com/antropos17/Aegis/commit/1470407d649914a5acad0d65c3a4cb8e1cf8cabe))
* pre-release update all documentation for v0.3.1-alpha ([bb4a8e1](https://github.com/antropos17/Aegis/commit/bb4a8e1829c0f96a639f5cd7b4a51da7875a95f4))
* README download section + rebuild installer with radar fix ([d948897](https://github.com/antropos17/Aegis/commit/d9488977dfc559d7b51505950c448b37523ff8a6))
* README, CONTRIBUTING, SECURITY, ARCHITECTURE — Independent AI Oversight Layer ([e276229](https://github.com/antropos17/Aegis/commit/e276229d2aaa6bf64729d6a42a57863ef015a3a6))
* README, CONTRIBUTING, SECURITY, ARCHITECTURE for open-source launch ([7df67c2](https://github.com/antropos17/Aegis/commit/7df67c26c1ed3527f285d4872f40ee1a338a9e8b))
* update AGENTS.md — 106 agent signatures ([713ba5a](https://github.com/antropos17/Aegis/commit/713ba5aec9a708d9ef7828238d26d00f28a27460))
* update AGENTS.md + CLAUDE.md for llm-runtime-detector, cli.js, 98 agents ([b2b7805](https://github.com/antropos17/Aegis/commit/b2b78055c6f17d9adca2de025f440d4155545a14))
* update ARCHITECTURE.md — 106 agents, 49 IPC channels, add toast store ([e0cdb8b](https://github.com/antropos17/Aegis/commit/e0cdb8bf7692b49b8ce1cb0f762733390a8bc448))
* update ARCHITECTURE.md to match Svelte codebase and current features ([4506a51](https://github.com/antropos17/Aegis/commit/4506a514380119adad8d4253a2613e81885dfe69))
* update audit docs — add resolution status tables for v0.3.0-alpha ([822104e](https://github.com/antropos17/Aegis/commit/822104ed2ef493277fed8859a7434f0d7e796526))
* update CHANGELOG.md — add Unreleased section, fix counts to 106 agents 436 tests ([2bf6267](https://github.com/antropos17/Aegis/commit/2bf62678cdcc84634d53fa10407f76dc1fc1035b))
* update CLAUDE.md — 106 agents, 429 tests ([964fd8d](https://github.com/antropos17/Aegis/commit/964fd8dc11c86aba02a4dd8322428209ad22503d))
* update CLAUDE.md — 436 tests, 19 modules, 32 components, 39 IPC channels ([c608122](https://github.com/antropos17/Aegis/commit/c6081224cda34e09b7e1516bfba1910127d8a0e2))
* update memory-bank notes ([708cfb2](https://github.com/antropos17/Aegis/commit/708cfb2489613a7f9b9a24fa6e9b4d31cdc7053b))
* update progress after github push ([326b6dd](https://github.com/antropos17/Aegis/commit/326b6dda565bcc053907a85bae633d9d359d1e27))
* update README for v0.2.0-alpha Svelte stack ([447f9d0](https://github.com/antropos17/Aegis/commit/447f9d073b3fda6f8f77d1cdeceebb8fb315e08c))
* update README.md — 106 agents, 436 tests, fix template links, add demo mode ([c3d7e7d](https://github.com/antropos17/Aegis/commit/c3d7e7dd5edfc69504c5aad501aa042fd5b0f1dc))
* update screenshot for launch ([df1b352](https://github.com/antropos17/Aegis/commit/df1b352ef16e8ccf1a19b65863b7d95a3cab0db8))
* update test counts and changelog for EPERM handling ([ff66877](https://github.com/antropos17/Aegis/commit/ff66877dd51df3258d5505a592ab50bbe682ca6e))
* update test counts and changelog for IPC batching ([823db91](https://github.com/antropos17/Aegis/commit/823db91b6efe9a9480db608729b0516c1b664550))
* update test counts and changelog for startup perf fix ([8c384a1](https://github.com/antropos17/Aegis/commit/8c384a12dfe0da8e2aa20de8e7dc3024e198e05a))

## [0.3.0-alpha] - 2026-02-28

### Added
- Multi-dimensional anomaly scoring (4 axes: Network, FileSystem, Process, Baseline)
- Local LLM runtime detection (Ollama localhost:11434, LM Studio localhost:1234)
- CLI interface with JSON output (--scan-json, --version, --help)
- 106 agent signatures including local-llm-runtime category
- 408 tests across 25 test files (up from 130/12)
- Dynamic version display in Footer via IPC
- Contributors section in README with avatars
- Trust signal badges, Table of Contents, navigation bar
- "What AEGIS Does / Does NOT Do" section
- "Building from Source" section
- Star History chart
- CODEOWNERS file
- FUNDING.yml

### Changed
- README completely rewritten following open-source best practices
- All badges unified to flat-square style
- Screenshots moved from screenshots/ to docs/screenshots/

### Fixed
- Hardcoded version in Footer.svelte → dynamic IPC-based
- Agent count: 94 → 98 across all files
- Test count: 130/12 → 408/23
- Removed completed items from Roadmap (electron-builder, Mac/Linux, local LLMs)

## [0.2.0-alpha] - 2026-02-24

### Added
- Full Svelte 5 + Vite 7 rewrite with `$state`/`$derived`/`$effect` runes replacing vanilla JS renderer
- IPC bridge as Svelte reactive stores (`ipc.js`, `risk.js`, `theme.js`)
- 4-tab navigation: Shield, Activity, Rules, Reports
- Canvas radar with agent dots, sweep arm, connection lines at 60fps
- Risk scoring derived store with weighted time-decay model and trust grades (A+ through F)
- Agent card expandable details with sparklines, session duration, parent chain, and action tabs
- SVG horizontal timeline in Shield tab (last 100 events as color-coded dots)
- Network panel with Feed/Network toggle in Activity tab
- Activity feed process grouping with expandable details
- Clickable file paths (reveal in explorer) and copyable network addresses
- AI agent config file protection for 27 agent config directories (Hudson Rock threat vector)
- Behavioral anomaly detection with baseline deviation alerts (5 weighted factors, 0-100 scoring)
- AI-powered threat analysis via Anthropic API (per-agent and full session analysis)
- Real-time timeline, dashboard metrics, persistent JSONL audit logging with daily rotation
- Container/VM and local LLM detection expanding agent database from 88 to 95 agents
- Settings modal with export/import config buttons
- CSP header and network connections store cap (500 max)
- Protection presets (Paranoid/Strict/Balanced/Developer) and per-agent permissions grid
- Agent Database Manager with custom add/edit/delete and import/export
- Reports tab with aggregate stat cards, JSON/CSV/HTML export, and audit log viewer
- Printable HTML threat reports
- GitHub Actions CI/CD lint + build workflow
- electron-builder config for Windows NSIS installer with procedural shield icon
- macOS build compatibility
- GitHub issue templates, PR template, CODE_OF_CONDUCT
- Responsive min-width and electron window constraints
- Tab transitions and micro-interactions
- M3 design tokens with neumorphic glassmorphism (Plus Jakarta Sans + DM Sans + DM Mono)
- UI screenshots added to README for all tabs
- README, CONTRIBUTING, SECURITY, ARCHITECTURE docs for open-source launch
- CI badge in README

### Fixed
- Risk scoring rebalance — self-access exemption, dedup, diminishing returns
- Radar canvas visibility — increased grid/label/sweep opacity for dark theme
- Radar centering and light theme visibility
- Black screen in packaged exe (CSP + path fix)
- Threat analysis JSON parsing and robust JSON extraction
- Table header overlap in threat analysis view
- `sendToRenderer` crash on shutdown
- Hardcoded `#fff` colors in 4 Svelte components breaking dark theme
- Removed WSL from agent DB, added event dedup (30s window)
- `icon.ico` to `icon.png` for electron-builder NSIS packaging
- Lazy init settings/baselines path — resolved `app.getPath` crash on startup
- Unset `ELECTRON_RUN_AS_NODE` in start script for IDE terminal compatibility
- Dev server port fixed to 5174
- Nested ternary in Header, dead import in Footer
- Duplicate/wrong author name in package metadata
- CI YAML syntax error in lint step
- 10 UI bugs resolved from full audit pass

### Changed
- Complete UI rewrite from vanilla JS to Svelte 5 component architecture (22 components)
- Premium dark minimal redesign with glassmorphism panels, blur, translucent surfaces
- Header compact redesign with shield score, agent/file counts, theme toggle
- Footer merged with system stats (version, uptime, MEM/HEAP/SCAN)
- Agent card compact redesign with trust bars and grouped-by-name display
- Shield tab bento grid layout
- Activity tab compact feed with network panel merged
- Rules tab visual polish with presets/permissions/database sections
- Extracted IPC handlers from main.js into dedicated modules
- Renamed `app.html` to `index.html` and updated Vite config
- Removed legacy vanilla JS renderer and old CSS
- Cleaned config-manager.js and aligned all components to M3 tokens

## [0.1.0-alpha] - 2026-02-15

### Added
- Initial release — AI Agent Privacy Shield for Windows
- AI agent process detection via `tasklist /FO CSV` with pattern matching
- File monitoring via chokidar for sensitive directories (`.ssh`, `.aws`, `.gnupg`, `.kube`, `.docker`, `.azure`, `.env*`)
- Handle-based file scanning via PowerShell for per-process file attribution
- Network monitoring via `Get-NetTCPConnection` with DNS reverse lookup
- Sensitive file classification against 70+ rules
- Per-agent risk scoring with time-decay model
- System tray with procedural shield icon and native notifications
- Dark mode dashboard with real-time agent monitoring
- Process control (Kill/Suspend/Resume per agent)
- Settings persistence via JSON in Electron userData directory
- Secure IPC bridge via contextBridge with context isolation
