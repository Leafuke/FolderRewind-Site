---
sidebar_position: 11
title: "Replace a legacy Special Config with a job"
description: "Translate a legacy Special Config into a job, map each world and process, test the execution order, and schedule it under the server account."
reviewed_baseline: "minebackup-1.17.0"
---

# Replace a legacy Special Config with a job

MineBackup leaves legacy Special Config data in place. It no longer runs these workflows or converts them automatically. To recreate one, first record its targets, execution order, and schedule.

<span id="core-switches" />

<span id="task-types" />

<span id="backup" />

<span id="command" />

<span id="script" />

<span id="execution-order" />

## Map the old tasks to steps {/* #steps */}

| Old task | Job equivalent |
| --- | --- |
| Back up a world | Use a Backup step with its ConfigId and relative world path. Find them with `config list` and `world list`. |
| Run an external program | Use a Process step with an executable and argument array. Review old command strings or scripts individually. Specify a shell explicitly when required. |
| Run a command after the backup | Put the command in the next stage. Stages run in sequence. Steps in the same stage can run concurrently. |

For an old 10 pm schedule that backed up `world` and then ran a reporting program, create [one job](./cli/jobs.md) with two stages. Stage 1 backs up `world`. Stage 2 runs the report and is skipped if stage 1 fails. Put the daily 10 pm trigger in the system scheduler only.

<span id="recommended-setup" />

<span id="common-failures" />

## Test before scheduling {/* #schedule */}

[Validate and apply the manifest](./cli/profile-manifest.md). Run `job show` and `job run` under the account that will run the schedule, then check backup history and each step’s result. Have a [systemd timer](./cli/linux-systemd.md) or [Windows Task Scheduler](./cli/windows-task-scheduler.md) call that same command with the absolute profile path. Start [`serve`](./cli/serve.md) if the server needs a persistent game listener.
