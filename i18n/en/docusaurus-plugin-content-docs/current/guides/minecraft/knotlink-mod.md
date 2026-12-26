---
sidebar_position: 6
title: "KnotLink and Minecraft companion components"
description: "Configure KnotLink integration with Minecraft and check protocols, component versions, current-world targets and final results."
reviewed_baseline: "development-1.11-api3.25"
---

# KnotLink and Minecraft companion components

KnotLink runs on the computer hosting the world and connects the game to the backup application. MineBackup-Mod 4.0 uses Minecraft interoperability v3 over that connection to identify the project for the open world and submit a backup or restore.

<span id="prerequisites" />

## Versions

In FolderRewind settings on Windows, open **Minecraft starter preset** and choose **Install preset**. Once the service connects, create a project for your world and install the game mod. With the original MineBackup application, the first-run wizard can install KnotLink. [FolderRewind starter preset](./quick-start.md) · [Mod installation](./minebackup-mod.md)

<span id="minimal-integration-test" />

## Minimal integration

Enter the world and run `/mb status` to see matching projects. Run `/mb backup Connection test`, read the result in chat, and find the entry with `/mb list backups`. If the mod reports a protocol mismatch, check that the running backup application supports Minecraft interoperability v3. Older endpoints provide read-only diagnostics.

<span id="current-world-commands" />
<span id="related-links" />

### Use v2 commands from an external management panel

FolderRewind also exposes a parameterized KnotLink interface (v2) for external tools. Send the first two requests below to inspect its capabilities, then choose the request for your task. The last example restores the world. Send it only when you intend to restore.

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_BACKUPS;current_save=true
cmd=BACKUP;current_save=true;from=panel;request_id=mc-001
cmd=RESTORE;current_save=true;preserve_player_data=false;from=panel;request_id=mc-002
```

Use the parameters advertised by the application. `current_save=true` selects the running world. The `from` and `request_id` fields identify the tool and its request. [External command reference](/en/docs/plugins/knotlink-commands)

<span id="integration-callbacks" />
<span id="minerewind-signals" />

## Replies and terminal states

Use `/mb status` in game to inspect the latest operation. If contact is interrupted, look up the original operation ID in the backup application. Keep the world closed while a restore result is unknown. On a dedicated server the mod's helper process handles the restart. [Dedicated server restore and recovery](./minebackup-mod.md#server-restore)
