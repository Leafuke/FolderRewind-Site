---
sidebar_position: 2
title: "Five-Minute Quick Start: Complete the First Server Backup"
description: Use MineBackup CLI to go from a Manifest to Backup, History, Verify, and a Restore dry-run
reviewed_baseline: "minebackup-1.17.0"
---

# Five-Minute Quick Start: Complete the First Server Backup

Use MineBackup 1.17.0 to back up a **closed test world**. Start with a separate profile, a copy of the save and an empty backup folder. Keep the server offline and pause jobs that write to this world. Verify one archive and preview a restore of that same file. This exercise ends before any files are restored.

## Step 1: Install the CLI

Download and verify the Windows or Linux CLI package in the [platform table](../platform-support.md). The commands below use Bash. On Windows, follow the [PowerShell example](./windows-task-scheduler.md) to set variables and join each multi-line command into a single line.

Set the absolute profile path in your shell:

```bash
PROFILE=/var/lib/minebackup/server
```

Windows PowerShell can use:

```powershell
$CLI = 'C:\Program Files\MineBackup CLI\minebackup-cli.exe'
$profileRoot = 'D:\MineBackup\server-profile'
```

The Bash examples assume `minebackup-cli` is on PATH. In PowerShell, start commands with `& $CLI` and use `$profileRoot` instead of `"$PROFILE"`. Omit Bash `read` commands and trailing backslashes. A PowerShell exercise follows the checklist.

## Step 2: Choose a Profile

`Profile ≠ Minecraft world directory`. A Profile is the root where MineBackup keeps its configuration, history, logs, and runtime state. A typical layout is:

```text
config/
data/
logs/
runtime/
tools/
```

`--data-dir` must point to the complete Profile root, not the `config/` subdirectory. It should not point directly to `saveRoot` or a Minecraft world.

## Step 3: Generate a Manifest

Have the CLI create the official template first, then edit the save root, backup root, and worlds:

```bash
minebackup-cli --json profile init --output server.json
```

Check 7-Zip before applying the manifest. If the CLI cannot find it, set `configs[].archive.tool` to the absolute path of your 7-Zip executable, then run validation and `doctor` again. The Windows CLI ZIP for 1.17.0 does not include the executable.

Choose how to edit the manifest.

- **Edit locally.** Use the [one-world example](./profile-manifest.md#one-world) and keep your own UUIDs. When you edit `worlds[].path`, update `worldPath` in any job that refers to it.
- **Ask for help with fields.** Keep the original locally, share only [redacted excerpts](./ai-assisted-config.md) and fill in real paths on your computer.

## Step 4: Validate and apply in order

Validate the Manifest itself:

```bash
minebackup-cli --json profile validate --file server.json
```

Compare it with the current Profile:

```bash
minebackup-cli --data-dir "$PROFILE" --json \
  profile diff --file server.json
```

Run a dry-run that does not write configuration:

```bash
minebackup-cli --data-dir "$PROFILE" --json \
  profile apply --file server.json --dry-run
```

Apply only after the diff is what you expect:

```bash
minebackup-cli --data-dir "$PROFILE" --json \
  profile apply --file server.json
```

Do not add `--prune --confirm-prune` to the initial setup; it explicitly removes undeclared Configs and Jobs.

## Step 5: Run doctor

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

Find the intended configuration and world in `data.paths`. Check that `saveRootReady`, `backupRootWritable`, `exists` and `coldRestoreReady` are all `true` for that target and that 7-Zip is available. An occupied world may produce only a warning even when the command succeeds. If `occupied` is `true` or `coldRestoreReady` is `false`, save and exit the game, stop the server normally and repeat `doctor`. [Troubleshoot](./troubleshooting.md) before continuing if the check still fails.

## Step 6: Find the Config and World, then run the first Backup

Do not guess a Config ID or a displayed world name. Inspect the actual ID and canonical relative path:

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
read -r -p 'configId: ' CONFIG
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
read -r -p 'world path: ' WORLD
```

At the prompts, enter the `configId` from `config list` and the world’s `path` from `world list`, for example `world`. The latter is relative to `saveRoot`. Confirm that `exists` is `true` for the right world before backing up.

```bash
minebackup-cli --data-dir "$PROFILE" --json backup \
  --config "$CONFIG" --world "$WORLD" --comment "first-test"
```

## Step 7: Confirm History

```bash
minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
```

In `data.history`, find this run by time and the comment `first-test`. Check that the archive exists locally and note its exact `backupFile`, including the extension. If only older records appear, check the backup result first.

## Step 8: Verify

Enter the selected record’s `backupFile`. Keep the same terminal and variables for the remaining steps.

```bash
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
```

Each use of `--latest` selects the newest record with a file still on disk. A new backup or cleanup can change that selection. If verification fails, check the archives and metadata before attempting a restore.

## Step 9: Restore dry-run

**The world must be idle even for a preview.** Save and exit, stop the server and close any program using the world. Check again.

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

Continue only if `coldRestoreReady` is `true` for the target world. A dry run checks the plan and archives without replacing the world folder.

```bash
minebackup-cli --data-dir "$PROFILE" --json restore \
  --config "$CONFIG" --world "$WORLD" \
  --backup "$ARCHIVE" --mode clean --dry-run
```

Check the filename in `data.selectedBackup`, the full path in `targetWorld`, the dependencies in `archiveChain` and the `mode`. This example uses `clean`. If cleanup renames the file, the archive is replaced or the plan changes, select and verify it again.

**End the first exercise here.** Leave out `--confirm`. Read [restore modes and confirmation](./backup-restore.md) before writing anything back.

## Completion checklist

```text
✅ Profile applied
✅ doctor passed
✅ Backup succeeded
✅ History is visible
✅ Verify succeeded
✅ Restore dry-run succeeded
```

If any command returns an error, treat the CLI JSON, exit code, and `doctor` output as authoritative. Keep the raw output instead of guessing a path or deleting the Profile.

## PowerShell exercise for Windows {/* #powershell */}

Use these commands in place of steps 6–9. First follow the [Task Scheduler PowerShell example](./windows-task-scheduler.md) to compare, apply and check your configuration. Keep the test world closed and confirm `coldRestoreReady=true`. Run one command at a time and stop on any error.

```powershell
& $CLI --data-dir $profileRoot --json config list
$configId = Read-Host 'configId'
& $CLI --data-dir $profileRoot --json world list --config $configId
$world = Read-Host 'world path'
```

Check the configuration and world path. After backup, enter the `backupFile` shown for that record.

```powershell
& $CLI --data-dir $profileRoot --json backup --config $configId --world $world --comment 'first-test'
& $CLI --data-dir $profileRoot --json history list --config $configId --world $world
$archive = Read-Host 'backupFile'
& $CLI --data-dir $profileRoot --json verify --config $configId --world $world --backup $archive
& $CLI --data-dir $profileRoot --json --no-network doctor
```

Once verification succeeds and the world is still idle, preview the same archive. Check the destination, file, dependencies and mode as in step 9.

```powershell
& $CLI --data-dir $profileRoot --json restore --config $configId --world $world --backup $archive --mode clean --dry-run
```
