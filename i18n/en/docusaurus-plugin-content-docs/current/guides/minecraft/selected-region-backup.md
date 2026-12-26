---
sidebar_position: 3
title: "Minecraft selected-region backups"
description: "Save a map selection for each Java world, check the region files and filters it covers, and review what a restore will overwrite."
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft selected-region backups

Use a rectangular scope when you want to protect part of a world, such as the area around a build. MineRewind maps block coordinates to the involved region files and creates a partial backup.

<span id="configuration" />
<span id="configure-coordinates" />

## Select the area

**Upgrading from 1.10 to 1.11 clears old selections.** Reselect each affected world before its next scheduled backup. Without a selection the full scope is included, subject to existing file rules.

Suppose a project contains a survival world and a test world. You only want the area around your base in the survival world.

1. Enable **Selected Minecraft regions** in project settings and save. In Manage, open **Select backup area on map…** from the **survival world's** card menu. Check the folder path if two worlds share a name.
2. Choose the dimension, find your base, and draw the area to protect. Preview the files in scope before saving the selection for this world.
3. The test world uses its full scope until you give it a selection of its own. To return the survival world to full scope, choose **Clear selection** on its card. The existing file rules still apply in either case.

<span id="input-limits" />
<span id="when-a-backup-is-rejected" />
<span id="limits" />
<span id="edition-boundary" />

## Check the input

If the card says **Selection saved · inactive**, enable region backups in project settings. Confirm the world card shows an active selection before starting a backup.

The rectangle expands to the boundaries of the region files it touches. Each region covers 512 × 512 blocks, so even a narrow selection crossing a boundary can include two region files. Review the project filters as well and check that the preview includes the files for the dimension containing your base.

To try this on a test world, open **List & details → Enter selection coordinates…**. Set X₁, Z₁, X₂ and Z₂ to `490`, `100`, `533` and `140`. Choose **Add coordinate selection**, close the coordinate panel and choose **Preview effective scope**. The list shows one area from (0, 0) to (1024, 512). It includes two complete region files. If you want both, save the scope for this source. On a narrow panel, check the **…** menu for the save action.

![On the Riverside test map, the four block coordinates span two region files. The list shows their combined bounds.](/img/docs/v1-11-5/region-1115-en-light-1604.webp)

<figure>
  <svg viewBox="0 0 560 140" role="img" aria-label="Example · The yellow selection spans X=490–533 and Z=100–140. It crosses the dashed boundary, so a restore replaces both region files in full." style={{width: '100%', maxWidth: 600}}>
    <rect x="10" y="8" width="270" height="122" rx="5" fill="#147859" />
    <rect x="280" y="8" width="270" height="122" rx="5" fill="#285a9b" />
    <g textAnchor="middle" fill="white" fontSize="19">
      <text x="145" y="42">r.0.0.mca</text><text x="415" y="42">r.1.0.mca</text>
      <text x="145" y="112">X = 0–511</text><text x="415" y="112">X = 512–1023</text>
    </g>
    <rect x="268" y="57" width="24" height="22" stroke="white" strokeWidth="2" fill="#ffcf46" />
    <path d="M280 8V130" stroke="white" strokeDasharray="4 3" strokeWidth="2" />
  </svg>
  <figcaption>Example · The yellow selection spans X=490–533 and Z=100–140. It crosses the dashed boundary, so a restore replaces both region files in full.</figcaption>
</figure>

Check for `region/r.0.0.mca` and `region/r.1.0.mca` in the selected dimension. A house at X=600, Z=120 lies outside the yellow area but shares the file on the right. It will also revert.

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
