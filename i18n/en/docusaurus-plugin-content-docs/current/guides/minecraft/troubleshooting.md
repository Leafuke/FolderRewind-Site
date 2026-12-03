---
sidebar_position: 20
title: "Minecraft troubleshooting"
description: "Check MineRewind, save paths, game coordination and archive dependencies to diagnose maps, regions, player preservation and world merge issues."
reviewed_baseline: "development-1.11-api3.25"
---

# Minecraft troubleshooting

For a problem in game chat, run `/mb status` to check the connection and project. For a desktop operation, open plugin management to check that MineRewind is active, then verify the world path and edition in your project.

| Symptom | What to check |
| --- | --- |
| World missing | Select the actual launcher, saves or world folder and read scan diagnostics and draft paths |
| Hot backup warning | Review consistency details, KnotLink, game components, handshake and save receipts |
| Unexpected region | Check block coordinates, dimensions, source scope and filters in the effective preview |
| Quick Restore reports no change | The active branch target already matches; select an earlier historical version if needed |
| Restore waits or is blocked | Check dependencies, active-world count, file locks and recovery state |
| Unexpected player preservation | Check local settings, one-time true/false, ordinary Restore and layout diagnostics |
| Empty or incomplete map | Check dimensions, generated bounds, chunk status and historical dependencies; zoom or refresh |
| Merge requests a whole-world choice | Read Conservative policy entity/layout diagnostics and inspect all dimensions |
| Files restored but game not reopened | Read the re-entry warning and enter manually after checking the environment |

## Check game integration

| What you see in game | What to do |
| --- | --- |
| No `/mb` command | Check the mod is installed on the instance hosting the world. On a dedicated server, ask the administrator to check from the console. Players see commands according to their permissions. |
| `/mb status` shows a connection failure or protocol mismatch | Start the backup application on the host computer. In FolderRewind, open the Minecraft starter preset and check the MineRewind and KnotLink results. Mod 4.0 needs a host that supports Minecraft interoperability v3. |
| Connected, but no matching world | Compare the instance directory in the launcher to the project's source path. If two instances contain worlds with the same name, choose the one currently open. |
| The first backup asks for a project after every restart | Find the choice key with `/mb status`, then pin the project with `/mb status fix <choice>`. |
| Dedicated restore reports `UNCERTAIN` | Keep the server offline, look up the original operation in the backup application, and confirm the world is safe to open before restarting. [Server setup and recovery](./minebackup-mod.md#server-restore) |

External tools using the parameterized KnotLink interface (v2) can query `GET_CAPABILITIES` and inspect the target with `LIST_BACKUPS`. Percent-encode dynamic filenames and use `request_id` to look up the original result. [External tool examples](./knotlink-mod.md)

Use the matching workflow for Java, Bedrock or ordinary folders. Close the game for complete Bedrock file backups. MineRewind provides Java maps, player NBT handling and hot coordination.

## Recover and report

For recovery requests, keep original files and logs and complete the app's diagnostic steps. Record app, plugin and game component versions, time, target path, steps and observed result when reproducing an issue.

For maps, include dimension, coordinates and chunk status. For merging, include the policy and conflict item. Keep the game's error log for loading issues to help identify the affected data.

See [hot backup](/en/docs/guides/minecraft/hot-backup), [hot restore](/en/docs/guides/minecraft/hot-restore), [maps](/en/docs/guides/minecraft/world-preview) and [world merging](/en/docs/guides/minecraft/world-merge).

<span id="60-second-chain-health-check" />
<span id="diagnostic-command-template" />
<span id="related-links" />
<span id="still-not-solved" />
<span id="symptom-1-saves-are-not-discovered" />
<span id="symptom-2-hot-backup-coordination-does-not-trigger" />
<span id="symptom-3-hot-restore-is-cancelled-midway" />
<span id="symptom-4-specified-backup-restore-fails" />
<span id="symptom-5-player-state-is-abnormal-after-restore" />
<span id="symptom-to-source-map" />

<span id="check-the-chain" />
<span id="diagnostics" />
<span id="missing-saves-or-wrong-edition" />
