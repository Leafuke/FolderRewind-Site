---
sidebar_position: 19
title: 常见问题（MineBackup）
description: MineBackup 的产品边界、备份、还原、迁移与联动常见问答，快速解决老版本使用中的疑问
---

# 常见问题（MineBackup）

## MineBackup 与 FolderRewind 是什么关系？

MineBackup 是 FolderRewind 生态中的第一代存档时光机，保留了独立的配置档、Smart 链、KnotLink 联动和跨平台运行边界。FolderRewind 的通用文档不等于 MineBackup 的能力说明；本文和[一代时光机总览](/docs/guides/minebackup-v1/overview)以 MineBackup 源码为准。

<span id="1162-支持哪些平台" />

## 哪些系统有安装包？

桌面版提供 Windows x64、Linux x86_64 和 Apple 芯片 macOS 安装包。Windows 和 Linux 另有独立 CLI 包。系统最低要求和文件类型见[平台支持](./platform-support.md)。

<span id="我能继续安装或启动-service-mode-吗" />

## 旧服务还能用来定时备份吗？

使用 Windows 任务计划程序调用 `minebackup-cli job run`，或在 Linux 上使用 systemd timer。旧 Service Mode 已停用。原特殊配置的步骤可以[迁移为作业](./special-mode.md)。

## MineBackup 能否完全不启动 GUI？

可以。`minebackup-cli` 是无 GUI 的 headless 入口，能直接执行 profile、doctor、backup、history、verify、restore、Job 和 `serve`；新服务器应从 [CLI 总览](/docs/guides/minebackup-v1/cli/overview) 和[快速上手](/docs/guides/minebackup-v1/cli/quick-start)开始，并按校验链逐步推进。

## CLI 和 GUI 是否共用备份历史？

共用。两者使用同一核心、配置档和 HistoryRepository，因此同一 Profile 下看到的是同一套配置、Job、历史和归档关联。但一个 Profile 同时只能有一个 owner；GUI 正在运行时，CLI 会返回 `profile_busy`，反过来也一样。服务器部署应使用独立 profile，并在迁移前关闭 GUI。

## `serve` 是不是旧 Windows Service Mode？

不是。`serve` 是可选的跨平台 headless 运行时，通过本机 IPC 长期持有一个 Profile，并可承载 KnotLink；它不安装 Windows 服务，也不复活已弃用的 `--service`。旧 Service Mode 只允许检查并安全清理已经存在且通过验证的服务，详见[旧 Windows 服务清理](/docs/guides/minebackup-v1/service-mode)和 [Serve 常驻运行时](/docs/guides/minebackup-v1/cli/serve)。

## 为什么 Job 没有定时设置？

因为 Job 描述“执行什么”（备份目标、步骤和顺序），而 systemd timer 或 Windows Task Scheduler 描述“何时执行”。这样同一 Job 可以被手动运行、一次性调度或按平台策略调度；先看 [CLI Jobs](/docs/guides/minebackup-v1/cli/jobs)、[Linux systemd](/docs/guides/minebackup-v1/cli/linux-systemd) 和 [Windows Task Scheduler](/docs/guides/minebackup-v1/cli/windows-task-scheduler)。

## 能否让 AI 帮我生成 Manifest？

可以，但 AI 只是可选的配置助手，不是 validator，也不是事实来源。不要把密码、Token、rclone secret、私钥或完整内部路径交给模型；生成后必须由 `profile validate`、`profile diff`、`profile apply --dry-run`、`profile apply` 和 `doctor` 逐步确认。安全提示和可复用提示词见 [AI 辅助配置](/docs/guides/minebackup-v1/cli/ai-assisted-config)。

## 第一次备份应该选择哪种模式？

先做一次完整备份，在测试世界还原成功后再启用 Smart。

<span id="smart-的-full-基线被删除了怎么办" />

## Smart 缺少基线怎么办？

从备份磁盘或云端找回原 Full、所需 Smart 归档和对应元数据，再校验所选版本。新建 Full 只能作为以后备份的起点。[检查和整理备份链](./backup-modes.md)

<span id="还原方式怎么选" />

## 选择哪种还原方式？

要回到归档中的整体状态可选 Clean。要保留包外的当前文件可选 Overwrite。两者都会先准备结果再替换空闲世界。使用局部归档前，先阅读[首次还原](./first-restore.md)。

<span id="热备份热还原可靠吗" />

## 如何确认游戏已保存？

在游戏中用 `/mb status` 核对世界绑定，完成一次带备注的备份，并在历史中查找对应记录。回执报告降级、失败或状态待核对时，先查日志。[联动验证](./knotlink-integration.md)

## 配置和历史记录在哪里？

MineBackup 使用独立 profile：当前配置在 `<profile>/config/config.ini`，历史在 `<profile>/data/history.json`，日志在 `<profile>/logs` 或平台对应的日志目录。实际备份包仍由配置的 `backupPath` 决定，不一定和 profile 在同一处。详见[配置档与迁移](/docs/guides/minebackup-v1/data-and-migration)。

## 如何安全地重新开始？

不要只删除某个旧配置文件来重置，也不要在运行中删除当前 profile。先关闭 MineBackup，复制需要保留的 profile、历史和备份清单；若只是想做隔离实验，使用新的绝对路径启动 `--data-dir`，验证无误后再决定是否清理旧 profile。重置 profile 不会自动删除 `backupPath` 中的备份包，但会让历史与外部备份失去关联，因此必须先做好备份。

## 为什么从云端导入后还不能立即备份？

云端 `portable-config.json` 只包含明确允许同步的配置字段，不包含本机世界路径、备份路径、工具路径、凭据、命令、脚本或自动化。导入后配置会处于待绑定状态；重新绑定本机 `saveRoot`、世界列表、`backupPath` 和可选 `snapshotPath` 后才能安全运行。见[云归档](/docs/guides/minebackup-v1/cloud-archive)。

## rclone 会随程序一起安装吗？凭据会同步吗？

rclone 不随 MineBackup 程序包分发。受管理安装会在用户确认后从官方来源获取经过版本和 SHA-256 校验的版本。MineBackup 不会复制、解析或上传用户的 rclone 凭据文件；云同步的远端权限仍由用户自己负责。

<span id="knotlink-需要哪些版本" />

## 需要安装哪个联动组件？

按游戏加载器选择支持 Minecraft 联动 v3 的模组，Spigot/Paper 使用配套插件。KnotLinkService 与备份主程序在世界所在机器上运行。[安装与绑定](./knotlink-integration.md)

<span id="迁移失败会删除我的旧数据吗" />

## 旧配置档打不开怎么办？

保留配置档和归档的原件，查阅[旧格式升级步骤](./data-and-migration.md#upgrade)。处理完过渡版本迁移报告中的未完成项后，再尝试打开已转换的配置档。

## 为什么找不到旧的 `auto_log.txt` 之类文件？

当前版本使用 `minebackup.log`、Log 面板和 **Export Diagnostics**。旧版日志文件不再写入，也不会自动迁移或删除。诊断导出会脱敏已知路径和 URL 敏感信息，但分享前仍要人工检查；详见[日志与诊断](/docs/guides/minebackup-v1/logging-and-diagnostics)。

## 什么时候应该新建配置？

当世界路径或备份目录已改变、Smart 链无法安全恢复、过滤规则叠加到难以解释，或者需要测试另一套压缩/云端设置时，可以新建配置。新配置拥有独立的 `ConfigId` 和历史关联；不要为了绕过迁移或权限错误而盲目新建，先保留原 profile 和诊断信息。

<span id="英文文档在哪里" />

## 在哪里切换文档语言？

使用页面顶部的语言菜单即可在当前教程的中英文之间切换。
