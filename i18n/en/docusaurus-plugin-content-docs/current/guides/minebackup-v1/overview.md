---
sidebar_position: 1
title: "MineBackup, the first-generation Archive Time Machine"
description: "Choose a desktop or server workflow for Minecraft world backups, then learn how to restore a save, manage archives, and connect the game."
reviewed_baseline: "minebackup-1.17.0"
---

# MineBackup, the first-generation Archive Time Machine

These guides cover the [MineBackup 1.17.0](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0) desktop app and CLI. Back up Java and Bedrock worlds or ordinary folders. Before upgrading a modpack, add a note such as “Before upgrade” so you can find the backup in history.

<span id="how-do-you-want-to-use-minebackup" />

<span id="desktop" />
<span id="cli" />

<span id="advanced-topics" />

<span id="shortest-path-to-a-verified-workflow" />

## Back up and restore your first world {/* #start */}

- **Desktop.** [Install MineBackup](./installation.md), select an instance in the [setup wizard](./first-config.md), choose a world, and click **Backup**. Find the entry in **History & Restore** and try a [first restore](./first-restore.md) on a test world.
- **Server.** [Install the CLI and set up a profile](./cli/quick-start.md), check the environment, then back up, verify, and preview a restore. To run backups on a schedule, have the [system scheduler run a job](./cli/jobs.md).

<span id="how-gui-and-cli-fit-together" />

<span id="three-layers-to-understand-first" />

## Where settings and backups live {/* #profiles */}

A backup configuration (Config) identifies the source worlds, backup location, and retention rules. A profile holds configurations, history, and jobs. The desktop app and CLI can use the same profile at different times. Before moving machines or upgrading an old installation, see [profiles and migration](./data-and-migration.md).

<span id="what-minebackup-can-do" />

<span id="recommended-reading-order" />

## Manage existing backups {/* #guides */}

- [Choose a backup mode and preview cleanup](./backup-modes.md), or [import history on another machine](./history-and-restore.md).
- [Set up cloud archiving](./cloud-archive.md) or [connect a running world](./knotlink-integration.md).
- If a backup fails, start with the [diagnostic log](./logging-and-diagnostics.md) and [troubleshooting guide](./troubleshooting.md).

- [Schedule backups](./automation.md), [exclude files](./filters.md) or check the [MineBackup FAQ](./faq.md).

<span id="relationship-to-folderrewind" />

## FolderRewind and MineBackup {/* #related */}

[FolderRewind](../../intro.md) uses a separate installer and projects. The two generations share some history and metadata formats. Keep the original profile separate from FolderRewind’s settings. Before moving data, retain all originals, check the [import method and required files](../data-migration.md) and test on a copy.
