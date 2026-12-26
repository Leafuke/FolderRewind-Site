---
sidebar_position: 1
title: "选择插件：MineRewind 与 TextRewind"
description: "区分随应用提供的 MineRewind 和单独安装的 TextRewind，找到游戏存档、文本和文件夹比较工具，核对兼容版本并启用插件。"
reviewed_baseline: "1.11.5-api3.28"
---

# 选择插件：MineRewind 与 TextRewind

<span id="插件能做什么" />
<span id="插件系统概述" />

FolderRewind 1.11.5 支持 Plugin API 3.28。请选择要求主版本 3 且次版本不超过 28 的插件。

| 任务 | 插件与要求 | 启用后从哪里开始 |
| --- | --- | --- |
| 发现游戏存档、浏览世界地图 | 随应用提供的 MineRewind 1.11.5，API 3.25 | [创建 Minecraft 项目](/docs/guides/minecraft/quick-start) |
| 比较两份配置、整理文本或比较文件夹 | 单独安装 TextRewind 0.3.0，API 3.28 | [工具 → 文本比较或文件夹比较](/docs/plugins/textrewind)，无需项目 |
| 在历史中比较和合并文本 | 同一个 TextRewind 插件 | 在普通文件夹项目中打开[历史](/docs/guides/history-timeline) |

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

在「设置 → 插件中心」查看「已安装」。也可以从「浏览插件」安装官方版本，或选择可信作者提供的 `.frplugin` 文件。先核对来源、版本和请求的服务，再启用。

如果项目使用了[实验性语义备份](/docs/guides/semantic-backup)，停用前先确认能否读取旧版本。参见[更新与卸载](/docs/plugins/using-plugins)和[下载页](/download)。

<span id="成为开发者" />
<span id="相关链接" />

## 开发扩展

插件开发使用独立公开的 BCL-only SDK。你可以从最小生命周期示例开始，再添加发现、命令、地图或领域合并。见[开发入门](/docs/plugins/developing/quick-start)和[API 参考](/docs/plugins/developing/plugin-api)。
