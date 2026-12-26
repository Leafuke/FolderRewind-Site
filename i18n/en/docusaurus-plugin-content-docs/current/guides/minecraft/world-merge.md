---
sidebar_position: 16
title: "Merge Minecraft worlds"
description: "Merge Java world branches with MineRewind, choose Conservative or Terrain first, resolve chunk conflicts on the map and review the result."
reviewed_baseline: "1.11.5-api3.28"
---

# Merge Minecraft worlds

| Your inputs | Where to start | Result |
| --- | --- | --- |
| Two separate Java saves. No shared ancestor required. | Tools → MineRewind → Merge world terrain | A new world in a separate folder. Both inputs stay intact. |
| Two branches of one world with a common ancestor | Advanced history → merge workspace | Review and apply to update the target branch and world. |

## Merge terrain from two independent saves (experimental)

Suppose you want a city from an old world at the same coordinates in another save. Open **Tools → MineRewind → Merge world terrain**. The tool uses the target world as its base and writes the result to a new directory. It keeps both original saves.

1. Save and close both worlds. Select the city’s save as the source and the world you plan to play as the target, then select **Load both worlds**. Both need **the same Java data version** supported by map preview, for example two 1.20.4 saves or two 26.1.2 saves. They also need compatible Overworld layouts and data packs. Mod support alone does not guarantee map support. If the tool reports a mismatch, stop and keep both originals.
2. Select the chunks around the city. You can fill chunks that the target has never generated. Where both worlds have terrain, compare the maps and choose **Use source** or **Keep target**. Using the source replaces the whole chunk column, including underground blocks and points of interest. Players, ordinary entities and the world seed come from the target save.
3. Select **Preview changes** and check how many chunks will be filled, replaced or kept. Confirm the output location and select **Create new world**. Open the result in a compatible game instance. Inspect walls and tunnels where they cross a chunk boundary, particularly when the two worlds have different seeds.

<figure>
  <svg viewBox="0 0 484 178" role="img" aria-label="Each square represents one chunk. Only the top left chunk comes from the source. The other three keep the target terrain." style={{width: '100%', maxWidth: 600}}>
    <g fill="currentColor" fontSize="17" textAnchor="middle">
      <text x="74" y="20">Source</text>
      <text x="242" y="20">Target</text>
      <text x="410" y="20">New world</text>
      <text x="158" y="105">+</text><text x="326" y="105">→</text>
    </g>
    <g fill="#147859">
      <rect x="10" y="36" width="128" height="128" />
      <rect x="178" y="36" width="128" height="128" />
      <rect x="346" y="36" width="128" height="128" />
    </g>
    <path fill="none" stroke="#80d5ff" strokeWidth="16" d="M178 67 H255 V164 M410 67 H423 V164" />
    <path fill="none" stroke="#ffd357" strokeWidth="14" d="M26 67 H122 M362 67 H410" />
    <path stroke="white" strokeDasharray="4 3" d="M10 100 H138 M74 36 V164 M178 100 H306 M242 36 V164 M346 100 H474 M410 36 V164" />
    <g fill="none" stroke="#ffd357" strokeWidth="3">
      <rect x="10" y="36" width="64" height="64" />
      <rect x="346" y="36" width="64" height="64" />
    </g>
  </svg>
  <figcaption>Example · The wall in the source spans two chunks. If you replace only the top left chunk, the wall ends at the boundary. Select both top chunks to bring the full wall across, then check what they will replace underground.</figcaption>
</figure>

That completes the separate-save workflow. The remaining steps apply only to branches.

## Prepare both sides

Enable MineRewind and create complete backups and branches for the Java world. In advanced history, select the target and source branches and prepare their common ancestor and required local archives.

Open the [merge workspace](/docs/guides/history-branches), then choose Minecraft semantic merge and a policy for this session. File merging is the default. Semantic merging works with ordinary world backups; you can leave the experimental semantic backup setting as it is.

## Choose a policy

| Policy | How it combines world data | When to use it |
| --- | --- | --- |
| Conservative | Handles chunk component bundles; ordinary entity changes can require choosing one side across every dimension of the world | You want explicit review of world state and entity relationships |
| Terrain first | Combines terrain and POI by chunk, retaining ordinary entities from the target across all dimensions; chunks with embedded entities and their POI also retain the target side | Your focus is builds or terrain, with an entity inspection afterward |

Both policies handle known timing, cache and scheduled-update differences. After Terrain first, check the positions of mobs, vehicles and other entities against the resulting terrain.

## Resolve conflicts on the map

1. Read the analysis and locate work by world, dimension and change category.
2. Select chunks in the map or list and inspect the common ancestor, current side and source side.
3. Choose from the options available for each item. Review all dimensions when a decision applies to the whole world.
4. Open the result review, inspect the final files and resolve remaining issues before applying to the target branch.

Follow format and coverage diagnostics by preparing complete inputs or choosing the indicated side. Applying becomes available once blocking items are resolved.

## Check the applied result

Before applying, confirm that current work has a backup or safety snapshot. The app stages, builds and verifies the result, coordinating game state when it writes to the source. Saved merge sessions can be reopened after leaving the page.

After completion, inspect the target branch, historical version and world contents. Try a copied world first and check build edges, structures crossing chunks, entities, POI and each dimension before continuing normal play.

For map browsing and historical version comparisons, see [world map preview](/docs/guides/minecraft/world-preview).

## Hand a divergent result back to another computer {/* #hand-a-divergent-result-back-to-another-computer-1110 */}

Suppose both players started with Friday's save. One extended the farm offline while the other built a railway. Refreshing cloud history can now show two versions descended from Friday. Choosing which to play next preserves both versions and their common starting point. To keep the farm and the railway together, compare each version with Friday's and follow the branch merge steps above. Review the choices again if another version arrives during confirmation.

After applying the merge and inspecting the world, exit the game. Select the merged version and choose **Send this merge result**. The recipient can download and check that result once its handoff receipt appears. For the two-computer workflow, see [Minecraft quick start](/docs/guides/minecraft/quick-start).
