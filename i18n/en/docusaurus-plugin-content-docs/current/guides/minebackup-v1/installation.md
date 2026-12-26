---
sidebar_position: 3
title: Installation and Setup
description: MineBackup desktop GUI and headless CLI installation, platform dependencies, and first checks
reviewed_baseline: "minebackup-1.17.0"
---

# Installation and Setup

For MineBackup 1.17.0, test a local backup and restore on a practice world before enabling hot backup, cloud storage or automation. If you have an older profile, [check the upgrade sequence](./data-and-migration.md#upgrade) first.

## Choose your installation path

<span id="download-and-run-the-gui" />

### A. Desktop GUI

Choose the desktop package in the [platform table](./platform-support.md). You can back up and restore from the app without installing the CLI.

### B. Headless CLI / Server

For a VPS, NAS or server without a graphical desktop, select the CLI from the same [platform table](./platform-support.md). Install or extract it, run `minebackup-cli --version` and confirm 1.17.0. Then follow the [first server backup](./cli/quick-start.md) through verification and restore preview.

## Choose a desktop package

Get the matching file and `SHA256SUMS` from the [1.17.0 release](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0). Compare the hash with the entry for that filename. On Windows, run the following in the download folder. Do not open a file whose hash differs.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\MineBackup-windows-x64.exe
```

## Compression tool

MineBackup uses 7-Zip as its archive engine. The current resolver generally checks:

1. The bundled `7za.exe` or the corresponding platform resource.
2. A user-selected path saved in Settings.
3. A 7-Zip installation discoverable on the system.

If the path shown in Settings is unavailable, select the compression executable again and save. Do not assume that opening Settings proves that a backup can run; complete a test backup at minimum.

Cloud archive requires a separate rclone setup. rclone is not distributed with MineBackup; after confirmation, the application can download, verify, and install a managed version. See [Cloud archive](/en/docs/guides/minebackup-v1/cloud-archive).

<span id="what-first-launch-does" />

## First launch

The wizard scans Java, Bedrock, and supported launcher instances. Select the instances to include or choose **Add Manually** to locate a directory. Select a backup destination outside the save directory. When you confirm, each instance gets its own configuration and backup subdirectory. If you already have legacy data, follow the [profile upgrade instructions](./data-and-migration.md#upgrade) first.

## Plan the directories

Prepare at least two writable locations:

- **Save root:** the parent directory containing the worlds or source folders to manage.
- **Backup root:** the location for archives and MineBackup metadata, preferably on another physical disk.

Hot backup can use an optional `snapshotPath` for temporary snapshot data. It needs enough space and stable write access. Do not put it in a directory that another cleanup process may remove during a task unless every operation is guaranteed to finish in the same session.

## Preflight checklist

Before creating a configuration, confirm:

1. The current user can read the save root.
2. The backup root and snapshot root, if used, are writable.
3. The target disk has enough free space.
4. Security software will not block MineBackup or its 7-Zip child process.
5. Hot Minecraft workflows have a compatible companion mod and KnotLinkService ready.
6. Linux/macOS desktop permissions cover any notification, tray, or shortcut capability you need.

## Minimum post-install test

1. Open Settings and confirm the active profile mode.
2. Create a normal configuration containing one world.
3. Confirm that the compression tool resolves successfully.
4. Complete one manual Full backup.
5. Restore once in a test directory or test world.

Continue with [your first configuration](./first-config.md), [first backup](./first-backup.md) and [first restore](./first-restore.md). For unattended backups, see [Windows Task Scheduler](./cli/windows-task-scheduler.md).
