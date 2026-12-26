---
sidebar_position: 15
title: "World maps, history previews and comparisons"
description: "Browse current and historical Minecraft Java worlds, compare versions on the map and use cave views, height slices, player navigation and region selection."
reviewed_baseline: "1.11.5-api3.28"
---

# World maps, history previews and comparisons

<span id="read-only-world-map-preview" />

Open MineRewind's world map to locate an old build, compare changes between backups or choose an area to protect.

![Compare world versions in the map workspace and inspect chunk changes.](/img/docs/v1-10-0/map-compare-110-en-light-1604.webp)

<span id="open-the-map" />

## Open saves directly from disk

Open **Tools → MineRewind → Browse a world map** and pick a local save or locate its world folder. To compare separate saves, open **Compare two saves** and choose the left and right inputs. For example, put a copy from before construction on the left and the finished build on the right. Select the same dimension and coordinates on both maps to see which chunks changed. You can do this before creating a project.

## Open a current world or historical backup

Enable MineRewind in the Plugin center and add a Java world folder. Open the map from the source menu in **Manage**. For an earlier build, choose a version in **History** and open its map preview.

[Download the required archives and dependencies](../cloud-recovery.md) and enable the plugin that can read this backup format. Encrypted backups require a password. Preview prepares files in a temporary folder and leaves the original world unchanged.

## Browse and navigate

- Switch world and dimension, pan and zoom to inspect generated terrain.
- Choose a player or saved position from navigation targets, or enter coordinates.
- Use surface, cave or height-slice views and adjust height for the dimension.
- Select a chunk for details and use the status legend to distinguish loaded, pending, ungenerated and unsupported areas.

Visible areas load progressively, with an overview at distant zoom levels. Zoom into a location and let reading finish for more detail. Refresh after the current world changes.

## Compare two versions

Choose the left and right versions and check their world, dimension and dates. Filter added, deleted or modified chunks by category, then locate them on the map or in the change list.

A partial backup's visible content follows its captured coverage. Read status and coverage messages when interpreting a change. To combine work from two branches, use [world merging](/docs/guides/minecraft/world-merge).

<span id="backups-and-region-selection" />

## Select a backup region on the map

To use a selection for future backups, enable **Selected Minecraft regions** in project settings, then open **Select backup area on map…** from the corresponding world card. Review the dimension and files in scope before saving. See [selected-region backups](/docs/guides/minecraft/selected-region-backup) for an example.

<span id="if-the-map-does-not-load" />

## If loading needs attention

Check the world path, MineRewind runtime state and the selected version's local dependencies. Try a dimension with generated data and read chunk details for format or access diagnostics. The plugin provides Java maps; Bedrock saves use the ordinary folder backup workflow.

Developers can read the [spatial preview and comparison contracts](/docs/plugins/developing/plugin-api#spatial-preview).
