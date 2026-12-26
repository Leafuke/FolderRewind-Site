---
sidebar_position: 17
title: "Legacy Windows services and server deployment"
description: "Identify services left by an old Windows installation, check their executable and arguments, and use the CLI and Task Scheduler for new backups."
reviewed_baseline: "minebackup-1.17.0"
---

# Legacy Windows services and server deployment

The old Windows Service Mode has been retired. For a new installation, use Task Scheduler to run a one-shot CLI job or to start `serve` for a persistent game listener.

<span id="what-the-current-release-supports" />

<span id="why-removal-is-guarded" />

## Identify the service {/* #identify */}

Inspect the executable path and arguments in Windows Services. Verify that the entry points at the old MineBackup executable with `--service`. A matching service name alone does not establish ownership.

<span id="recommended-cleanup-flow" />

<span id="if-cleanup-is-refused" />

## Switch the schedule {/* #retire */}

Keep a copy of the profile, history, and archives. Wait for any backup or restore to finish. Use the original installation’s management or uninstall procedure for a confirmed legacy service. If its path, publisher, or permissions are unclear, record the service properties for the administrator. Run the new job manually following [Windows Task Scheduler](./cli/windows-task-scheduler.md), check its target and result, then enable the schedule.

After switching, check **Last Run Result**, task history and the next run time in Task Scheduler. In the same profile, check the [CLI job](./cli/jobs.md) target and backup history. If the task ran without creating a file, [distinguish unchanged data from a failure](./automation.md#check).
