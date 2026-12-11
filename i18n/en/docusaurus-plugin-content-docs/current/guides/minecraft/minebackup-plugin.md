---
title: MineBackupPlugin (Spigot/Paper Integration)
description: FolderRewind/MineBackup backup, hot restore, and Sidecar handoff for Spigot and Paper dedicated servers
reviewed_baseline: "1.10-api3.17"
---

# MineBackupPlugin (Spigot/Paper Integration)
MineBackupPlugin targets Spigot, Paper and Bukkit/Spigot-compatible dedicated servers. It saves worlds, requests Host backups through KnotLink and uses a pure-JDK Sidecar to hand off stopped-server restore operations.

Run MineBackup or FolderRewind + MineRewind alongside a working KnotLink service.

## Support scope

Choose the plugin JAR for your Spigot/Paper and Java versions on the [plugin releases page](https://github.com/Leafuke/MineBackup-Plugin/releases). For a first-generation backend, enable Minecraft interop v3 in MineBackup and add the main world’s actual directory to a backup configuration. For FolderRewind, configure the world through its MineRewind extension. [First-generation setup](../minebackup-v1/knotlink-integration.md)

## Prerequisites and installation

Place the JAR in the server’s `plugins` directory. Run the backend and local KnotLink service on the machine hosting the world. Run `/mb status` to verify the main world and backup project. Starting with 4.0.1, the plugin skips confirmed offline instances and automatically binds a single matching online project when none is pinned. If several match, an admin can choose with `/mb status fix`. If the pinned project is offline, start its application, select a replacement, or use `/mb status ask` to unpin and match again.

## Command reference

Use `/mb help` to list commands available to the caller. Operators have access by default. Servers can grant specific `minebackup.command.*` permissions.

| Command | Action |
| --- | --- |
| `/mb save` | Save players and loaded worlds. |
| `/mb backup [comment]` | Request a backup of the currently bound world. |
| `/mb list backups` | Browse available versions. |
| `/mb restore [backup reference]` | Start the restore countdown. Use `/mb confirm` or `/mb stop` before submission. |
| `/mb cloud upload` / `/mb cloud sync-history` | Upload a backup or fetch history. Players with query permission can click **Check task**. The console prints the full query command. |
| `/mb auto status` | Check the automatic backup or reminder plan. |

## Default configuration

The plugin generates `plugins/MineBackupPlugin/config.yml` on first start. Set `dedicated-restore.restart-script` to the intended startup script. An automatic interval of zero disables the schedule. Use `auto-backup.mode` to select `BACKUP` or `REMIND`, then apply changes with `/mb reload`. [Configuration and permissions](https://github.com/Leafuke/MineBackup-Plugin)

## Hot backup

The plugin can save the loaded worlds. The generic Bukkit platform rejects a hot-backup step that requires a strict write freeze. If the receipt reports this limit, stop the server normally and back up the idle world with the backend.

## Dedicated-server restore and Sidecar

Before a restore, check that exactly one intended restart script is configured or discoverable. The plugin saves the game and hands off to a separate Java process (the sidecar). It waits for the server JVM to exit and for the world files to be released. Only an explicit authorization from the backend allows the sidecar to start the script. Keep the server offline if the outcome is uncertain and inspect the original operation receipt. Disable any panel rule that immediately restarts an exited JVM. Players can reconnect once the server accepts connections.

## When KnotLink is unavailable

- The plugin still loads and keeps trying to reconnect.
- `/mb save` can still save the current server worlds.
- Commands that depend on the host return communication errors.

Start troubleshooting with `/mb status` and verify the host, KnotLink, and plugin operation states before retrying backup or restore.

## Related integration components

- [Minecraft Guide Overview](/en/docs/guides/minecraft/overview): choose a mod-loader or Spigot/Paper deployment.
- [MineBackup Integration Mod](/en/docs/guides/minecraft/minebackup-mod): the in-game bridge for modded servers.
- [Death Rewind](/en/docs/guides/minecraft/death-rewind): the singleplayer death-screen rewind extension.
- [Just Enough Accidents](/en/docs/guides/minecraft/just-enough-accidents): the accident detection extension.
- [KnotLink and Integration Mod](/en/docs/guides/minecraft/knotlink-mod): protocol and hot-flow details.

Run a full “backup → restore → restart → manual reconnect” drill on a test server before relying on this in production.
