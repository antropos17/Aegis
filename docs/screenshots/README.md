# Explore AEGIS

[Try the demo](https://antropos17.github.io/Aegis/) · [Run from source](../../README.md#from-source) · [Read the desktop guide](../OBSERVATORY-GUIDED-WORKFLOWS.md)

Select any image to open it at full size. All examples use simulated data.
The [Windows beta](https://github.com/antropos17/Aegis/releases/tag/aegis-v0.27.0-beta) includes this interface. The screenshots
come from the simulated preview described [below](#capture-details).

## Follow a file event

[![Monitoring with the activity timeline and recent file events](01-monitoring.png)](01-monitoring.png)

Choose **Codex**, enable **Sensitive** and search for `.env`. Then use the bell
in the lower right to look up the same agent in **Alerts**. The time window
limits recent activity. Alerts has its own [review history](../ALERTS-AND-PERMISSIONS.md#what-survives-a-restart).

| Recent events | Alerts |
| --- | --- |
| [![Activity filtered to sensitive Codex events matching .env](08-activity.png)](08-activity.png) | [![Alerts matching Codex with possible sources and file paths](07-alerts.png)](07-alerts.png) |

<a id="start-here"></a>

## Explore the workspaces

| Inspect activity | Review and configure |
| --- | --- |
| [![Agents with process, risk and resource columns](02-agents.png)](02-agents.png) **Agents** · Open the processes behind a product. | [![Local security options for reviewing a project](04-local-security.png)](04-local-security.png) **Local security** · [Review a project or skill](../LOCAL-SECURITY-UI.md). |
| [![Events grouped by resource](03-events.png)](03-events.png) **Events** · Compare file paths and attribution. | [![Action control setup and supported routes](05-action-control.png)](05-action-control.png) **Action control** · [Check a selected route](../ACTION-COVERAGE-UI.md). |
| [![Start here with shortcuts to common tasks](../images/observatory-guide.png)](../images/observatory-guide.png) **Start here** · Find a task or workspace. | [![Settings with theme, animation and language controls](06-settings.png)](06-settings.png) **Settings** · Choose your preferred language, theme and motion. |

## Capture details

Captured on 15 December 2026 using [Observatory at 7d9935cb](https://github.com/antropos17/Aegis/tree/7d9935cb684a8d36be53e934f0f60acbb414e33a)
and the [capture script and layout at 6a1c861c](https://github.com/antropos17/Aegis/tree/6a1c861c3e440061c24b14b52a0b126af9d45cd1).
The preview runs the shared desktop interface against an isolated simulated host.
The [capture receipt](capture-2026-12-15.json) records the image dimensions,
file sizes and SHA-256 checksums.

To refresh the images and [social preview](../social-preview.png), run
`npm ci` and then `node scripts/capture-screenshots.mjs` from the repository root.
The script dismisses popups, applies the example filters and checks that images
load. Times and activity bins depend on capture time. GitHub manages the
repository's social preview selection separately.
