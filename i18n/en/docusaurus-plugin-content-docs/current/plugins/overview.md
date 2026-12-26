---
sidebar_position: 1
title: "Choose a plugin — MineRewind or TextRewind"
description: "Choose bundled MineRewind for Minecraft saves or install TextRewind separately to compare files and folders. Check API compatibility and find each tool."
reviewed_baseline: "1.11.5-api3.28"
---

# Choose a plugin — MineRewind or TextRewind

<span id="what-plugins-can-do" />
<span id="plugin-system-overview" />

FolderRewind 1.11.5 supports Plugin API 3.28. Choose a plugin that requires API major 3 and a minor version no higher than 28.

| Task | Plugin and requirement | After enabling |
| --- | --- | --- |
| Discover saves and explore world maps | Bundled MineRewind 1.11.5, API 3.25 | [Create a Minecraft project](/docs/guides/minecraft/quick-start) |
| Compare configurations, convert text or compare folders | Install TextRewind 0.3.0 separately, API 3.28 | [Tools → Compare text or Compare folders](/docs/plugins/textrewind). No project required |
| Compare and merge text in history | The same TextRewind plugin | Open [History](/docs/guides/history-timeline) for an ordinary folder project |

[Install and manage plugins](/docs/plugins/using-plugins) · [Build your first plugin](/docs/plugins/developing/quick-start)

<span id="minerewind" />
<span id="official-plugin" />
<span id="responsibilities" />

## Bundled MineRewind

FolderRewind includes MineRewind for discovering Minecraft saves and creating projects. Java worlds support coordinated hot backups, region scopes, player-state preservation, maps, historical comparisons and semantic merging. Bedrock worlds use complete ordinary file backups; exit the game before operating on them.

| What you want to do | Guide |
| --- | --- |
| Find saves and create a project | [Minecraft quick start](/docs/guides/minecraft/quick-start) |
| Browse terrain and historical changes | [World maps](/docs/guides/minecraft/world-preview) |
| Combine work from branches | [World merging](/docs/guides/minecraft/world-merge) |
| Request operations from the game | [Hot backup](/docs/guides/minecraft/hot-backup), [hot restore](/docs/guides/minecraft/hot-restore) |

<span id="install-plugins" />
<span id="install-and-trust" />
<span id="bundled-and-separate-releases" />

## Install and maintain plugins

In **Settings → Plugin center**, check **Installed**. Open **Browse** for official versions or install a trusted local `.frplugin`. Check the source, version and requested services before enabling.

If you use [experimental semantic backups](/docs/guides/semantic-backup), check how you will read existing versions before disabling a plugin. See [updates and removal](/docs/plugins/using-plugins) and [Downloads](/download).

<span id="become-a-plugin-developer" />
<span id="related-links" />

## Develop an extension

Use the independent public BCL-only SDK. Start with the minimal lifecycle example and add discovery, commands, maps or domain merging. See the [quick start](/docs/plugins/developing/quick-start) and [API reference](/docs/plugins/developing/plugin-api).
