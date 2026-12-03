---
sidebar_position: 12
title: "Back up and restore while playing"
description: "Check the bound world and desktop shortcuts, try a coordinated backup and restore in a test world, and know when it is safe to reopen the game."
---

# Back up and restore while playing

[Set up game integration](./knotlink-integration.md) first. An ordinary cold restore requires closing the world or stopping the server. The steps here use a bound game session.

<span id="default-hotkeys" />

<span id="hot-backup-flow" />

## Check a hot backup {/* #shortcuts */}

The default desktop shortcut `Ctrl + Alt + S` requests a backup of the active world. In the mod you can also run `/mb backup test`. The game saves, then the backend captures the files and reports the outcome. Check the time, note, and filename in history. If the log reports a degraded capture, check the world binding and retest.

<span id="hot-restore-flow" />

<span id="preconditions-and-limits" />

<span id="first-drill" />

## Rehearse a restore on a test world {/* #restore */}

Make a backup with a note, then place a block in a test world. Select the saved version in the mod’s backup list, or use `Ctrl + Alt + Z` to request the latest backup from the desktop. The game saves and exits, and the backend waits for the world to be released before restoring. Reopen when authorized and check the block. A dedicated server needs a restart script. If the outcome is uncertain, keep it offline while checking the receipt and logs.
