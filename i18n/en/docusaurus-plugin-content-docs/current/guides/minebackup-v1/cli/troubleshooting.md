---
sidebar_position: 11
title: CLI Troubleshooting
description: Diagnose MineBackup CLI issues by symptom, command, meaning, and next step
reviewed_baseline: "minebackup-1.17.0"
---

# CLI Troubleshooting

Diagnose in layers instead of deleting the Profile, History, or archives first:

```text
scheduler
→ CLI
→ Job
→ Config
→ World
→ archive
```

Keep the original JSON, stderr, exit code, `doctor` output and logs local. Share only [redacted examples](../logging-and-diagnostics.md). Use one Bash session for the commands below. Enter the absolute profile path first, then set only the variables you need from the lists.

```bash
read -r -p 'Profile path: ' PROFILE
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json job list
```

```bash
read -r -p 'configId: ' CONFIG
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
read -r -p 'world path: ' WORLD
read -r -p 'jobId: ' JOB_ID
```

Skip `JOB_ID` if there are no jobs. `ARCHIVE` comes from `history list` for the selected world. The sample JSON below shows only the relevant fields.

## `profile_busy`

**Symptom**: the command returns `profile_busy`, exit code `3`.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json serve status
minebackup-cli --data-dir "$PROFILE" --json doctor
```

**Example output** `{"code":"profile_busy"}`. The desktop app or another one-time command may hold the profile. A running `serve` normally handles forwarded commands from the same account.

Wait for active work to finish. Check the service account and profile path. Leave lock files in place and never stop a service mid-restore. [Check which process handles a command](./serve.md)

## `invalid_profile` / `migration_required`

**Symptom**: `profile validate`, `profile diff`, or `apply` returns `invalid_profile` or `migration_required`, usually exit code `5`.

**Check**:

```bash
minebackup-cli --json profile validate --file server.json
minebackup-cli --data-dir "$PROFILE" --json \
  profile diff --file server.json
```

**Meaning.** Check the indicated schema field, UUID, reference, or path. An imported configuration may still need local path binding.

**Next step**: follow the fields named in CLI diagnostics, preserve existing IDs and unknown fields, make the minimum change, and repeat validate → diff → apply dry-run → apply → doctor. Do not use prune to solve a schema error or mix legacy GUI/Special Config fields into a CLI Job.

## `target_not_found`

**Symptom**: the command returns `target_not_found`, exit code `4`; a Config, World, Job, or archive is commonly missing.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
minebackup-cli --data-dir "$PROFILE" --json job list
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

**Meaning**: the argument is not a canonical ID/relative path in the current Profile, or a file in the local archive chain is missing.

**Next step**: copy the actual values from `config list`, `world list`, and `job list`. Do not guess a display name, array index, or absolute world path. Check `saveRoot`, `backupRoot`, and the History record.

## `tool_unavailable`

**Symptom**: Backup, Verify, or Restore returns `tool_unavailable`, exit code `8`.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

**Meaning**: 7-Zip capability is unavailable, or rclone is unavailable/incomplete when cloud post-processing is enabled.

**Next step**: follow `doctor`’s distinction between the bundled tool, a user tool, format capability, and rclone. Confirm that the account running the CLI can execute the tool; with an empty `archive.tool`, let MineBackup discover its bundled tool. Never put a password or rclone secret in the Manifest.

## `backup_failed`

**Symptom**: Backup returns `backup_failed`, exit code `6`.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor

```

**Meaning**: the target, permissions, world occupancy, archive tool, disk space, or backup-chain stage failed; the precise cause is in diagnostics/logs.

**Next step**: Check source permissions, destination access, 7-Zip and history. Before retrying, confirm the original task ended. Try a [manual backup](./backup-restore.md) of a closed test world. Add the global `--no-network` option to isolate local writes. Preserve the old chain and avoid switching modes to hide the error.

## `verification_failed`

**Symptom**: Verify returns `verification_failed`, exit code `6`.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

**Meaning**: A dependency, metadata or archive test failed for the chosen backup.

**Next step**: Preserve the failed archive and logs. Recover missing Full or incremental archives and metadata. Verify the same file again. If dependencies cannot be recovered, choose another verified version. A new backup cannot repair the old chain. Leave `state.json` and history intact.

## `restore_failed`

**Symptom**: Restore returns `restore_failed`, exit code `7`, or the dry-run is rejected.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
minebackup-cli --data-dir "$PROFILE" --json history list --config "$CONFIG" --world "$WORLD"
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
```

If the world shows `{"occupied":true,"coldRestoreReady":false}`, shut the server down normally and check again. Preview only when `coldRestoreReady` is `true` and the selected archive passes verification.

```bash
minebackup-cli --data-dir "$PROFILE" --json restore \
  --config "$CONFIG" --world "$WORLD" \
  --backup "$ARCHIVE" --mode clean --dry-run
```

**Meaning**: A preview checks the archive chain, metadata, folder permissions and whether the world is idle. A real restore can also fail during replacement or rollback.

**Next step**: If a real restore failed, keep the server offline, preserve folders and logs and check `rollbackAttempted` and `rollbackSucceeded`. Stop writing if the outcome is uncertain. For a failed preview alone, fix paths, dependencies or open files and repeat verification and preview. Never use `--confirm` to fix a failed preview.

## `partial_success`

**Symptom**: a Job or network-mode Backup returns `partial_success`, exit code `10`.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json job show --job "$JOB_ID"

minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
```

**Example output** `{"code":"partial_success"}`. For instance, the backup succeeded locally but the upload failed. Verify the local archive and check the upload log. Avoid rerunning the whole job just to check its result.

**Next step**: inspect every diagnostic and confirm that every world has History and Verify. Do not treat partial success as a complete server backup, and do not add parallel Jobs until the failing layer is understood.

## `cancelled`

**Symptom**: the command returns `cancelled`, exit code `9`.

**Check**:

```bash
minebackup-cli --data-dir "$PROFILE" --json serve status
ls -lt -- "$PROFILE/logs"
```

With the [PowerShell variables](./windows-task-scheduler.md), use these commands instead.

```powershell
& $CLI --data-dir $profileRoot --json serve status
Get-ChildItem -LiteralPath (Join-Path $profileRoot 'logs')
```

**Meaning**: Ctrl+C, SIGTERM, Ctrl+Break, or `serve stop` requested cancellation. The CLI tries to let started backups, child process trees, and IPC/KnotLink work finish cancellation.

**Next step**: inspect the final envelope and logs, confirm the world/archive state before retrying, and check whether Serve still owns the Profile. Do not decide that cancellation succeeded by deleting temporary files.

## World is missing

Always use these three checks:

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

Check `saveRoot` → `worlds[].path` → actual directory permissions. `worlds[].path` is a relative path, not the display name.

## 7-Zip is unavailable

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

Confirm the account running the CLI, the bundled tool, archive format, and executable permissions. Do not rely only on the GUI Settings page, and do not infer tool availability from a successful `profile apply`.

## Serve will not start

```bash
minebackup-cli --data-dir "$PROFILE" --json serve status
minebackup-cli --data-dir "$PROFILE" --json doctor
```

Check:

- whether a GUI already owns the Profile;
- whether a normal CLI or another Serve is running;
- whether the user account is the same;
- local runtime socket/pipe permissions;
- the actual systemd service or Task Scheduler command and `--data-dir`.

Serve does not open a TCP/UDP management port; do not infer its state from a network port scan.

## A systemd timer does not create a backup

```bash
systemctl status minebackup-serve@server.service
systemctl status minebackup-backup@server.timer
systemctl list-timers 'minebackup-backup@*'
journalctl -u minebackup-backup@server.service
minebackup-cli --data-dir "$PROFILE" --json job show --job "$JOB_ID"
```

Trace scheduler → CLI → Job → Config → World → archive. If the manual `job run` fails, fix the CLI first; do not hide a Job error by changing the timer frequency.

## Restore is rejected

Check:

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

Focus on `coldRestoreReady`, world occupancy, and the archive chain. Stop the server and repeat the Restore dry-run; do not bypass world-occupancy protection or jump straight to `--confirm`.

If the symptom is not covered here, preserve the raw JSON, exit code, stderr, Profile logs, and `doctor` output, then return to [Commands, JSON, and exit codes](/en/docs/guides/minebackup-v1/cli/reference).

## Cleanup failed for a source

Inspect `retention status --config "$CONFIG"`. Look at the protection reason, available space, and recovery path for the affected source in `data.sources`. Waiting for a new Full can be normal. A requested cleanup failure returns exit code 6, a partial failure across sources returns 10, and cancellation returns 9. [Preview cleanup](./backup-restore.md#retention)
