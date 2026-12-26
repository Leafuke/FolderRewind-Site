---
sidebar_position: 2
title: "Back up and restore a world with MineBackup-Mod"
description: "Back up a Java world from chat, choose a restore point, schedule reminders, switch branches, upload backups, and configure a dedicated server's restart script."
reviewed_baseline: "1.11.5-api3.28"
---

# Back up and restore a world with MineBackup-Mod

MineBackup-Mod lets you save progress and roll back a Minecraft Java world from chat. The mod saves the world before a backup. The backup application on the host computer or dedicated server writes the files to your chosen destination.

<span id="how-the-components-fit-together" />
<span id="support-matrix" />
<span id="prerequisites-and-installation" />

## Install on the instance hosting the world

Java integration with FolderRewind 1.11.5 requires **MineBackup-Mod 4.0.2 or later**. On [Modrinth](https://modrinth.com/mod/minebackup/versions), filter 4.1.0 by loader and game version. Each range below has its own JAR.

| Loader | Minecraft versions for 4.1.0 |
| --- | --- |
| Fabric | 1.21–1.21.1, 1.21.2–1.21.4, 1.21.5–1.21.8, 1.21.11, 26.1–26.1.2, 26.2, 26.3, 26.4.x |
| NeoForge | 1.21–1.21.1, 1.21.2–1.21.4, 1.21.5–1.21.8, 26.1–26.1.2 |
| Forge | 1.20–1.20.1 |

For example, Fabric 1.21.4 needs `minebackup-fabric-1.21.2-1.21.4-4.1.0.jar` and the matching Fabric API. **Forge 1.20.2–1.20.4** is no longer maintained. Keep the Forge build from [GitHub 4.0.2](https://github.com/Leafuke/MineBackup-Mod/releases/tag/v4.0.2) for these versions ([declared range](https://github.com/Leafuke/MineBackup-Mod/blob/v4.0.2/Forge/Forge-1.20/gradle.properties)). Test it on a practice world. Avoid downgrading a world to install a newer mod.

1. On Windows, run the Minecraft starter preset in FolderRewind and create a project for the world you play in. Choose **Version history** if you want to select restore points by date in chat. A folder-copy project updates its copy in place. You can also use the original MineBackup application. Its first-run wizard lets you select your saves and install KnotLink. Leave the application running on the machine hosting the world. [FolderRewind quick start](./quick-start.md) · [Download MineBackup](https://github.com/Leafuke/MineBackup/releases) · [Bind a world in MineBackup](../minebackup-v1/knotlink-integration.md)
2. Download the JAR for your loader and game version. For singleplayer or LAN, put it in the host's game instance under `mods`. For a dedicated server, use the server's `mods` directory. Install the matching Fabric API on Fabric. Spigot and Paper servers use MineBackupPlugin. [Mod downloads](https://modrinth.com/mod/minebackup/versions) · [Spigot/Paper guide](./minebackup-plugin.md)
3. Enter the world and run `/mb status`. Check the project name and source directory against the save you opened. Guests with browse permission can use the backup list from vanilla clients. Installing the mod on a guest client adds settings, command suggestions with dates and comments, and automatic LAN reconnection after a restore.

Finish pending restores and rejoins before upgrading. Close the instance, keep the configuration and remove the old JAR. Install one matching mod per instance and use one backup application per world. If `status` finds the wrong world, close it, check both paths and bind again.

<span id="in-game-commands" />
<span id="hot-backup-flow" />

## Back up the current world and choose a project

Before heading to the End, for example, run `/mb backup Before the Ender Dragon fight`. Since mod version 4.0.1, discovery skips confirmed offline instances. With no pin, a single matching online project starts the backup immediately. When several projects match, chat shows the application, project, and folders each one covers. Select the project you want. The backup continues with your original comment. The choices expire after two minutes. If you lack permission, ask the host or an administrator to select a project, then run the backup again.

After a versioned backup, run `/mb list backups` and find the record by date and comment. Hover to see its filename. If the files were unchanged, the previous restore point still applies. For a folder copy, use [Open copy](./hot-backup.md) on the desktop.

The selection applies to everyone in this world session. To keep using the same project after a restart, run `/mb status`, then use the choice key it shows with `/mb status fix <choice>`. Use `/mb status select <choice>` for a temporary selection. If the pinned project is offline, start its backup application or run `/mb status ask` to clear the pin and match again. Pin the project before scheduling unattended backups if several match. A scheduled backup that needs a selection waits until the next scheduled attempt. [Full command list](https://github.com/Leafuke/MineBackup-Mod/blob/v4.0.2/README.md#commands)

### Check a task

Use `/mb status` to check the connection and binding. For cloud jobs, use **Check task** in chat or `/mb cloud status <domain> <operation>`. If you switched projects, check the original task ID in the original backup application. Keep the world closed while a restore is uncertain. Do not resubmit it.

<span id="hot-restore-flow" />

## Restore a world from chat {/* #restore-world */}

1. Try the procedure on a test save. Make a backup, place a block, then run `/mb list backups`. Find the entry from before you placed the block and click **Restore** on that row. On a dedicated server, configure the restart script below before your first restore.
2. The default countdown is 10 seconds. If you selected the wrong version, cancel with `/mb stop`. Use `/mb confirm` to submit immediately. Once submitted, the mod saves and closes the world so the backup application can restore the selected version.
3. The singleplayer or LAN host rejoins when the backup application allows the world to reopen. Go back to where you placed the block and check that the area matches the backup. On a dedicated server, reconnect after startup completes.

## Schedule backups or reminders

Run `/mb auto start 30 backup` to back up the current world every 30 minutes. To choose the moment yourself, use `/mb auto start 30 remind`. Online players receive a reminder and anyone with backup permission can click **Back up now**. Run `/mb auto status` to check the next run or `/mb auto stop` to stop the schedule. The plan is stored outside the world folder and survives a restore.

On a modded client, open settings with `/mbconfig`. The host can edit the plan under **General → Current world automation** and choose a project under **General → Link status**. The host controls join notifications with `automation.joinStatusNotification.mode` in `config/minebackup.properties`. The default, `ALWAYS`, shows the plan status on join. Choose `ENABLED_ONLY` to show it while backups or reminders are scheduled, or `NEVER` to hide it. Reopen the world or restart the server after editing the file.

Singleplayer and LAN hosts have command access. Dedicated servers grant access at operator level 2 by default. Fabric 1.21.11, Fabric 26.x, and NeoForge 26.1 also support individual command permission nodes. Changing projects requires both browse and target-restore access. Cloud upload and cloud history pull can be granted separately. Run `/mb help` to see the commands available to you.

## Find a backup by its comment

Before rebuilding a village, for example, run `/mb backup Before rebuilding` and wait for the completion message. Open `/mb list backups` and look for that comment and time on the current branch. On a client with command suggestions, you can also filter the suggestions for `/mb restore` or `/mb cloud upload` by comment. If you choose to restore, check which world the confirmation identifies before allowing the replacement.

## Browse branches and use cloud backups

On a FolderRewind project that supports branches, `/mb list backups` opens on the active branch. You can browse another branch without changing anyone else's view. If you restore an entry from that branch, the confirmation identifies the world you will overwrite and the branch that will stay active.

To continue playing on another branch, run `/mb checkout` to list branches and `/mb checkout <branch>` to preview the switch. Check the branch, target version, and safety snapshot for unbacked changes before confirming. The world saves, closes, and reopens on the selected branch.

Configure cloud storage in the backup application. Run `/mb cloud upload` and select a version to upload. To see history published by another device, run `/mb cloud sync-history`. Click **Check task** in chat to see the sync progress or result. Hover over the link to see the full query command. The server console prints that command directly.

With 4.1.0 and FolderRewind 1.11.5, turn on [automatic downloads before restore](../cloud-recovery.md). Select an eligible version in `/mb list backups` or the suggestions for `/mb restore`. The desktop app downloads and verifies dependencies before asking the game to save and exit. If unavailable, download and verify the files on the desktop first.

<span id="dedicated-server-sidecar-restore" />

## Restart a dedicated server after a restore {/* #server-restore */}

Open the server's `config/minebackup.properties` and enter the script you normally use to start this server. For example, use these settings on Windows if your startup script is `run.bat` in the server's working directory.

```properties
dedicatedRestore.mode=SIDECAR
dedicatedRestore.restartScript=run.bat
```

On Linux or macOS you can use `run.sh`. An absolute path also works. With an empty setting, the working directory must contain exactly one recognized script. Windows recognizes `start.bat`, `start.cmd`, `run.bat`, and `run.cmd`. Linux and macOS recognize `start.sh` and `run.sh`. Restart the server to load the settings. Turn off automatic restart on process exit in your hosting panel so the server stays offline while the backup application writes to the world.

When you run `/mb restore` for the current world, the mod checks the script and saves the world. It shuts down the server after the bundled helper process, the Sidecar, confirms it can take over. The Sidecar waits for the old process to exit and checks three times in succession that the world files have been released. It launches the script at most once, after the backup application confirms the disk outcome and permits reopening. Dedicated branch switches use the same script.

<span id="common-boundaries" />

If you see `UNCERTAIN`, keep the server offline. Look up the original operation in the backup application and confirm the restored or rolled-back world is safe to open before starting the server. At `RESTART_STARTED`, the script has launched. Players can join once the new server log shows that startup is complete. [Troubleshoot connection and restore problems](./troubleshooting.md)

## Development preview · MineBackup-Mod 4.2.0 {/* #preview-420 */}

These commands are in development. The installation steps for 4.1.0 and 4.0.2 do not depend on them. On a released build, manage important versions in the backup application’s history.

### Protect a backup (4.2.0+)

Before updating a modpack, run `/mb backup-important Before the update`. You can also select **Protect** in `/mb list backups`. The commands are `/mb protect <backup>` and `/mb unprotect <backup>`. Confirm **Unprotect** to allow automatic cleanup again. A protection flag does not verify archive integrity. Folder-copy projects have no historical versions to protect.

On servers with permission nodes, creation requires both `backup` and `protect`. Changing a flag from the list requires both `browse` and `protect`. Existing host and administrator rules still apply.

The development build also supports `/mb task <domain> <operation>` for permitted tasks in the currently bound project and source.

The development build shows reminders at the start and at 5, 3, 2 and 1 seconds. Buttons on older messages apply only to the original task.

## Related documentation

[Hot backup](./hot-backup.md) · [Hot restore and player preservation](./hot-restore.md) · [Death Rewind](./death-rewind.md) · [Just Enough Accidents](./just-enough-accidents.md)
