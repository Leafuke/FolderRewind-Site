---
sidebar_position: 3
title: "Minecraft selected-region backups"
description: "Save a map selection for each Java world, check the region files and filters it covers, and review what a restore will overwrite."
reviewed_baseline: "development-1.11-api3.25"
---

# Minecraft selected-region backups

Use a rectangular scope when you want to protect part of a world, such as the area around a build. MineRewind maps block coordinates to the involved region files and creates a partial backup.

<span id="configuration" />
<span id="configure-coordinates" />

## Select the area

Suppose a project contains a survival world and a test world. You only want the area around your base in the survival world.

1. Enable **Selected Minecraft regions** in project settings and save. In Manage, open **Select backup area on map…** from the **survival world's** card menu. Check the folder path if two worlds share a name.
2. Choose the dimension, find your base, and draw the area to protect. Preview the files in scope before saving the selection for this world.
3. The test world uses its full scope until you give it a selection of its own. To return the survival world to full scope, choose **Clear selection** on its card. The existing file rules still apply in either case.

<span id="input-limits" />
<span id="when-a-backup-is-rejected" />
<span id="limits" />
<span id="edition-boundary" />

## Check the input

If the card says **Selection saved · inactive**, the next backup still covers the full scope. Enable region backups in project settings and check the card again. If an upgrade reset your selections, select the area again for each world that used one.

The rectangle expands to the boundaries of the region files it touches. Each region covers 512 × 512 blocks, so even a narrow selection crossing a boundary can include two region files. Review the project filters as well and check that the preview includes the files for the dimension containing your base.

<span id="dimensions-and-directory-layouts" />
<span id="relationship-with-filters" />

## Included files

Selected regions include matching `.mca` files in each dimension's `region`, `entities` and `poi`, plus required world, player and data files. External large chunks include all `c.*.*.mcc` files in relevant dimension directories, so actual size can exceed rectangle estimates.

Recognized Vanilla, Paper/Spigot and newer dimension layouts are supported. For sibling Paper/Spigot dimensions, select the server root containing them as the source and check their paths.

<span id="related-links" />
<span id="safe-restore-rules" />
<span id="restore" />

## Restore and inspect

An Overwrite restore replaces whole region files from the backup. A build just outside the drawn rectangle can still share a region file with the selection. Close the game or complete the in-game restore handoff, then try the restore on a copy. Check buildings, entities, villager workstations and nearby terrain before restoring the world you normally play.

Region support is for Java worlds. Close Bedrock and use a complete ordinary file backup. See [world merging](/docs/guides/minecraft/world-merge) to combine branch changes.
