---
sidebar_position: 1
title: "插件与 MineRewind"
description: "了解 FolderRewind 插件能提供的领域能力，使用内置 MineRewind 保护 Minecraft 世界，并选择官方目录或本地安装扩展。"
reviewed_baseline: "1.10-api3.17"
---

# 插件与 MineRewind

<span id="插件能做什么" />
<span id="插件系统概述" />

插件让 FolderRewind 理解更多类型的资料和游戏存档。应用负责备份项目、任务、历史、云副本和实际文件操作，插件补充发现、范围、协调、预览及合并等领域能力。

[安装和管理插件](/docs/plugins/using-plugins)　[开发第一个插件](/docs/plugins/developing/quick-start)

<span id="minerewind" />
<span id="官方插件" />
<span id="安装与信任" />

## 内置 MineRewind

FolderRewind 随附 MineRewind，帮助你发现 Minecraft 存档并创建项目。Java 世界可以使用热备份协调、区域范围、玩家状态保留、世界地图、历史对比和语义合并。Bedrock 世界使用完整普通文件备份，操作前先退出游戏。

| 你想做什么 | 指南 |
| --- | --- |
| 找到存档并创建项目 | [Minecraft 快速开始](/docs/guides/minecraft/quick-start) |
| 浏览地形和历史变化 | [世界地图](/docs/guides/minecraft/world-preview) |
| 合并不同分支的成果 | [世界合并](/docs/guides/minecraft/world-merge) |
| 游戏中发起备份或还原 | [热备份](/docs/guides/minecraft/hot-backup)、[热还原](/docs/guides/minecraft/hot-restore) |

<span id="安装插件" />
<span id="插件隔离" />
<span id="能力与分工" />
<span id="内置与独立发布版本" />

## 安装与维护

在插件管理中打开官方目录，或安装来自可信作者的 `.frplugin` 文件。检查来源、版本、请求的服务和说明，启用后查看实际运行状态。

插件可以提供不同的能力组合。需要的功能及其依赖以插件说明和运行状态为准；更新、回滚与卸载步骤见[插件管理](/docs/plugins/using-plugins)。当前内置和独立发布版本见[下载页](/download)。

<span id="成为开发者" />
<span id="相关链接" />

## 开发扩展

插件开发使用独立公开的 BCL-only SDK。你可以从最小生命周期示例开始，再添加发现、命令、地图或领域合并。见[开发入门](/docs/plugins/developing/quick-start)和[API 参考](/docs/plugins/developing/plugin-api)。
