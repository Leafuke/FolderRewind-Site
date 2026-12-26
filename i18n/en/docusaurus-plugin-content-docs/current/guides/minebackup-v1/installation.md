---
sidebar_position: 3
title: Installation and Setup
description: MineBackup desktop GUI and headless CLI installation, platform dependencies, and first checks
---

# Installation and Setup

The goal of this page is not merely to open the program. It is to make the first backup run with the correct paths, tools, and permissions. Establish an ordinary backup-and-restore loop before enabling hot backup, cloud archive, or automation.

## Choose your installation path

<span id="download-and-run-the-gui" />

### A. Desktop GUI

Desktop users can download the GUI asset for their platform from [MineBackup Releases](https://github.com/Leafuke/MineBackup/releases), then follow the compression-tool, profile, and first-run checks on this page.

### B. Headless CLI / Server

Choose the CLI assets for a server, VPS, NAS, or an environment without DISPLAY/Wayland:

```text
MineBackup-CLI-<version>-windows-x64.zip
MineBackup-CLI-<version>-linux-x64.tar.gz
minebackup-cli_<version>_amd64.deb
```

Replace `<version>` with the release number shown on the downloads page.

The CLI does not require the GUI. Start with [CLI and server overview](/en/docs/guides/minebackup-v1/cli/overview), then complete the [five-minute quick start](/en/docs/guides/minebackup-v1/cli/quick-start).

## Choose a desktop package

Choose the package and `SHA256SUMS` from the same [MineBackup release](https://github.com/Leafuke/MineBackup/releases). On Windows x64 use `MineBackup-windows-x64.exe`. On Ubuntu/Debian x86_64 choose `minebackup_<version>_amd64.deb` or `MineBackup-<version>-x86_64.AppImage`. On Apple Silicon choose `MineBackup-<version>-macos-arm64.dmg`. Verify the SHA-256 digest before installation. [Minimum OS requirements](./platform-support.md)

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

For unattended Windows backups, use the [Task Scheduler guide](./cli/windows-task-scheduler.md).
