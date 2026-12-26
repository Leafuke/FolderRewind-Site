---
sidebar_position: 20
title: "Game save discovery Beta"
description: "Scan common Windows game save locations, choose resources by game and backup set, review accounts and scope and create a project with a preset."
reviewed_baseline: "1.11.5-api3.28"
---

# Game save discovery Beta

Start from **New backup project → Other games** or **Discover game saves Beta**. To protect a Minecraft world, use the [Minecraft guide](/docs/guides/minecraft/quick-start).

<span id="game-save-discovery-beta" />
<span id="automatic-game-save-discovery-beta" />
<span id="what-discovery-means" />
<span id="staged-confirmation-in-193" />

## Prepare and scan

Download or update the Ludusavi manifest, or use a valid local copy. Select Steam, GOG or Epic installations and check the account and library folders. Steam starts with a recent account, so check other accounts if a title is missing. Review warnings for each location, including unsupported registry entries.

<span id="source-scope" />
<span id="acceptance" />

## Review and create

1. Choose a game and a backup set. For multiple accounts, check the full save path for each source.
2. Check the preset, file preview and any relative include rules. Project filters and plugin rules can narrow the list further.
3. Choose a destination outside the sources. Review the summary, back up and [test the result](/docs/getting-started/first-restore).

<span id="rediscovery" />

## Discover again

Review new saves, moved folders and changes that narrow the scope. Compare them with your manual edits before saving. If a library was unavailable during the scan, reconnect it and scan again before removing a source.


## Minecraft and custom locations

For portable installations, select the actual instance or save directory. To pick a policy for a set of matches, see [templates](/docs/guides/templates).

## Development preview

Builds with Backup recipes use [a separate workflow](/docs/preview/discovery). Recipe files (`.frrecipe.json`) and recipe codes are separate from 1.11.5 templates.

- <span id="select-discovery-sources" />[Select discovery sources](/docs/preview/discovery#select-discovery-sources)
- <span id="try-a-custom-rule" />[Try a custom rule](/docs/preview/discovery#try-a-custom-rule)
- <span id="check-the-results-and-create-a-project" />[Check the results and create a project](/docs/preview/discovery#check-the-results-and-create-a-project)
- <span id="decide-what-happens-to-new-data" />[Decide what happens to new data](/docs/preview/discovery#decide-what-happens-to-new-data)
