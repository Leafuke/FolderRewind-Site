---
sidebar_position: 6
title: "KnotLink and Minecraft companion components"
description: "Configure KnotLink integration with Minecraft and check protocols, component versions, current-world targets and final results."
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink and Minecraft companion components

KnotLink connects Minecraft to the backup app on the computer hosting the world. FolderRewind 1.11.5 and MineRewind 1.11.5 use Minecraft interop v3 to bind a world. For Java, use [MineBackup-Mod 4.0.2 or later](./minebackup-mod.md).

<span id="prerequisites" />

## Versions

In FolderRewind settings on Windows, open **Minecraft starter preset** and choose **Install preset**. Once the service connects, create a project for your world and install the game mod. With the original MineBackup application, the first-run wizard can install KnotLink. [FolderRewind starter preset](./quick-start.md) · [Mod installation](./minebackup-mod.md)

<span id="minimal-integration-test" />

## Minimal integration

Start with a version history project. Open the world and run `/mb status` to see matching projects. Run `/mb backup Connection test`, check the chat result and find the record in `/mb list backups`. For a folder copy, [check the saved files](./hot-backup.md). If the protocol does not match, check for Minecraft interop v3 in the backup app. Older endpoints provide diagnostics only.

<span id="current-world-commands" />
<span id="related-links" />

### Use v2 commands from an external management panel

An external panel can send these read-only requests individually. The last request needs an identifiable active world with a version history project.

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_VERSIONS;current_save=true
```

Check `version_id` and `file` in the response’s `data`. If no world is found, check the game binding. For ordinary folders see the [parameterized command reference](../../plugins/knotlink-commands.md).

**Check the protocol before starting a backup or restore.** FolderRewind 1.11.5 rejects v2 `BACKUP` and `RESTORE` requests targeting the current world or a MineRewind project. Use Minecraft interop v3. From the bound world run `/mb backup Connection test` or select an explicit restore point in `/mb list backups`. See [restore options for panel developers](./hot-restore.md#panel-restore).

<span id="integration-callbacks" />
<span id="minerewind-signals" />

## Replies and terminal states

Use `/mb status` in game to inspect the latest operation. If contact is interrupted, look up the original operation ID in the backup application. Keep the world closed while a restore result is unknown. On a dedicated server the mod's helper process handles the restart. [Dedicated server restore and recovery](./minebackup-mod.md#server-restore)
