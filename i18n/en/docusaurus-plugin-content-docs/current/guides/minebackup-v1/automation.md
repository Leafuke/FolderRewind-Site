---
sidebar_position: 10
title: "Automatic backups and system scheduling"
description: "Set up desktop interval or exit-triggered backups, or run a server job with an operating-system scheduler and check the resulting history."
reviewed_baseline: "minebackup-1.17.0"
---

# Automatic backups and system scheduling

Back up the target world manually first. Check that the world and archive in history are the ones you intend to automate.

<span id="automatic-triggers-in-a-normal-configuration" />

## Desktop backups {/* #desktop */}

Select the world and choose **Auto Backup** to set an interval. Enable exit detection in the world’s backup configuration if you want a backup after the game closes. Keep MineBackup running and check the time and result in history.

<span id="unified-task-system" />

<span id="triggers" />

<span id="sequential-and-parallel-execution" />

## Schedule a job on a server {/* #server */}

Use a [job](./cli/jobs.md) to group the steps. To back up a world before running an external program, put the two steps in successive stages. Set the timer in [systemd](./cli/linux-systemd.md) or [Windows Task Scheduler](./cli/windows-task-scheduler.md). For an older workflow, see [Special Config migration](./special-mode.md).

<span id="before-enabling-long-running-automation" />

## Check an unattended run {/* #check */}

Check the profile path, tool permissions, and backup destination under the scheduling account. Check the exit code after a manual run, then inspect history and logs for the first scheduled run. When skipping unchanged worlds is enabled, the result distinguishes an unchanged world from a failed backup.

For example, if the 8 pm backup has no new archive, check whether the task ran. With `no_changes` and skipping unchanged files enabled, check the last usable record in history. If there is no run, inspect the scheduler’s last run time, account and profile. For a failure, check the [log](./logging-and-diagnostics.md) before retrying.
