---
title: Death Rewind
description: Request the backend-selected world version from the death screen in Fabric singleplayer and LAN-host games
reviewed_baseline: "1.10-api3.17"
---

# Death Rewind

Death Rewind uses the in-game **MineBackup-Mod API v2** to request checkpoints and add a rewind action to the death screen. On a first-generation installation the mod connects to the MineBackup application through **Minecraft interop v3**. Install the add-on and mod in the game instance that hosts the world. [Connect the first-generation app](../minebackup-v1/knotlink-integration.md)

## Support and prerequisites

The checkpoint and death-screen workflow described here is for a singleplayer world or its LAN host. Choose matching game, loader, and add-on builds on the [Death Rewind releases page](https://github.com/Leafuke/DeathRewind/releases). The mod dependency in the loader is **MineBackup-Mod**. A desktop executable does not satisfy it.

## Installation

Configure a world in MineBackup, or in FolderRewind with MineRewind. Install the matching MineBackup-Mod and Death Rewind JARs and the loader dependencies listed by the release. Enter a test world, run `/mb status`, and create one ordinary mod backup before relying on automatic checkpoints.

## Periodic checkpoints

Death Rewind measures the interval in actual server ticks. The timer does not advance while:

- singleplayer is paused;
- the world is not running;
- a Death Rewind checkpoint request is already in flight; or
- the death screen is open.

When the interval is reached, Death Rewind requests a backup for the current world through MineBackup API v2 and passes its full/incremental mode and compression settings.

Only one Death Rewind request can exist at a time. If MineBackup is busy, the backend fails, or the request throws an error, the request is not queued or retried immediately; the next complete cycle tries again.

Death Rewind's timer and MineBackup's `/mb auto` schedule are independent. Both can be enabled, but MineBackup's world-operation gate prevents concurrent changes to the same world.

## Rewinding from the death screen

The death screen adds a “Rewind To A Few Minutes Ago” button below the vanilla buttons. It waits for a 20-tick anti-misclick delay and is enabled only when:

- the game is hosted by the local integrated server;
- MineBackup reports that the current world is operable;
- MineBackup has no other backup, catalog, or restore operation; and
- Death Rewind has not already submitted a restore request.

Clicking requests the recovery target selected by the connected backend. With FolderRewind, this is the active branch's unique tip, which may come from Death Rewind, JEA, automatic tasks or manual backups. MineBackup API handles saving, exit, restore and re-entry.

MineBackup-Mod coordinates saving, exit and rejoin with the selected backup application. If a request fails, Death Rewind reports the reason and releases the `forceDeathRewind` lock on the vanilla buttons.

## Default configuration

The first world session creates `config/death-rewind.json`:

```json
{
  "schemaVersion": 1,
  "enabled": true,
  "intervalMinutes": 5,
  "showBackupInfo": true,
  "forceDeathRewind": false,
  "backup": {
    "mode": "incremental",
    "compressionMethod": "zstd",
    "compressionLevel": 6
  }
}
```

| Field | Meaning |
| --- | --- |
| `enabled` | Enable Death Rewind for new server sessions |
| `intervalMinutes` | Checkpoint interval, from 1 to 1440 minutes |
| `showBackupInfo` | Show checkpoint results in chat |
| `forceDeathRewind` | Temporarily disable vanilla death buttons while rewind is available or submitted |
| `backup.mode` | `full` or `incremental` |
| `backup.compressionMethod` | `LZMA2`, `Deflate`, `BZip2`, or `zstd` |
| `backup.compressionLevel` | 1–22 for `zstd`; 0–9 for the other algorithms supported by the implementation |

Configuration is read only when the server session starts. Leave and re-enter the world after editing it. Invalid JSON, field types, enums, or ranges disable Death Rewind for that session without silently rewriting the original file.

## Archive retention and boundaries

Death Rewind checkpoints, JEA snapshots, and normal MineBackup/FolderRewind backups share the same archive-retention policy. Death Rewind has no independent quota, fixed slot, or protected archive.

If the first periodic checkpoint has not completed and the selected backup application has no archive for the current world, death-screen rewind fails. It also cannot promise an absolutely safe point before death because the latest archive may already contain damage or other world changes.

## Related documentation

- [Minecraft Guide Overview](/en/docs/guides/minecraft/overview)
- [MineBackup Integration Mod](/en/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin (Spigot/Paper)](/en/docs/guides/minecraft/minebackup-plugin)
- [Just Enough Accidents](/en/docs/guides/minecraft/just-enough-accidents)
- [Hot Restore Mechanism](/en/docs/guides/minecraft/hot-restore)

Run a full “create checkpoint → die → rewind → rejoin” drill in a test world before relying on the extension.
