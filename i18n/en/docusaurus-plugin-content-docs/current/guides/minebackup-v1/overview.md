---
sidebar_position: 1
title: "MineBackup, the first-generation Archive Time Machine"
description: "Choose a desktop or server workflow for Minecraft world backups, then learn how to restore a save, manage archives, and connect the game."
---

# MineBackup, the first-generation Archive Time Machine

MineBackup backs up Minecraft Java and Bedrock worlds and ordinary folders. Before updating a modpack, add a note such as “before upgrade” to a backup so you can find that save in history.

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

<span id="relationship-to-folderrewind" />

## FolderRewind and MineBackup {/* #related */}

FolderRewind is the second-generation application with its own installer and plugins. See the [FolderRewind guide](/docs/intro) for that product. Both the first-generation desktop app and CLI are available from [MineBackup releases](https://github.com/Leafuke/MineBackup/releases).
