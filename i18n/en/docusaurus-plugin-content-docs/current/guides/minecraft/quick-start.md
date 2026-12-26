---
sidebar_position: 2
title: "Minecraft quick start"
description: "Enable bundled MineRewind, discover or select Java and Bedrock worlds, check paths and complete your first backup, restore and map preview."
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft quick start

<span id="step-1-install-plugin" />
<span id="install-and-enable" />

## 1. Enable MineRewind

Use a practice save. **Offline Java or Bedrock** players can close the game, enable bundled MineRewind in the [Plugin center](../../plugins/using-plugins.md) and skip to step 2. **For backups from Java chat**, complete the preset below.

1. On the Windows computer hosting the world, open **Settings → Presets**, expand **Starter presets**, and click **Install preset** under **Minecraft starter preset**.
2. The preset prepares and enables the bundled MineRewind plugin and connects to your local KnotLink service. It reuses a compatible installation. If you see download and launch prompts, confirm them and finish the KnotLink installer.
3. Check the results shown for each step, then return to Home to create a backup project. Once the project is ready, install the MineBackup-Mod JAR for your game to use the chat commands. [Mod installation and first backup](./minebackup-mod.md)

<span id="step-2-scan-minecraft" />
<span id="discover-instances" />
<span id="launchers-and-bedrock" />

## 2. Find your worlds

Open New backup project → Minecraft from Home. Discover saves automatically or select a directory to scan.

- Automatic discovery combines known locations and remembered roots.
- Select a launcher directory, game root, instance library, `saves`, `minecraftWorlds` or one world.
- Common locations cover official Java, HMCL, PCL2, PCLCE, Prism Launcher, Modrinth App, NetEase and Bedrock. Add portable or custom locations manually.

Select the world and check its edition and full path, particularly if two instances contain worlds with the same name. Enter a project name, choose a backup destination outside the save folder, and confirm. To keep dated restore points, select **Version history** as the project's backup method.

<span id="step-3-verify-one-backup" />
<span id="validate" />

## 3. Back up and restore

| Backup method | How to check the first backup |
| --- | --- |
| Java integration · Version history | Install the mod and open the test world. Check the project with `/mb status`. Run `/mb backup First backup`, wait for success and find the comment with `/mb list backups`. Try the [block placement exercise](./minebackup-mod.md#restore-world). |
| Folder copy | Run a manual backup from the desktop. Select **Open copy** and check the world folder and `level.dat`. Updates replace the same copy, so there is no dated list. See [hot backup](./hot-backup.md) for updates while playing. |
| Offline Java or Bedrock · Version history | Keep the game closed. Create a Full backup from the desktop, find it by time in History and use **Share this version** to export it separately. Put a copy of the exported world in a compatible test instance and check builds and player positions. |

Keep your usual save untouched. Java players can also open the [map preview](./world-preview.md). After this exercise and cloud setup, try [taking turns on two computers](#take-turns-playing-one-java-world-on-two-computers-1110).

<span id="next-steps" />
<span id="recommended-settings" />
<span id="next" />

## 4. Add everyday settings

After confirming the workflow, configure [automation](/en/docs/guides/automation), [retention](/en/docs/guides/backup-modes) and [cloud copies](/en/docs/guides/cloud-archive). For in-game operations, prepare KnotLink and game components using [hot backup](/en/docs/guides/minecraft/hot-backup).

`AutoDiscoverSaves` defaults to enabled; `AutoCreateConfigs` and `PreservePlayerData` default to disabled. Change these in plugin settings as needed. See [hot restore](/en/docs/guides/minecraft/hot-restore) for player preservation.

## Take turns playing one Java world on two computers {/* #take-turns-playing-one-java-world-on-two-computers-1110 */}

Enable MineRewind and prepare a compatible game instance on each computer. Choose the same project, source and branch on both, and point each computer at its own complete Java world. To apply the handoff to an existing world, select the world folder itself on a fixed local Windows NTFS volume. Each player needs cloud write access when it is their turn to send. Someone who just wants to download a copy can use a read-only account.

1. Save and exit the world on A. In History, choose **Send current world progress** and check the source, branch and destination. Tell B once the app confirms publication. After a network interruption, resume the original task from **Pending world handoffs**.
2. Exit the game on B and select **Receive world progress**. Review and download the version. You can leave at this point or export a separate copy to try in a test instance. To continue in an existing world, confirm the local path and environment, then apply. If local changes need a backup first, follow the prompt to preserve them on a separate branch.
3. Open the world on B after application finishes. Once you have played, save and exit, then send from B and receive on A. If multiple tips are present, review each side. An older receipt can still be recovered to a separate folder. See [merge Minecraft worlds](/en/docs/guides/minecraft/world-merge).
