---
sidebar_position: 20
title: "Minecraft troubleshooting"
description: "Check MineRewind, save paths, game coordination and archive dependencies to diagnose maps, regions, player preservation and world merge issues."
reviewed_baseline: "1.11.5-api3.28"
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

<span id="60-second-chain-health-check" />
<span id="diagnostic-command-template" />
<span id="symptom-1-saves-are-not-discovered" />
<span id="symptom-2-hot-backup-coordination-does-not-trigger" />
<span id="check-the-chain" />
<span id="missing-saves-or-wrong-edition" />
<span id="check-game-integration" />

## Check game integration {/* #game-link */}

| What you see in game | What to do |
| --- | --- |
| No `/mb` command | Check the mod is installed on the instance hosting the world. On a dedicated server, ask the administrator to check from the console. Players see commands according to their permissions. |
| `/mb status` reports a connection or protocol error | Start the backup app on the host and check the Minecraft starter preset results. FolderRewind 1.11.5 needs [mod 4.0.2 or later](./minebackup-mod.md) and Minecraft interop v3. |
| Connected, but no matching world | Compare the instance directory in the launcher to the project's source path. If two instances contain worlds with the same name, choose the one currently open. |
| The first backup asks for a project after every restart | Find the choice key with `/mb status`, then pin the project with `/mb status fix <choice>`. |
| Dedicated restore reports `UNCERTAIN` | Keep the server offline, look up the original operation in the backup application, and confirm the world is safe to open before restarting. [Server setup and recovery](./minebackup-mod.md#server-restore) |

External panels can check `GET_CAPABILITIES` and `LIST_VERSIONS` over v2. Writes to the current world use Minecraft interop v3. Look up the original `operationId` instead of resubmitting. [Compare the two interfaces](./knotlink-mod.md)

### Save warnings, fallback and failure {/* #capture-check */}

Check warnings about `session.lock` and the save receipt. Keep the last usable backup. For a missing binding or protocol error, check the instance path and mod version. After a timeout or fallback, wait for the task to end, save and exit normally and make a Full backup from the desktop. Check a recent build and player positions on a copy. Leave lock files in place. Always close Bedrock before backing up.

<span id="related-links" />
<span id="still-not-solved" />
<span id="symptom-3-hot-restore-is-cancelled-midway" />
<span id="symptom-4-specified-backup-restore-fails" />
<span id="symptom-5-player-state-is-abnormal-after-restore" />
<span id="symptom-to-source-map" />
<span id="diagnostics" />

## Recover and report

**Keep locally.** Save the original world, full paths, task ID and game and application logs. Stay offline if a restore outcome is unknown and check the original task for a confirmed restore or rollback.

**Share publicly.** Include OS, application, plugin, loader and mod versions, time, steps, expected result and actual result. For maps add the dimension and chunk status. For merges include the strategy and conflict type. Share only the relevant error text and remove usernames, paths, server addresses, tokens and player details.

See [hot backup](/en/docs/guides/minecraft/hot-backup), [hot restore](/en/docs/guides/minecraft/hot-restore), [maps](/en/docs/guides/minecraft/world-preview) and [world merging](/en/docs/guides/minecraft/world-merge).
