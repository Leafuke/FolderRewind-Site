---
title: Just Enough Accidents
description: Detect high-risk Minecraft states and create MineBackup incident snapshots
reviewed_baseline: "1.10-api3.17"
---

# Just Enough Accidents
Just Enough Accidents (JEA) detects hazards and asks the in-game MineBackup-Mod API to back up the world. The mod binds the selected first-generation MineBackup backend using Minecraft interop v3. [Set up the game link](../minebackup-v1/knotlink-integration.md)

JEA saves the incident state at detection time. Low-health or totem snapshots may include damage or a consumed totem. Choose an earlier historical version when you need earlier progress.

## Support and prerequisites

Install the JEA and MineBackup-Mod builds listed for your game and loader, plus Fabric API when using Fabric. Bind a world in MineBackup or configure FolderRewind with MineRewind. The Fabric 26.2 build supports dedicated servers and world-level safe anchors. Other documented targets (Fabric 26.1, NeoForge 1.21 and Forge 1.20) use the incident snapshot workflow in singleplayer or on a LAN host. [Downloads and requirements](https://github.com/Leafuke/JustEnoughAccidents/releases)

## Initial detectors

The default detector set includes:

1. Predicted fatal fall.
2. Low air supply.
3. Lava without fire resistance.
4. Low remaining Elytra durability while gliding.
5. Low effective health, including absorption.
6. A successfully triggered totem.
7. A primed creeper near the player.
8. TNT about to explode; underwater TNT is excluded by default.
9. A pet with dangerously low health.
10. Scoreboard requests emitted by data packs or command blocks.

Detections are sent through MineBackup API v2 to create a backup for the current world. After a successful archive, the world owner receives clickable restore text that invokes MineBackup's existing `/mb restore` confirmation flow.

## Cooldown, coalescing, and retention

- Multiple incidents in the same tick merge into one world snapshot.
- After MineBackup accepts a request, JEA enters the default 60-second global cooldown; an immediate rejection does not consume it.
- In-flight requests, cooldown requests, and backend rejections are not queued or retried.
- Snapshots use the retention settings of the bound project.
- Frequent incidents can normally clean older archives; JEA has no separate quota, fixed slot, or protected slot.

## Scoreboard trigger

JEA does not create the scoreboard objective automatically. A data pack or administrator can run:

```mcfunction
scoreboard objectives add jea_request dummy
scoreboard players add #global jea_request 1
```

JEA merges all values greater than or equal to 1 into one request and resets the `#global` score to 0 before submitting. If cooldown or backend availability prevents the request, the score is not restored or queued.

## Default configuration

The first world session creates `config/just-enough-accidents.json`:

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

Configuration is read only at server-session startup; leave and re-enter the world after editing. Invalid JSON, enums, or ranges preserve the original file and disable JEA for the current session.

<span id="not-included-in-020" />

## Safe anchors and dedicated servers

On the Fabric build with safe-anchor support, JEA requests a `[JEA SAFE]` backup after a quiet period with eligible players online. For an incident it can offer an anchor from before the first detection. Anchors share the history retention policy with ordinary backups. On a dedicated server the restore action suggests a command in chat. The player sends it and the mod checks permissions. The incident itself never triggers an automatic restore.

## Related documentation

- [Minecraft Guide Overview](/en/docs/guides/minecraft/overview)
- [MineBackup Integration Mod](/en/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin (Spigot/Paper)](/en/docs/guides/minecraft/minebackup-plugin)
- [Death Rewind](/en/docs/guides/minecraft/death-rewind)
- [FolderRewind filters and backup modes](/en/docs/guides/filters)

Observe one detector, archive, and manual-restore flow in a test world before tuning thresholds for a modpack.
