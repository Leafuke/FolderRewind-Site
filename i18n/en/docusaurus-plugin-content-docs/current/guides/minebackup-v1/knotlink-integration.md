---
sidebar_position: 13
title: "Connect Minecraft to MineBackup"
description: "Connect the local service and game mod to the correct world, check the binding on desktop or CLI, and verify a coordinated backup and restore."
reviewed_baseline: "minebackup-1.17.0"
---

# Connect Minecraft to MineBackup

MineBackup writes and restores archives. The game saves the world, releases its files, and reopens it when permitted. They communicate through the local KnotLink service and bind the same world using Minecraft interop v3.

<span id="version-and-service-requirements" />

<span id="recommended-headless-server-entry-point" />

## Install and select the world {/* #install */}

[MineBackup 1.17.0](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0) requires a game component with v3 support. Its [interop notes](https://github.com/Leafuke/MineBackup/blob/v1.17.0/docs/headless-cli.md) use Fabric 26.1. The [MineBackup-Mod 4.0.2 guide](https://github.com/Leafuke/MineBackup-Mod/blob/v4.0.2/README.md) lists MineBackup 1.17.0+ and its [downloads](https://github.com/Leafuke/MineBackup-Mod/releases/tag/v4.0.2) include `minebackup-fabric-26.1-4.0.2.jar`. This example uses that combination with the matching Fabric API. Test other loaders on a practice world. FolderRewind’s minimum versions apply separately.

1. Install MineBackup and [KnotLinkService](https://github.com/KnotLink-Protocol/KnotLinkService/releases) on the machine that stores the world. Add the actual world to a backup configuration and enable game integration.
2. Put the matching [MineBackup-Mod](../minecraft/minebackup-mod.md) and dependencies in the host or server’s `mods` folder. Components using only the shared v2 endpoint cannot bind worlds. For Spigot/Paper, check the [historical plugin and preview limits](../minecraft/minebackup-plugin.md) first.
3. Run the desktop app or start a network-enabled [`serve` process](./cli/serve.md) under the account hosting the world. Starting it with `--no-network` disables game integration.

<span id="check-capabilities-first" />

<span id="unsupported-extensions" />

## Check the connection and target {/* #bind */}

Use **Check game link** in desktop settings or the CLI’s `serve status` to inspect the listener. In the world, run `/mb status` and check which project matches it. Select the intended project if more than one matches. If archive directories conflict, give the affected sources distinct backup destinations and check again.

<span id="common-current-world-commands" />

<span id="correlate-events" />

<span id="minimum-integration-drill" />

## Try it on a test world {/* #exercise */}

1. In a bound modded test world, run `/mb backup link-test`. Wait for completion, then use `/mb list backups` to check the time, comment, and resulting archive.
2. Select that backup and request a restore. The game saves and exits. The backend waits for release of the files and completes the restore before authorizing reopening. If the outcome is uncertain, check the operation receipt and logs before restarting the server.
3. If this configuration has cloud sync enabled, open `/mb cloud upload` and select the backup marked `link-test`. Use the operation identifier from the acceptance message to check the final result. You can also check the upload in the application logs. [Cloud archive](./cloud-archive.md)
