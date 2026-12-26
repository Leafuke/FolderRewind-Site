---
sidebar_position: 5
title: Backup, History, Verify, and Restore
description: Use MineBackup CLI for Backup, History, Verify, Restore dry-runs, and cold restores
reviewed_baseline: "minebackup-1.17.0"
---

# Backup, History, Verify, and Restore

Use the Bash variable `PROFILE` from the [quick start](./quick-start.md), set to the absolute path of your MineBackup 1.17.0 profile. To recover an existing backup, skip the new backup in step 3 and choose the record in step 4.

```text
Select the configuration and world → Back up if needed → Choose an archive in history
→ Close the world and check for open files → Verify the selected file → Preview the restore
→ Perform a real restore only after separate confirmation
```

## 1. Find the Config

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
read -r -p 'configId: ' CONFIG
```

Record the `configId` you will use. Do not guess it from the Manifest name, array order, or a screenshot; use the canonical UUID returned by the CLI.

## 2. Find the World

```bash
minebackup-cli --data-dir "$PROFILE" --json world list \
  --config "$CONFIG"
read -r -p 'world path: ' WORLD
```

Record the relative path returned by the CLI. `--world` accepts the canonical relative path from the Config, such as `world` or `world_nether`; it does not accept a display name, numeric index, or absolute path.

## 3. Run Backup

```bash
minebackup-cli --data-dir "$PROFILE" --json backup \
  --config "$CONFIG" --world "$WORLD" \
  --comment "before upgrade"
```

Direct backups and job steps detect changes, apply retention rules and update history. `--no-network` disables KnotLink and subsequent cloud operations. For a live world, check for warnings about an uncoordinated backup. If necessary, stop the server normally and repeat the backup.

## 4. Inspect History

```bash
minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
```

Check the time, world and comment in `data.history`. Choose a local Full backup or a Smart backup with all dependencies. Note its `backupFile`. When [moving machines](../data-and-migration.md), bring the Full archive, required increments and `_metadata`.

## 5. Verify the selected archive {/* #5-verify-the-latest-archive */}

For a restore rehearsal, shut down the server normally, run `minebackup-cli --data-dir "$PROFILE" --json --no-network doctor` and check `coldRestoreReady=true` for this world.

Enter the selected record’s `backupFile`. Keep the same terminal and variables for the remaining steps.

```bash
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
```

Each use of `--latest` selects the newest record with a file still on disk. A new backup or cleanup can change that selection. If verification fails, check the archives and metadata before attempting a restore.

## 6. Restore dry-run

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

End your first exercise here.

### `clean` and `overwrite`

- **`clean`** builds a fresh tree from the archive chain, applies the preservation rules, and verifies it before replacing the idle world.
- **`overwrite`** first copies the current tree, applies the archive chain to the copy, then verifies and installs the result. Current-only files outside the archive can remain.

Neither mode bypasses world-occupancy protection. A normal CLI restore is a cold restore: stop the Minecraft server and any process holding the world, then run `doctor` and confirm `coldRestoreReady=true`.

## 7. Real Restore: a separate high-risk operation

:::warning A real restore writes to the world

The next command replaces the target world. With `clean`, current files outside the archive are removed unless preservation rules cover them. Keep an independent copy, pause scheduled jobs, stop the server normally and check `coldRestoreReady=true`. Verify and preview the chosen file. Check `backupBefore`, the target and the chain. If you choose `overwrite`, repeat the preview in that mode first.

:::

Once the administrator confirms the same file, path, chain and mode, reuse `ARCHIVE`. This command performs the real `clean` restore.

```bash
minebackup-cli --data-dir "$PROFILE" --json restore \
  --config "$CONFIG" --world "$WORLD" \
  --backup "$ARCHIVE" --mode clean --confirm
```

When `restore.backupBefore` is enabled, the actual restore performs a safety backup first. Do not put `--confirm` into the initial setup script, and do not use it to bypass `coldRestoreReady=false`.

After success, open the test world and check key builds and player positions. On failure, keep the diagnostics and recovery folders. Inspect `rollbackAttempted` and `rollbackSucceeded`. If the rollback outcome is uncertain, keep the server offline and avoid further writes.

## `coldRestoreReady` and `serve`

`doctor` reports whether the world exists and is in use. `coldRestoreReady=true` applies only at the time of the check. Still verify the selected record and destination. If the world reopens, shut it down and check again.

With KnotLink enabled, `serve` can coordinate an [in-game restore](../knotlink-integration.md) with the game component. Ordinary CLI restores still require an idle world. Finish this backup and preview exercise before [deploying the service](./serve.md).

## What to preserve when something fails

Keep these artifacts instead of deleting the Profile, History, or archives:

- the raw JSON envelope and process exit code;
- `doctor` output, especially `coldRestoreReady`, 7-Zip, and path diagnostics;
- archive paths and chain information from `history list`;
- the corresponding time range in the Profile `logs/` directory.

Then use [CLI troubleshooting](/en/docs/guides/minebackup-v1/cli/troubleshooting) to work from scheduler → CLI → Job → Config → World → archive.

## Preview local cleanup {/* #retention */}

Set `CONFIG` to the ID from `config list` and `WORLD` to a relative path from `world list`. Use the same absolute profile path throughout.

```bash
minebackup-cli --data-dir "$PROFILE" --json retention run --config "$CONFIG" --world "$WORLD" --dry-run
minebackup-cli --data-dir "$PROFILE" --json retention status --config "$CONFIG"
```

The first command previews eligible archives. The second reads the latest report. Its `data.sources` contains the verified restore points and actual reclamation results for each source. If dependencies prevent removal, add `--compact` to the preview to estimate the cost of rewriting the chain. Replace `--dry-run` with `--confirm` when ready to apply the plan. History reflects any new archive filenames.
