---
sidebar_position: 12
title: "Back up and restore while playing"
description: "Check the bound world and desktop shortcuts, try a coordinated backup and restore in a test world, and know when it is safe to reopen the game."
reviewed_baseline: "minebackup-1.17.0"
---

# Back up and restore while playing

Use MineBackup 1.17.0, KnotLinkService and a MineBackup-Mod build with Minecraft interop v3. [Check the MineBackup pairing](./knotlink-integration.md) and use `/mb status` to confirm the bound Java world. For Bedrock or an installation without game integration, close the world or stop the server before an [ordinary restore](./first-restore.md).

<span id="default-hotkeys" />

<span id="hot-backup-flow" />

## Check a hot backup {/* #shortcuts */}

The default desktop shortcut `Ctrl + Alt + S` requests a backup of the active world. In the mod you can also run `/mb backup test`. The game saves, then the backend captures the files and reports the outcome. Check the time, note, and filename in history. If the log reports a degraded capture, check the world binding and retest.

<span id="hot-restore-flow" />

<span id="preconditions-and-limits" />

<span id="first-drill" />

## Rehearse a restore on a test world {/* #restore */}

Make a backup with a note, then place a block in a test world. Select the saved version in the mod’s backup list, or use `Ctrl + Alt + Z` to request the latest backup from the desktop. The game saves and exits, and the backend waits for the world to be released before restoring. Reopen when authorized and check the block. A dedicated server needs a restart script. If the outcome is uncertain, keep it offline while checking the receipt and logs.

For chat commands and countdown cancellation, see [restore from chat](../minecraft/minebackup-mod.md#restore-world). Before restoring a dedicated server, [check its restart script](../minecraft/minebackup-mod.md#server-restore) and turn off automatic restarts in the hosting panel.
