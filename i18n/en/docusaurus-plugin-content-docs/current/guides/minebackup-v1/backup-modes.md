---
sidebar_position: 7
title: Backup Modes, Chain Integrity, and Safe Deletion
description: Full, Smart, and Overwrite modes and Smart-chain maintenance rules in MineBackup
reviewed_baseline: "minebackup-1.17.0"
---

# Backup Modes, Chain Integrity, and Safe Deletion

MineBackup’s configuration UI still exposes **Full, Smart, and Overwrite** backup modes. They determine how archives are created, how history grows, and which files are required during restore.

Per-operation choices made through the game mod apply only to that backup.

## Mode comparison

| Mode | Actual behavior | Strength | Cost |
| --- | --- | --- | --- |
| `Full` | Creates a new archive containing the current complete file state | Straightforward and has fewer restore dependencies | More storage and compression time |
| `Smart` | Uses a Full baseline, stores changes in Smart archives, and links them through metadata | Faster and smaller for frequent backups | Depends on the baseline, records, and chain order |
| `Overwrite` | Maintains an overwrite archive for the current state rather than accumulating the same history depth | Saves space and is simple for temporary synchronization | Fewer historical rollback points |

## How the Smart chain works

Smart backup requires an available Full baseline. Each Smart archive records:

- Which Full it is based on.
- Which Smart archive precedes it.
- Added, modified, deleted, and current complete file lists.
- The current chain state and last-backup information.

This data lives under `_metadata/<world>/` in `state.json` and `records/` below the backup root. Keeping only archive files while deleting metadata does not guarantee that a Smart archive can still be Clean-restored.

<span id="when-minebackup-creates-a-new-full" />

## When a new Full backup is needed

A Smart chain needs a usable Full baseline. Once the configured chain-length limit is reached, the next backup starts a new Full. If archives or metadata are missing, check the log and recover the needed files. A new Full gives future backups a starting point. Restoring an older version still requires its original chain.

<span id="important-parameters" />

## How retention counts versions

With a retention count of three, MineBackup looks for the three most recent verified local versions of each source. The report flags damaged versions and can count an earlier healthy version in their place. Important versions, the current baseline, and required archives are also kept, so more than three files may remain on disk. A normal `keepCount` of zero means unlimited. Overwrite retains the latest usable overwrite backup. `maxSmartBackupsPerFull` controls how many increments can follow a Full.

Suppose Monday’s Full is followed by Smart archives on Tuesday and Wednesday. All three are healthy. With a retention count of two, Tuesday and Wednesday still need Monday’s Full. You will see three files on disk. Keep the Monday archive in place.

## Smart safe deletion

Deleting a Smart or Full archive in the file manager can make history, files, and metadata disagree. The history page’s safe deletion handles the chain position:

- Important backups or important targets are not forcibly modified.
- A chain-tail archive can use ordinary deletion.
- A middle Smart archive may need to be extracted and merged, then promote the later target to a new Full.
- If a step fails, the operation should abort with the original data retained rather than silently deleting half the chain.

If you only want to hide one history item, choose “history only” deletion instead of deleting the local archive. For important worlds, verify history and restore after deletion.

## Recommendations

- New configurations and milestones: `Full`.
- High-frequency Minecraft saves: `Smart` with a sensible chain limit and safe deletion.
- Temporary synchronization or latest-state-only data: `Overwrite`.
- Switching modes: create and verify a manual Full, then observe the next two or three backups.

When starting over or recovering from a broken chain, return to Full. Do not repair Smart by manually copying, renaming, or deleting files.

## Preview and run cleanup

Open **Backup cleanup** in the configuration. Review the protected versions, eligible files, estimated new bytes and reclaimable space for each source. Manual compaction can turn eligible retained Smart versions into independent Full backups. By default it aims to free space. The latest report gives the actual byte counts and any new filenames. The desktop app and `serve` reclaim files in background batches. A successfully uploaded archive keeps a cloud-only history entry after local cleanup. [CLI cleanup example](./cli/backup-restore.md#retention)
