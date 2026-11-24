---
sidebar_position: 2
title: "Minecraft 快速开始"
description: "启用内置 MineRewind，自动发现或手选 Java 与 Bedrock 世界，检查来源与备份位置，完成第一次备份、还原和地图浏览。"
reviewed_baseline: "development-1.11-api3.19"
---

# Minecraft 快速开始

## 1. 启用 MineRewind

打开设置的插件管理，查看内置 MineRewind 并启用，确认实际运行状态。独立更新也可使用官方目录或可信 `.frplugin`，见[插件管理](/docs/plugins/using-plugins)。

## 2. 找到你的世界

从首页“新建备份项目 → Minecraft”进入，可以直接自动发现存档，也可以选择目录扫描。

- 自动发现会结合已知位置和记住的根目录。
- 手选可以使用启动器目录、游戏根、实例库、`saves`、`minecraftWorlds` 或单个世界目录。
- 常见位置覆盖官方 Java、HMCL、PCL2、PCLCE、Prism Launcher、Modrinth App、网易与 Bedrock；便携或自定义位置可手动补充。

勾选需要的世界，检查 Java／Bedrock 类型、完整路径与范围，填写项目名和独立备份位置，再确认摘要。多个实例可以分别创建项目。

## 3. 保存与还原

第一次练习使用世界副本，先退出游戏，再创建 Full 备份。打开历史找到该版本，恢复到测试目录，检查文件并在测试实例中加载。

Java 世界可以继续打开[地图预览](/docs/guides/minecraft/world-preview)，浏览维度和玩家位置。Bedrock 操作前保持游戏关闭，使用普通文件备份与还原。

## 4. 加入日常设置

确认流程后设置[自动备份](/docs/guides/automation)、[保留数量](/docs/guides/backup-modes)和[云副本](/docs/guides/cloud-archive)。游戏中操作时，按[热备份](/docs/guides/minecraft/hot-backup)准备 KnotLink 与游戏侧组件。

MineRewind 的 `AutoDiscoverSaves` 默认开启，`AutoCreateConfigs` 和 `PreservePlayerData` 默认关闭。按需要在插件设置中调整；玩家保留见[热还原指南](/docs/guides/minecraft/hot-restore)。

## 两台电脑轮流玩同一个 Java 世界（1.11.0）

两端启用 MineRewind 1.11.0，选择同一项目、来源和分支，各自指定本机世界目录。发送方需要云写权限；只想浏览或另存副本的一方可以使用只读账号。严格接力支持 Windows 本地固定 NTFS 卷上直接选中的完整 Java 世界。请自行准备兼容的游戏实例。

1. 在 A 保存并退出世界。在历史页选择“发送当前世界进度”，核对来源、分支和目标。待提示进度已发布后再通知 B。遇到网络中断，可以从“待发送的世界接力”继续原任务。
2. 在 B 退出游戏，选择“接收世界进度”。核对交接的版本并下载。此时仍可放弃，或另存一份在测试实例中试开。要在已有世界继续，确认本机路径和环境后选择应用。本机有未备份的改动时，先按提示保存到保全分支。
3. 等应用完成后再在 B 打开世界。玩完保存退出，由 B 发送、A 接收。若看到多个分支尖端，请先检查各侧进度。较早的回执仍可恢复为副本。合并步骤见[世界合并](/docs/guides/minecraft/world-merge)。

<span id="下一步" />
<span id="推荐设置" />
<span id="步骤-1安装插件" />
<span id="步骤-2扫描-minecraft" />
<span id="步骤-3验证一次备份" />

<span id="安装并启用" />
<span id="发现实例" />
<span id="首次验证" />
<span id="多启动器与基岩版" />
