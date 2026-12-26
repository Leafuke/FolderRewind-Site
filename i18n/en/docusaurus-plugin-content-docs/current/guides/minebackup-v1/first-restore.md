---
sidebar_position: 6
title: Your First Restore
description: Safely rehearse history archives, restore methods, and fallback strategy in MineBackup
reviewed_baseline: "minebackup-1.17.0"
---

# Your First Restore

Perform the first restore in a test world or copy of the target directory. Restore changes the destination, and a running world may continue writing files. Do not use the only production save for the first drill.

Use the `Practice` world from [your first backup](./first-backup.md). Note the backup comment, place a distinctive block in the game, save and exit. Restoring the earlier version should remove that block.

## Standard flow

1. Confirm that the target world is closed, or explicitly use the hot-restore workflow.
2. Open history and select an archive known to exist.
3. Review its type, comment, timestamp, and local/cloud status.
4. Confirm the destination is the test world. Choose a mode below, check [preservation rules](./filters.md) and enable backup before restore, then confirm.
5. Wait for the task to finish and inspect the log and history.
6. Open the test world and verify important files and game state.

<span id="four-restore-methods" />

## Choose a restore method

| Method | Effect on the world |
| --- | --- |
| Clean | Builds the selected version from an empty directory and applies preservation rules. Current-only files outside those rules are removed. |
| Overwrite | Starts from a copy of the current world, then applies the selected chain. Extra current files outside the archive can remain. |
| Custom / Reverse | Advanced desktop options for selected files or older Smart chains. Check the selected scope and archives on a copy first. |

Both Clean and Overwrite stage and verify files on the destination filesystem before replacing the directory once the world is idle. If preparation fails, read the diagnostic and keep any recovery directories it identifies.

## Backup before restore

When `backupBefore` is enabled, MineBackup creates a safety backup of the current destination before applying the selected archive. Keep it enabled for production worlds, especially before Clean, Reverse, or custom restores.

If the world is still occupied, an ordinary restore may be blocked. Do not force-terminate the game merely to release files. Save and exit normally, or follow the coordinated flow in [Hot backup and snapshots](/en/docs/guides/minebackup-v1/hot-backup) and [game integration](/en/docs/guides/minebackup-v1/knotlink-integration).

<span id="partial-archive-safety" />

## Restore a Partial archive

A Partial created from selected paths or regions is independent of the normal Smart chain. Use Overwrite to retain other current regions. A Clean restore of a Partial requires additional confirmation and removes content outside the archive unless a preservation rule covers it. Ordinary CLI restore uses a local chain. Stop the server normally and check `doctor` first.

## Success criteria

- Important destination files match the selected point in time.
- The game can read the world without obvious leftover writes or corruption.
- History still shows the state before and after the restore.
- The pre-restore safety backup can be selected again if needed.

If the result is wrong, stop, restore the pre-restore backup, and then choose a more explicit archive or method. Do not repeatedly overwrite the same damaged target with several archives.
