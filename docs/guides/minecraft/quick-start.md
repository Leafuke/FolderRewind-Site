---
sidebar_position: 2
title: "Minecraft 快速开始"
description: "启用内置 MineRewind，自动发现或手选 Java 与 Bedrock 世界，检查来源与备份位置，完成第一次备份、还原和地图浏览。"
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft 快速开始

<span id="步骤-1安装插件" />
<span id="安装并启用" />

## 1. 启用 MineRewind

用一份测试存档练习。**离线 Java 或基岩版**先关闭游戏，在[插件中心](../../plugins/using-plugins.md)启用内置 MineRewind，再从第 2 步开始。**想在 Java 版聊天中备份**，先完成下面的预设。

1. 在托管世界的 Windows 电脑上打开「设置 → 预设」，展开「入门预设」，点击「Minecraft 入门预设」中的「一键安装」。
2. 预设会启用内置的 MineRewind，并连接电脑上已有的 KnotLink 服务。如果预设找不到兼容的服务，就会提示你下载并打开 KnotLink 安装器。按安装器的提示完成安装后，预设会连接服务。
3. 查看预设列出的各步结果。准备就绪后，继续在首页创建备份项目。游戏里的指令由 MineBackup-Mod 提供，创建项目后再安装对应的模组 JAR。[模组安装与首次备份](./minebackup-mod.md)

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

| 选择的方式 | 这样检查第一份备份 |
| --- | --- |
| Java 联动 · 版本备份 | 装好模组，打开测试世界，用 `/mb status` 核对项目。输入 `/mb backup 第一次备份`，等待成功，再用 `/mb list backups` 按备注找记录。按[方块练习](./minebackup-mod.md#restore-world)验证还原。 |
| 文件夹副本 | 从桌面手动备份，完成后选「打开副本」，检查世界目录和 `level.dat`。副本更新同一目录，没有按日期排列的版本列表。在线更新见[热备份](./hot-backup.md)。 |
| 离线 Java 或基岩版 · 版本备份 | 保持游戏关闭，在桌面创建一份 Full 备份。在历史中按时间找到它，用「分享此版本」导出到独立目录。将导出的世界副本放入兼容的测试实例，检查建筑与玩家位置。 |

不要覆盖日常使用的存档。Java 世界还可以打开[地图预览](./world-preview.md)。完成练习并配置好云端后，再尝试[双机接力](#两台电脑轮流玩同一个-java-世界1110)。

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
