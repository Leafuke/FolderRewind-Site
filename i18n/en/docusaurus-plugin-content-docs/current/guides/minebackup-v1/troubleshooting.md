---
sidebar_position: 18
title: Troubleshooting
description: Diagnose MineBackup by profile, backup chain, restore, automation, integration, and cloud layer
reviewed_baseline: "minebackup-1.17.0"
---

# Troubleshooting

Identify the layer where the failure occurs and change one variable at a time. Preserve the profile, archives, and logs while investigating; do not delete an active directory just to “reset” the application. For CLI/headless command failures, `profile_busy`, JSON output, exit codes, serve IPC, and system scheduling, start with [CLI troubleshooting](/en/docs/guides/minebackup-v1/cli/troubleshooting). This page keeps the GUI, migration, cloud-archive, and legacy-runtime boundaries.

## The shortest diagnostic path

1. Open [Logging and diagnostics](/en/docs/guides/minebackup-v1/logging-and-diagnostics) and confirm the version, platform, active profile root, and failure time.
2. Check world paths, `backupPath`, `snapshotPath`, permissions, and free space.
3. Run a normal Full backup for one world, then restore it in a test copy.
4. Add Smart, filters, automation, KnotLink, or cloud archives only after the basic loop works.

If a minimal configuration completes “Full backup → visible history → restore,” the problem is usually in the original paths, chain, filters, or external integration. If the minimal configuration also fails, focus on the platform, tool, and permission layer.

## 1. MineBackup opened the wrong profile

Configuration and history are not necessarily beside the EXE. Confirm:

- whether the launch used `--data-dir <absolute path>`;
- whether `portable.flag` is beside the Windows executable or AppImage;
- whether the profile root shown in the log is the expected directory;
- whether another MineBackup instance holds the profile lock.

For an isolated experiment, launch with a new absolute `--data-dir` rather than deleting the existing profile. See [Profiles and migration](/en/docs/guides/minebackup-v1/data-and-migration) for the layout and defaults.

## 2. 7-Zip is missing or the backup fails immediately

Check the compression-tool result from the installation page. The resolver can use the built-in tool, `7z`/`7z.exe` on the system path, or a manually selected executable. Confirm that the selected file exists, is executable for the current user, and that the archive directory is writable.

First complete a Full backup with the default format, then change LZMA2, Deflate, BZip2, zstd, or the compression level one at a time. After moving the application or profile, recheck manually selected tool paths; changing the profile does not move external tools automatically.

## 3. A backup fails while the game is running

Save and exit a test world and try a desktop backup. If an offline backup succeeds, use **Check game link** and the in-game `/mb status` to inspect the bound backend and project. Check directory conflicts, permissions, and whether saving finished. If a server plugin reports that it cannot freeze writes, stop the server before backing up.

<span id="4-smart-cannot-be-created-or-reports-a-broken-chain" />

## 4. A Smart chain is incomplete

Locate the archive in history and check for the Full baseline, required increments, and `_metadata` records. Download any cloud-only dependencies before running verification. Map imported history to the local world. [Import history](./history-and-restore.md)

## 5. The restored world is not what was expected

Confirm the selected archive, world, and restore method:

- **Clean** prepares the selected version in an empty folder and applies preservation rules. Current-only files outside those rules are removed.
- **Overwrite** starts with a copy of the current world and applies the archive chain. Matching files may still be replaced. Extra files can remain.
- **Reverse** undoes the changes represented by a selected archive and depends on its chain links and files.
- **Custom** applies selected files and cannot guarantee whole-world consistency by itself.

Both Clean and Overwrite prepare and verify files alongside the world folder before replacing the idle world. Exit normally, enable `backupBefore` and record the destination and the backup taken before the restore. For external or partial archives, check [preservation rules](./filters.md) and [restore modes](./first-restore.md) on a test world first.

<span id="6-an-automation-task-or-special-config-does-not-run" />

## 6. A scheduled backup did not run

Check the scheduler account, absolute profile path, and JobId. Run the same job manually under that account and inspect its exit code. [Recreate a legacy Special Config as a job](./special-mode.md).

<span id="7-knotlink-integration-fails" />

## 7. Game integration fails

Check the listener with `serve status` or **Check game link** on the desktop. In game, use `/mb status` to verify the source directory matches the target. A v2-only component cannot bind to the current host. If a restore outcome is uncertain, keep its operation ID and logs and confirm the world state before restarting. [Game integration](./knotlink-integration.md)

## 8. Cloud archive or rclone fails

- rclone is not bundled with MineBackup. For the managed installer, confirm user approval and the pinned version/SHA-256 verification.
- Check the remote name, remote path, and local `backupPath`, but never share credential files or secrets embedded in commands.
- Distinguish **History only** from **History + archives**; a successful history upload does not mean archive files were uploaded.
- A configuration imported from the cloud remains pending until local world and archive paths are bound again.
- If one history entry has an incomplete cloud copy, restore or re-upload the corresponding archive and metadata before trying a cloud restore.

See [Cloud archive](/en/docs/guides/minebackup-v1/cloud-archive) for the complete user workflow.

<span id="9-115-migration-reports-pending-degraded-or-failed" />

## 9. An existing profile or its history fails to load

Confirm you opened the intended profile and keep the original. Legacy data, including cloud repositories you use, needs conversion in the bridge release. Follow [the upgrade procedure](./data-and-migration.md#upgrade) before importing history.

<span id="10-legacy-windows-service-problems" />

## 10. Windows has an old service

Inspect the executable and arguments in the service properties to identify its owner. For new deployments, use Task Scheduler to run the CLI. See [legacy Windows services](./service-mode.md) for the old entry.

## Before sending diagnostics

Temporarily enable Debug, reproduce once, and use **Export Diagnostics**. Open the file and confirm that redaction is adequate, then provide the MineBackup version, platform, profile mode, affected configuration/world, operation time, smallest reproduction, and the operation ID. Do not upload credentials, remote authentication data, or unchecked local rotating logs.
