---
title: Death Rewind
description: Ask MineBackup to restore the latest backend version from the singleplayer or LAN host's death screen
reviewed_baseline: "1.11.5-api3.28"
---

# Death Rewind

Death Rewind uses the in-game **MineBackup-Mod API v2** to request checkpoints and add a rewind action to the death screen. On a first-generation installation the mod connects to the MineBackup application through **Minecraft interop v3**. Install the add-on and mod in the game instance that hosts the world. [Connect the first-generation app](../minebackup-v1/knotlink-integration.md)

## Support and prerequisites

[Death Rewind 2.2.0](https://github.com/Leafuke/DeathRewind/releases/tag/v2.2.0) provides timed checkpoints and death-screen rewind for singleplayer and LAN hosts. Match the add-on to the [base mod](./minebackup-mod.md) for FolderRewind 1.11.5.

| Game and loader | MineBackup-Mod |
| --- | --- |
| Fabric 26.1–26.1.2, 26.2, 26.4 | Matching 4.1.0 build and Fabric API |
| NeoForge 1.21–1.21.8 | 4.1.0 for the exact range |
| Forge 1.20–1.20.1 | 4.1.0 |
| Forge 1.20.2–1.20.4 | [Historical 4.0.2 Forge build](https://github.com/Leafuke/MineBackup-Mod/releases/tag/v4.0.2). This range is no longer maintained. |

Fabric 26.4 also requires Loader 0.20.1+ and Fabric API 0.169.3+26.4 or a later 26.4 build. Test older combinations on a copy. Avoid downgrading a world.

## Installation

Configure a world in MineBackup, or in FolderRewind with MineRewind. Install the matching MineBackup-Mod and Death Rewind JARs and the loader dependencies listed by the release. Enter a test world, run `/mb status`, and create one ordinary mod backup before relying on automatic checkpoints.

## Periodic checkpoints

Death Rewind counts ticks from the integrated server. The timer pauses in these cases.

- The world stops ticking, for example when singleplayer is paused.
- The host has died and is awaiting respawn.
- Checkpoint creation is manually paused.
- A Death Rewind checkpoint request is in flight.

While the host is alive and the world is ticking, timing continues when a LAN guest dies.

When the interval is reached, Death Rewind requests a backup for the current world through MineBackup API v2 and passes its full/incremental mode and compression settings.

Death Rewind keeps at most one checkpoint request in flight. When MineBackup is busy, the backend fails, or the request errors, the next attempt waits for a full interval.

Death Rewind's timer and MineBackup's `/mb auto` schedule are independent. MineBackup coordinates access to the world.

### Checkpoint commands

On an integrated server, the host, players with operator permission level 2 or higher, and the server console can use these commands.

| Command | Action |
| --- | --- |
| `/dr status` | Show checkpoint state and timing |
| `/dr pause` | Pause periodic checkpoints for this session |
| `/dr resume` | Clear manual pause. The timer still waits for the host to respawn and any checkpoint in flight to finish |
| `/dr interval <minutes>` | Set the interval to 1–1440 minutes for this session and reset the timer |

## Rewinding from the death screen

The host's death screen offers **Rewind to Latest Backup**. It respects the vanilla 20-tick input delay and becomes available under these conditions.

- The local player is the integrated server's host.
- MineBackup reports that the current world is operable and idle.
- The death screen can submit a new rewind request.

Clicking immediately requests the latest recovery target selected by the connected backend. With FolderRewind, this is the active branch's unique tip, which may come from Death Rewind, JEA, automatic tasks, or manual backups.

Rewind uses MineBackup's default feedback. MineBackup also coordinates saving, exit, restore, and rejoin. If a request is rejected, fails, or is cancelled, Death Rewind releases the `forceDeathRewind` lock on the vanilla buttons.

The vanilla buttons become available if the rewind result is unconfirmed. When the original backend and operation ID are known, Death Rewind makes a limited number of read-only checks. Choose **Check Rewind Result** to check that same operation. After a confirmed restore failure, you can request another rewind when the action is available again.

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
| `showBackupInfo` | Show periodic checkpoint results in chat |
| `forceDeathRewind` | Temporarily disable vanilla death buttons while rewind is available or submitted |
| `backup.mode` | `full` or `incremental` |
| `backup.compressionMethod` | `LZMA2`, `Deflate`, `BZip2`, or `zstd` |
| `backup.compressionLevel` | 1–22 for `zstd`, 1–9 for `BZip2`, and 0–9 for `LZMA2` and `Deflate` |

Configuration is read only when the server session starts. Leave and re-enter the world after editing it. Invalid JSON, field types, enums, or ranges disable Death Rewind for that session without silently rewriting the original file.

## Archive retention and boundaries

Death Rewind checkpoints, JEA snapshots, and regular MineBackup/FolderRewind backups share the bound project's archive-retention policy.

You can create a manual backup before the first periodic checkpoint. The latest archive may already contain damage or world changes. Choose an earlier version from the backup history if needed.

<a id="release-candidate-checks-in-game" />

## In-game checks

1. Create a manual backup in a test world. Use `/dr interval 1` and `/dr status` to watch a periodic checkpoint.
2. On LAN, have the guest and the host die separately. Verify that timing continues when the guest dies and that `/dr resume` clears only the manual pause while the host awaits respawn.
3. Enable `forceDeathRewind` in a test world. Verify that the vanilla buttons unlock after a failed rewind and that MineBackup shows feedback and rejoins the world after a successful one.
4. Simulate a submitted rewind whose final result is temporarily unavailable. Verify that the vanilla buttons remain usable and that automatic checks and **Check Rewind Result** only read the receipt for the original operation.

## Related documentation

- [Minecraft Guide Overview](/en/docs/guides/minecraft/overview)
- [MineBackup Integration Mod](/en/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin (Spigot/Paper)](/en/docs/guides/minecraft/minebackup-plugin)
- [Just Enough Accidents](/en/docs/guides/minecraft/just-enough-accidents)
- [Hot Restore Mechanism](/en/docs/guides/minecraft/hot-restore)
