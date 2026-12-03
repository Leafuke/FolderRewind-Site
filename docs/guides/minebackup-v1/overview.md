---
sidebar_position: 1
title: "一代存档时光机 MineBackup"
description: "用 MineBackup 在桌面或服务器上备份 Minecraft 世界，找到首次还原、归档整理、云端历史和游戏联动的操作指南。"
---

# 一代存档时光机 MineBackup

MineBackup 能备份 Minecraft Java 版、基岩版的世界，也能保护普通文件夹。更新整合包前，可以给备份写上“升级前”的备注，以后在历史记录里找到这次存档。

<span id="你希望如何使用-minebackup" />

<span id="desktop" />
<span id="cli" />

<span id="进阶入口" />

<span id="最短成功路径" />

## 第一次备份与还原 {/* #start */}

- **桌面。** [安装 MineBackup](./installation.md)，在[向导](./first-config.md)中选择实例，选中世界并点击“备份”。在“历史记录 & 还原”中找到刚才的记录，用测试世界完成[第一次还原](./first-restore.md)。
- **服务器。** [安装 CLI 并建立配置档](./cli/quick-start.md)，检查环境后执行备份、校验和还原预演。定时备份可以交给[系统调度器执行作业](./cli/jobs.md)。

<span id="gui-与-cli-的关系" />

<span id="先理解三个层次" />

## 配置和数据存在哪里 {/* #profiles */}

一份备份配置（Config）记录来源世界、备份位置和保留规则。配置档（Profile）保存配置、历史记录和作业（Job）。桌面端和 CLI 可以先后使用同一配置档。换电脑或从旧版升级前，请查阅[配置档与迁移](./data-and-migration.md)。

<span id="minebackup-能做什么" />

<span id="推荐阅读顺序" />

## 管理已有备份 {/* #guides */}

- [选择备份模式、预览清理](./backup-modes.md)；[在另一台电脑上导入历史](./history-and-restore.md)。
- [设置云归档](./cloud-archive.md)或[绑定游戏世界](./knotlink-integration.md)。
- 备份失败时先查[诊断日志](./logging-and-diagnostics.md)，再按[故障现象](./troubleshooting.md)排查。

<span id="与-folderrewind-的关系" />

## FolderRewind 与 MineBackup {/* #related */}

FolderRewind 是第二代存档时光机，有独立的安装包和插件。需要二代的操作说明时，请前往 [FolderRewind 指南](/docs/intro)。一代桌面版和 CLI 均从 [MineBackup 发布页](https://github.com/Leafuke/MineBackup/releases)下载。
