---
sidebar_position: 4
title: "Minecraft hot restore and player preservation"
description: "Coordinate Java world saving, exit and restore, choose a target and player preservation, and inspect recovery and re-entry results in a test world."
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft hot restore and player preservation

Hot restore coordinates saving and game exit, waits for world files to be released and lets FolderRewind restore the selected content. Prepare the game components and practice once in a test world.

<span id="prerequisites" />
<span id="restore-latest" />
<span id="restore-specified-backup" />
<span id="safety-recommendations" />
<span id="trigger-methods" />
<span id="host-owned-restore" />
<span id="target-and-apply-mode" />

## Choose a target and mode

In game chat, run `/mb list backups`, find the version by date and comment, and click **Restore** on that row. Use `/mb stop` to cancel during the default 10-second countdown. On a dedicated server, configure the restart script first. [Restore in game](./minebackup-mod.md#restore-world) · [Dedicated server restart](./minebackup-mod.md#server-restore)

In FolderRewind on the desktop, select a version in History or use `Alt+Ctrl+Z` for Quick Restore to the active branch's unique tip. An exact match returns `NoChanges`.

With MineBackup-Mod 4.1.0 and [automatic downloads before restore](../cloud-recovery.md), select a downloadable version. FolderRewind downloads and checks the required files while the world is still open. Only then does it ask Minecraft to save and exit. On failure, check cloud access and missing files on the desktop. Never resubmit a restore with an uncertain outcome.

### Pin a restore point in an external panel {/* #panel-restore */}

FolderRewind 1.11.5 uses Minecraft interop v3 for writes. Legacy `cmd=RESTORE;current_save=true` requests are rejected. Read the `backups` catalog for the bound `targetRef`. Verify the world, date and comment and have the operator confirm the destination and restore mode.

This example shows only the `options` object for a v3 `restore` operation. Replace the sample UUID with the selected `backupRef`. Keep the verified session, binding and target and generate a unique `operationId`. The `clean` mode removes current files outside the archive unless preservation rules protect them. Use `overwrite` for a partial backup.

```json
{
  "backupRef": "35dfccc7-2e64-4b25-bcdc-04f62079b788",
  "mode": "clean",
  "preservePlayerData": true
}
```

Use the same `operationId` to check the version and effective mode in the result. Wait for completion after a queued receipt. Keep the world closed if the outcome is uncertain. [Integration and queries](./knotlink-mod.md)

<span id="player-preservation" />

## Preserve player state

Enable `PreservePlayerData` in plugin settings to keep selected NBT fields for every player during ordinary restore: position, orientation, dimension, inventory, ender chest, experience and related state. Players absent from the backup retain their complete current NBT. Statistics and advancements restore from the backup.

Omit the v3 option `preservePlayerData` to use the local setting. An explicit `true` or `false` affects this operation only. If older and 26.1 player layouts conflict, check player data on a copy in the original game version.

The app combines target and preserved data in staging before applying. Checkout and Merge use branch results; player preservation here belongs to ordinary Restore.

<span id="source-mapping" />
<span id="one-shot-path-preservation" />

## Preserve a current file or directory

A bound v3 panel can include `preservePaths` in the same `options` object. Use paths relative to the world and end directory names with `/`. Current contents and deletions take precedence. Follow the checks above and replace `backupRef`. See [preservation rules](../filters.md#restore-preserve-paths) for scope and limits.

```json
{
  "backupRef": "35dfccc7-2e64-4b25-bcdc-04f62079b788",
  "mode": "clean",
  "preservePaths": ["data/local.dat", "datapacks/"],
  "preservePlayerData": false
}
```

<span id="common-failure-points" />
<span id="execution-flow" />
<span id="related-links" />
<span id="requestresponse-examples" />
<span id="sequence-text" />
<span id="state-machine" />
<span id="typical-final-states" />
<span id="completion-and-recovery" />

## Check restore and re-entry

Review file recovery and game re-entry separately in the [notification center](/en/docs/guides/notifications). If re-entry fails, check the game environment; file recovery remains recorded in the details. Complete requested recovery steps before entering the world.

Check player inventories and positions on a copy. Repeat with preservation turned off and check that statistics and advancements come from the backup. Close Bedrock before restoring it as an ordinary folder.
