---
sidebar_position: 3
title: "Minecraft hot backup"
description: "Prepare KnotLink and game components to coordinate saving and capture of a running Java world, choose consistency requirements and review backup results."
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft hot backup

<span id="minecraft-hot-backup-and-consistency-leases" />

Hot backup lets you save progress while playing. MineRewind identifies the active world and coordinates saving and capture with the game component.

For the first-generation app, follow the [MineBackup in-game backup guide](../minebackup-v1/hot-backup.md).

<span id="difference-vs-regular-backup" />
<span id="trigger-conditions" />
<span id="active-target" />

## Prepare game integration

Run the Minecraft starter preset in FolderRewind settings, create a project for your Java world, and install the game mod for your loader. Open the world and use `/mb status` to check the project name and save path. [Preset and project setup](./quick-start.md) · [Mod installation](./minebackup-mod.md)

Active-world detection combines a valid path with `session.lock` state. Manual backup, the default `Alt+Ctrl+S` and remote commands use the same task workflow.

## Update a folder copy while playing

Create a **Folder copy** project and bind a compatible MineBackup-Mod to that world. Run `/mb status` to check the folder, then start a manual backup in the desktop app. The game saves first. FolderRewind copies the files during the read window granted by the game. After the task completes, select **Open copy** in the project and check that the saved world is there. Once a manual update succeeds, you can also update this copy on a schedule.

If the app reports an unbound world, an outdated mod or an expired read window, follow the prompt to bind the project or update the mod, or save and exit the world before updating the copy. To choose a dated restore point from inside the game, use a **Version history** project.

<span id="best-practices" />
<span id="key-timeout-behavior" />
<span id="source-mapping" />
<span id="coordination" />
<span id="prefer-and-require" />

## Choose consistency requirements

| Setting | Behavior |
| --- | --- |
| Prefer | Prefer coordinated saving; allowed fallback captures retain the backup with warnings |
| Require | Begin capture after handshake, saving and stable-reading conditions are met; otherwise show the blocking diagnostic |

The game component saves the world and reports status. The app then enumerates and archives a controlled source, releasing coordination and temporary resources on completion, cancellation or failure.

<span id="command-example" />
<span id="execution-flow" />
<span id="related-links" />
<span id="request" />
<span id="sequence-text" />
<span id="trigger-entry-points" />
<span id="typical-response" />
<span id="request-and-acceptance" />

## Request and review a backup

For a version history project, run `/mb backup Before rebuilding the village`. Wait for success and find the comment with `/mb list backups`. For a folder copy, use **Open copy** as described above.

Open the task in the [notification center](../notifications.md) to check the save result and method used. External panels can [query versions over v2](./knotlink-mod.md). Current-world backups require Minecraft interop v3.

| Result | Next step |
| --- | --- |
| Completed with a warning | Check the time, world and warning, then [check the binding](./troubleshooting.md#game-link). |
| Fallback capture | Saving or reading was only partly coordinated. Keep the archive and [repeat offline and verify](./troubleshooting.md#capture-check). |
| Blocked or failed | Confirm the previous task ended. [Resolve the cause](./troubleshooting.md#capture-check) before retrying. |

For a new modpack, try an online backup, cancellation and historical restore, then inspect builds, entities and players in a world copy.
