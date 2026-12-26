---
sidebar_position: 15
title: "Profiles, upgrades, and moving computers"
description: "Locate MineBackup profiles and archive metadata, convert old local and cloud data, and reconnect and verify backups on a new machine."
reviewed_baseline: "minebackup-1.17.0"
---

# Profiles, upgrades, and moving computers

This guide covers upgrading the MineBackup 1.15 profile format to 1.17.0 via 1.16.4 and moving to another machine. Record the profile location for settings, jobs, history and logs, the backup directory for each configuration and the actual world directory.

<span id="selecting-a-profile" />

<span id="explicit-directory---data-dir" />

<span id="portable-mode" />

<span id="default-locations" />

<span id="do-not-use-the-old-reset-rule" />

## Find the active profile {/* #locations */}

Pass the absolute profile root to `--data-dir` to select it explicitly. This takes precedence over portable mode. On Windows and with a Linux AppImage, placing `portable.flag` beside the executable selects the adjacent `MineBackupData` on next launch. Otherwise the app uses the OS user directories.

| System | Defaults |
| --- | --- |
| Windows | `%LOCALAPPDATA%\MineBackup` |
| Linux | The corresponding XDG configuration, data, state, cache, and runtime directories |
| macOS | Configuration, data and tools under `~/Library/Application Support/MineBackup`, with cache and logs under the user’s Library/Caches and Library/Logs |

For a rehearsal, point `--data-dir` at a fresh profile and configure separate test world and backup directories. Changing the profile root does not move worlds or archives.

<span id="the-1162-storage-model" />

## Files to keep together {/* #files */}

In an explicit profile, `config/config.ini` holds configurations, `config/jobs.json` holds jobs, and `data/history.json` holds history. The backup directory contains the archives and their `_metadata` state and records. To move a Smart version, copy its Full baseline, all required incremental archives, and their metadata.

<span id="startup-migration-from-115" />

<span id="statuses-and-write-gates" />

<span id="a-safe-upgrade-workflow" />

## Upgrade a legacy profile {/* #upgrade */}

1. If you still have a 1.15-format profile, keep copies of the original profile, archives, and cloud repositories.
2. Open the original profile in [MineBackup 1.16.4](https://github.com/Leafuke/MineBackup/releases/tag/v1.16.4). Convert the configurations, history, world metadata, and any cloud repositories you still use. Resolve outstanding items in that release’s migration report and keep the report and recovery snapshots.
3. Open the converted profile in [MineBackup 1.17.0](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0). Each configuration needs a stable `ConfigId`, and history and metadata must use FolderRewind v3 format. If an old format is still reported, check the conversion report. Leave version fields intact.

<span id="migrate-an-existing-gui-configuration-to-the-headless-cli" />

## Move to a new machine or server {/* #transfer */}

Suppose the old computer stored the world on drive D and the new one uses a different game directory. Bring across the original profile, archives and world metadata, then set the new world, backup and tool paths in the configuration. When importing history, match each source to its actual world folder, including worlds that share a display name.

Pick a Smart backup with a recognizable comment. Check that the new machine can find its Full base and subsequent incremental archives. If you only retrieved cloud history, download the missing files first. Try restoring that version to a test directory and check a familiar building or the player's progress before enabling the scheduled job. [Import history](./history-and-restore.md) · [Export desktop configurations for a server](./cli/profile-manifest.md)