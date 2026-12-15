# Alerts, review and permissions

AEGIS observes file activity after the operating system reports it. A sensitive
observation merits a closer look. It cannot establish that a file was read or
that an agent was malicious. A `holding` event means the process held a file
handle at the time of the scan.

## Alerts in the desktop

The system-tray notification is optional and controlled by **Settings →
Monitoring → Notifications**. AEGIS can group a scan batch into one native
notification and limits attempts to one every 30 seconds. Later native popups
may be throttled while their observations remain in the audit path. It labels
an inferred source as inferred and an unknown source as unknown. Failure or
lack of native notification support does not stop the file-event audit path;
successful return from the native
API does not prove the operating system displayed the notification.

The desktop also shows an in-app notification for new sensitive observations.
It can group several files in one notice. Hover over the notice or focus its
controls to keep it visible. After the pointer and keyboard focus leave, the
eight-second timer restarts. Dismissing the notice leaves the review list intact.
The initial snapshot and saved summaries load without replaying old popups.

## Review an alert

1. Choose **Review** on a notice or select the **Alerts** bell at the bottom
   right. The number on the bell counts entries that still need review.
2. Choose **Needs review** or **All received**. Press `Ctrl+F` and enter part
   of a file name, path or agent name. Search uses the information available in
   each entry. Press `Esc` to clear the search, then again to close the panel.
3. Check the source label. **Observed owner** indicates confirmed attribution.
   **Possible source** indicates an inference. **Source unverified** means
   AEGIS could not identify the source. For a live observation, select
   **Open evidence** to inspect the captured event.
4. Choose **Mark reviewed** to remove the entry from the pending list. To undo
   it, open **All received** and select **Return to review**.

[![Simulated alerts filtered by agent name](screenshots/07-alerts.png)](screenshots/07-alerts.png)

**Open process controls** is available only when a confirmed event uniquely
matches a live process with a fresh OS identity witness. Opening the panel
performs no process action.

## What survives a restart

The review list holds up to 100 observations, newest first. For eligible events
with a stable event ID, the desktop keeps a local journal of up to 100 summaries
for up to 30 days. A summary includes the file name, time, action, agent,
attribution and review state. It omits the full path and file contents.
A saved summary alone cannot open live evidence or process controls.

A **Reviewed this session** label means the change is temporary. If saving
fails, the panel reports the error so you can retry. The audit log has its own
[retention and delivery rules](AUDIT-COUNTERS.md).

## What a decision changes

Saved agent `allow`, `monitor` and `block` preferences do not enforce file or
network access. AEGIS does not move, isolate or restore files when an alert is
reviewed. The process controls can suspend, resume or stop a currently verified
process identity, but they are separate manual actions and cannot undo an access
already observed.

Opt-in [selected-action policies](ACTION-EXECUTION.md) enforce exact routed
launches. `ask` uses a fresh terminal confirmation for one bound attempt; `deny`
does not launch. The desktop alert list does not grant approval to that route.
Other agent actions and ordinary file or network activity are outside it.
