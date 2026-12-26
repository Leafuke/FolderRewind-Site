---
sidebar_position: 4
title: "Minecraft hot restore and player preservation"
description: "Coordinate Java world saving, exit and restore, choose a target and player preservation, and inspect recovery and re-entry results in a test world."
reviewed_baseline: "development-1.11-api3.25"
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

An external panel using the parameterized KnotLink interface (v2) can send `RESTORE`. The default mode is Clean. Partial captures such as region backups use Overwrite. With `file`, the application prepares the selected version and its dependencies. This example requests player preservation.

```text
cmd=RESTORE;current_save=true;preserve_player_data=true;from=panel;request_id=restore-001
```

<span id="player-preservation" />

## Preserve player state

Enable `PreservePlayerData` in plugin settings to keep selected NBT fields for every player during ordinary restore: position, orientation, dimension, inventory, ender chest, experience and related state. Players absent from the backup retain their complete current NBT. Statistics and advancements restore from the backup.

Omitting remote `preserve_player_data` inherits the local setting; true or false controls this operation explicitly. Player layouts must be compatible. Follow diagnostics when moving between older layouts and the 26.1 layout.

The app combines target and preserved data in staging before applying. Checkout and Merge use branch results; player preservation here belongs to ordinary Restore.

<span id="source-mapping" />
<span id="one-shot-path-preservation" />

## Preserve a current file or directory

External panels can pass `restore_preserve_paths` in a v2 request with paths relative to the selected world's root. A directory ends with `/`. Selected content and current deletions take priority. See [one-time preservation](/en/docs/guides/filters#restore-preserve-paths) for scope and limits.

```text
cmd=RESTORE;current_save=true;restore_preserve_paths=data/local.dat,datapacks/;preserve_player_data=false;from=panel;request_id=restore-preserve-001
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

Test multiple players, explicit preservation disable, missing players, cancellation and re-entry on a copy. Bedrock uses ordinary file restore with the game closed.
