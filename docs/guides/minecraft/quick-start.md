---
sidebar_position: 2
title: "Minecraft 快速开始"
description: "启用内置 MineRewind，自动发现或手选 Java 与 Bedrock 世界，检查来源与备份位置，完成第一次备份、还原和地图浏览。"
reviewed_baseline: "development-1.11-api3.25"
---

# Minecraft 快速开始

<span id="步骤-1安装插件" />
<span id="安装并启用" />

## 1. 启用 MineRewind

想在 Java 版 Minecraft 里输入指令备份世界，可以直接使用 FolderRewind 的入门预设。

1. 在托管世界的 Windows 电脑上打开「设置 → 预设」，展开「入门预设」，点击「Minecraft 入门预设」中的「一键安装」。
2. 预设会启用内置的 MineRewind，并连接电脑上已有的 KnotLink 服务。如果预设找不到兼容的服务，就会提示你下载并打开 KnotLink 安装器。按安装器的提示完成安装后，预设会连接服务。
3. 查看预设列出的各步结果。准备就绪后，继续在首页创建备份项目。游戏里的指令由 MineBackup-Mod 提供，创建项目后再安装对应的模组 JAR。[模组安装与首次备份](./minebackup-mod.md)

只打算在退出游戏后备份存档时，可以直接在「设置」的插件管理中启用内置 MineRewind。[插件管理与独立更新](../../plugins/using-plugins.md)

<span id="步骤-2扫描-minecraft" />
<span id="发现实例" />
<span id="多启动器与基岩版" />

## 2. 找到你的世界

从首页“新建备份项目 → Minecraft”进入，可以直接自动发现存档，也可以选择目录扫描。

- 自动发现会结合已知位置和记住的根目录。
- 手选可以使用启动器目录、游戏根、实例库、`saves`、`minecraftWorlds` 或单个世界目录。
- 常见位置覆盖官方 Java、HMCL、PCL2、PCLCE、Prism Launcher、Modrinth App、网易与 Bedrock；便携或自定义位置可手动补充。

勾选要备份的世界，特别是不同实例里有同名世界时，请核对完整路径和版别。填好项目名，在存档目录外选择备份位置，再确认创建。要按日期查看和还原每次备份，请在项目的「备份方式」中选择「版本备份」。

<span id="步骤-3验证一次备份" />
<span id="首次验证" />

## 3. 保存与还原

装好模组后，打开 Java 世界并执行 `/mb status`，查看刚才创建的项目。输入 `/mb backup 第一次备份`，等聊天显示成功后，用 `/mb list backups` 按备注找到这条记录。要从桌面试一次还原，可以退出游戏，创建一份 Full 备份，再从历史中将该版本恢复到测试目录。

Java 世界可以继续打开[地图预览](/docs/guides/minecraft/world-preview)，浏览维度和玩家位置。Bedrock 操作前保持游戏关闭，使用普通文件备份与还原。

<span id="下一步" />
<span id="推荐设置" />

## 4. 加入日常设置

确认流程后设置[自动备份](/docs/guides/automation)、[保留数量](/docs/guides/backup-modes)和[云副本](/docs/guides/cloud-archive)。游戏中操作时，按[热备份](/docs/guides/minecraft/hot-backup)准备 KnotLink 与游戏侧组件。

MineRewind 的 `AutoDiscoverSaves` 默认开启，`AutoCreateConfigs` 和 `PreservePlayerData` 默认关闭。按需要在插件设置中调整；玩家保留见[热还原指南](/docs/guides/minecraft/hot-restore)。

## 两台电脑轮流玩同一个 Java 世界 {/* #两台电脑轮流玩同一个-java-世界1110 */}

两台电脑都启用 MineRewind，并准备兼容的游戏实例。双方选择同一项目、来源和分支，各自指定本机的完整 Java 世界目录。要接替对方在原世界继续玩，需直接选择 Windows 本机固定 NTFS 卷上的世界目录。轮到哪一方发送，哪一方就需要云端写权限。只打算下载一份存档查看的朋友可以使用只读账号。

1. 在 A 保存并退出世界。在历史页选择“发送当前世界进度”，核对来源、分支和目标。待提示进度已发布后再通知 B。遇到网络中断，可以从“待发送的世界接力”继续原任务。
2. 在 B 退出游戏，选择“接收世界进度”。核对交接的版本并下载。此时仍可放弃，或另存一份在测试实例中试开。要在已有世界继续，确认本机路径和环境后选择应用。本机有未备份的改动时，先按提示保存到保全分支。
3. 等应用完成后再在 B 打开世界。玩完保存退出，由 B 发送、A 接收。若看到多个分支尖端，请先检查各侧进度。较早的回执仍可恢复为副本。合并步骤见[世界合并](/docs/guides/minecraft/world-merge)。
