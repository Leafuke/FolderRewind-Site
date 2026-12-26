---
title: Just Enough Accidents
description: Detect Minecraft hazards, create MineBackup incident snapshots, and manage safe anchors on Fabric 26.2 and Fabric 26.4
reviewed_baseline: "1.11.5-api3.28"
---

# Just Enough Accidents

Just Enough Accidents (JEA) detects hazards and asks the in-game MineBackup-Mod API to back up the world. The mod binds the selected first-generation MineBackup backend using Minecraft interop v3. [Set up the game link](../minebackup-v1/knotlink-integration.md)

JEA saves the incident state at detection time. Low-health or totem snapshots may include damage or a consumed totem. Choose an earlier historical version when you need earlier progress.

## Support and prerequisites

All five builds of [JEA 0.4.0](https://github.com/Leafuke/JustEnoughAccidents/releases/tag/v0.4.0) support singleplayer and LAN hosts. Create a versioned backup and install JEA with the [matching base mod](./minebackup-mod.md).

| Game and loader | Requirements | Dedicated servers and safe anchors |
| --- | --- | --- |
| Fabric 26.1–26.1.2 | Java 25, Loader 0.18.4+, Fabric API | No |
| Fabric 26.2 | Java 25, Loader 0.19.3+, Fabric API | Yes |
| Fabric 26.4 | Java 25, Loader 0.20.1+, Fabric API 0.169.3+26.4 or later for 26.4 | Yes |
| NeoForge 1.21–1.21.8 | Java 21, NeoForge 21.0.167+ | No |
| Forge 1.20–1.20.4 | Java 17, Forge 46+ | No |

FolderRewind 1.11.5 needs MineBackup-Mod 4.0.2 or later. For Forge 1.20.2–1.20.4 use the historical combination in the base mod guide.

## Initial detectors

These detectors are enabled by default.

1. Predicted fatal fall.
2. Low air supply.
3. Lava without fire resistance.
4. Low remaining Elytra durability while gliding.
5. Low effective health, including absorption.
6. A successfully triggered totem.
7. A primed creeper near the player.
8. TNT about to explode, excluding underwater TNT by default.
9. A pet with dangerously low health.
10. Scoreboard requests emitted by data packs or command blocks.

Low-air detection checks whether the player's eyes are underwater or in a bubble column and whether the player can breathe underwater under vanilla rules. Effective health triggers at 2 or lower by default and rearms at 4. Pet distance uses a three-dimensional radius. Staying in the same lava hazard triggers once.

Detections are sent through MineBackup API v2 to back up the current world. Once an archive is available, the integrated-server host can open the `/mb restore` confirmation flow from chat.

## Cooldown, coalescing, and retention

- Multiple incidents in the same tick merge into one world snapshot request.
- After MineBackup accepts a request, JEA enters the default 60-second global cooldown. If MineBackup rejects the request before accepting it, the next distinct hazard can trigger immediately.
- In-flight requests, cooldown requests, and backend rejections are not queued or retried.
- Incident snapshots, safe anchors, and regular backups use the bound project's retention policy.

### First scan after restoring an incident snapshot

After restoring an incident snapshot with a confirmed receipt to the same world path, JEA checks the player, dimension, hazard type, and source on the player's first scan. An exact match for an ongoing hazard remains in its triggered state. Detection still protects against a hazard encountered again after becoming safe, a new hazard, or a hazard affecting another player. Totems and scoreboard requests trigger from their respective events.

With no valid receipt, the first scan protects normally. This includes older archives, worlds copied to another path, and cases where cleanup in the original running world is still unconfirmed. JEA keeps the latest 1,024 confirmed receipts per actual world path. The bound project's retention policy continues to govern the archives themselves.

## Scoreboard trigger

A data pack or administrator creates the objective and sends a request with these commands.

```mcfunction
scoreboard objectives add jea_request dummy
scoreboard players add #global jea_request 1
```

JEA merges all values greater than or equal to 1 into one request and resets the `#global` score to 0 before submitting. If cooldown or backend availability prevents the request, the score is not restored or queued.

## Default configuration

The first world session creates `config/just-enough-accidents.json` with these defaults for the shared settings.

```json
{
  "schemaVersion": 1,
  "enabled": true,
  "cooldownSeconds": 60,
  "backup": {
    "mode": "incremental",
    "compressionMethod": "zstd",
    "compressionLevel": 6
  },
  "detectors": {
    "fatalFall": { "enabled": true },
    "lowAir": {
      "enabled": true,
      "triggerAir": 60,
      "rearmAir": 200
    },
    "lava": { "enabled": true },
    "elytra": {
      "enabled": true,
      "remainingDurability": 10
    },
    "lowHealth": {
      "enabled": true,
      "effectiveHealth": 2.0
    },
    "totem": { "enabled": true },
    "creeper": {
      "enabled": true,
      "normalRadius": 6.0,
      "chargedRadius": 12.0
    },
    "tnt": {
      "enabled": true,
      "radius": 12.0,
      "maxFuseTicks": 40,
      "excludeUnderwater": true
    },
    "petDanger": {
      "enabled": true,
      "radius": 32.0,
      "healthThreshold": 0.25
    }
  },
  "scoreboard": { "enabled": true }
}
```

Configuration is read only at server-session startup. Leave and re-enter the world after editing. Invalid JSON, enums, or ranges preserve the original file and disable JEA for the current session.

<span id="not-included-in-020" />

## Safe anchors and dedicated servers

This feature is available on Fabric 26.2 and Fabric 26.4. By default, JEA checks whether the bound active branch needs a `[JEA SAFE]` backup after 30 seconds with at least one eligible player online and no known hazards. The default refresh interval for a confirmed anchor is 30 minutes. If the backend reports no changes, the refresh counts only if the catalog still has a usable anchor. Both targets expose `safeAnchor.enabled`, `safeAnchor.quietSeconds`, and `safeAnchor.refreshMinutes`, which default to `true`, `30`, and `30` respectively.

After an incident, JEA offers the newly created incident snapshot first, then looks for a locally available anchor from the current binding that predates the first detection. It can look for an existing anchor even when the incident produces no new snapshot. When an anchor write is already under way, the incident batch waits up to two seconds before expiring. Where dedicated-server restore is available, the button suggests a chat command. An authorized player sends it and MineBackup checks permissions.

### Safe anchor commands

The integrated server host or a command source with vanilla administrator permission can check and resolve unconfirmed records.

| Command | Action |
| --- | --- |
| `/jea anchor status` | Show anchor write status and the local UUID of the unconfirmed record |
| `/jea anchor resolve <record-id>` | After verifying that the original operation has stopped, use the record ID shown by `status` to clear the wait and let the normal quiet period run again |

When JEA can identify the original operation, it checks the receipt using the original backend and the current world record. JEA backup writes wait for a confirmed terminal result or manual resolution. Resolution clears the wait, and MineBackup remains the source for the original operation's outcome.

<a id="release-candidate-checks-in-game" />

## In-game checks

1. Trigger a persistent hazard in a test world and observe acceptance and archive feedback. It should trigger once while the same hazard persists. After reaching safety and waiting out the cooldown, encounter the hazard again to trigger a fresh request.
2. Restore an incident snapshot with a receipt to the same world path. Check that only the exact matching hazard stays triggered on the first scan. Restore an archive without a receipt or copy the world to another path to check that first-scan protection works normally.
3. On Fabric 26.2 and Fabric 26.4, verify the quiet period, the anchor's availability and position before the incident, and unconfirmed status and maintenance after `resolve`. On a dedicated server, verify that an authorized player must send the restore command.

## Related documentation

- [Minecraft Guide Overview](/en/docs/guides/minecraft/overview)
- [MineBackup Integration Mod](/en/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin (Spigot/Paper)](/en/docs/guides/minecraft/minebackup-plugin)
- [Death Rewind](/en/docs/guides/minecraft/death-rewind)
- [FolderRewind filters and backup modes](/en/docs/guides/filters)
