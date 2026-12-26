---
sidebar_position: 1
title: "Minecraft overview"
description: "Protect Minecraft saves with bundled MineRewind, including discovery, hot backup, player preservation, regions, maps, world merging and game integration."
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft overview

<span id="bundled-and-separate-releases" />

FolderRewind 1.11.5 includes MineRewind 1.11.5. A project stores your backup rules. Each world folder you add is a source. With the game closed, you can back up directly from the desktop. For in-game controls, first identify the computer that stores the world.

| How you play | What to install and where |
| --- | --- |
| Java singleplayer | Enable MineRewind and install KnotLink locally. Put [MineBackup-Mod](./minebackup-mod.md) in the instance’s `mods` folder. |
| Java LAN | The host follows the singleplayer setup. Guests do not need the backup application. |
| Modded dedicated server | Run FolderRewind and KnotLink on the Windows server storing the world. Install the mod in the server’s `mods` folder. For other systems see [MineBackup server setup](../minebackup-v1/knotlink-integration.md). |
| Spigot / Paper | Stop the server and back up offline first. Game integration needs a dedicated plugin in the server’s `plugins` folder. [Check builds and limits](./minebackup-plugin.md). |
| Bedrock | Close the game and back up the whole folder. No Java mod or KnotLink is required. |

<span id="1-save-discovery-and-batch-configuration" />
<span id="minerewind-capabilities" />
<span id="prerequisites" />
<span id="setup-and-discovery" />
<span id="live-operations" />

## Choose your task

| Task | Start here |
| --- | --- |
| Find worlds and save the first backup | [Quick start](/docs/guides/minecraft/quick-start) |
| Back up while playing | [Hot backup](/docs/guides/minecraft/hot-backup) |
| Restore while retaining player position or inventory | [Hot restore and preservation](/docs/guides/minecraft/hot-restore) |
| Protect a selected area | [Region backups](/docs/guides/minecraft/selected-region-backup) |
| Browse terrain or compare historical versions | [World maps](/docs/guides/minecraft/world-preview) |
| Combine builds and terrain from branches | [World merging](/docs/guides/minecraft/world-merge) |

<span id="risks-and-boundaries" />
<span id="java-bedrock-and-ordinary-directories" />

## Java, Bedrock and ordinary folders

Java worlds can use maps, regions, player NBT preservation and game coordination. Bedrock worlds use complete ordinary folder backups; exit the game before operating. A Minecraft project can also contain ordinary folders such as modpack settings, handled through the standard file workflow.

Discovery supports common launcher locations and user-selected launchers, instance libraries, saves roots or individual worlds. Check each draft's paths, edition and scope before creating a project.

<span id="2-hot-backup-coordination" />
<span id="5-knotlink-parameterized-commands" />
<span id="typical-combinations" />
<span id="components" />

## Game-side components

FolderRewind stores archives, history and cloud copies. MineRewind reads worlds and coordinates operations. Game-side components provide commands, save/exit and re-entry, while KnotLink carries requests and status.

import MinecraftEcosystem from '@site/src/components/MinecraftEcosystem';

<MinecraftEcosystem />

Single-player, LAN hosts, modded dedicated servers and Spigot/Paper each have their integration workflow. Prepare components matching the game version and loader, then practice backup, restore and re-entry in a test world.

<span id="3-current-world-hot-restore" />
<span id="4-global-hotkeys" />
<span id="6-optional-player-data-preservation" />
<span id="next-steps" />
<span id="players-and-regions" />

## Everyday use

The default `Alt+Ctrl+S` requests a backup of the current world; `Alt+Ctrl+Z` requests Quick Restore to the active branch's unique tip. Select a particular version in history when you want earlier content.

Ordinary restore can preserve selected state for every player, with statistics and advancements restored from the backup. Branch operations use branch targets and merge results. See [hot restore](/docs/guides/minecraft/hot-restore) for options and [troubleshooting](/docs/guides/minecraft/troubleshooting) for diagnostics.
