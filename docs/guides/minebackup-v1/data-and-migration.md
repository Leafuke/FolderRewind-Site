---
sidebar_position: 15
title: "配置档、旧数据升级与换机"
description: "找到 MineBackup 的配置档、外部备份和世界元数据，按顺序转换旧配置档与云端仓库，再在新机器上绑定世界并校验备份。"
reviewed_baseline: "minebackup-1.17.0"
---

# 配置档、旧数据升级与换机

本页说明如何将一代 MineBackup 的 1.15 格式升级到 1.17.0，以及如何换电脑。升级需先用 1.16.4 转换。迁移前请记录三个位置：配置档（配置、作业、历史和日志）、每份配置的备份目录和实际世界目录。

<span id="选择配置档" />

<span id="显式目录--data-dir" />

<span id="便携模式" />

<span id="默认目录" />

<span id="不要用旧版重置方法判断当前版本" />

## 找到当前配置档 {/* #locations */}

`--data-dir` 接受配置档根目录的绝对路径。它优先于便携标记。Windows 和 Linux AppImage 支持将 `portable.flag` 放在程序旁，下次启动时使用相邻的 `MineBackupData`。未指定配置档时使用系统用户目录。

| 系统 | 默认位置 |
| --- | --- |
| Windows | `%LOCALAPPDATA%\MineBackup` |
| Linux | 对应的 XDG 配置、数据、状态、缓存和运行时目录 |
| macOS | 配置、数据和工具在 `~/Library/Application Support/MineBackup`，缓存和日志分别在用户的 Library/Caches 和 Library/Logs 下 |

为演练指定新的 `--data-dir` 后，请在测试配置中选用独立的世界和备份目录。改变配置档根目录不会搬迁世界或归档。

<span id="1162-的存储模型" />

## 要一起保存的文件 {/* #files */}

在显式配置档内，`config/config.ini` 保存备份配置，`config/jobs.json` 保存作业，`data/history.json` 保存历史。备份目录中有各版本的归档，以及 `_metadata` 下的 `state.json` 和 `records`。迁移 Smart 版本时，把所需的 Full、后续依赖归档和元数据一起复制。

<span id="从-115-启动迁移" />

<span id="状态与写门禁" />

<span id="升级前后的安全流程" />

## 从旧格式升级 {/* #upgrade */}

1. 如果仍在使用 1.15 格式，先保留原配置档、归档和云端仓库的副本。
2. 用 [MineBackup 1.16.4](https://github.com/Leafuke/MineBackup/releases/tag/v1.16.4) 打开原配置档，完成配置、历史、世界元数据以及仍在使用的云端仓库的转换。检查该版本的迁移报告，解决未完成项，保留报告与恢复快照。
3. 转换完成后，再用 [MineBackup 1.17.0](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0) 打开同一配置档。每份备份配置需要稳定的 `ConfigId`，历史和元数据采用 FolderRewind v3 格式。若仍报告旧格式，请核查转换报告，不要手动改版本号。

<span id="已有-gui-配置迁移到-headless-cli" />

## 换电脑或部署服务器 {/* #transfer */}

例如，旧电脑把世界保存在 D 盘，新电脑把游戏装在另一个目录。先把原配置档、备份归档和世界元数据带到新机器，再在备份配置中指定新的世界目录、备份位置和工具路径。导入历史时，逐个核对来源名称和实际世界目录，同名的世界也要分别绑定。

挑一条带备注的 Smart 备份，在新机器上检查它能否找到所需的 Full 和后续增量归档。若只取回了云端历史，请先下载缺失文件。将选中的版本试还原到测试目录，核对备注对应的建筑或玩家进度后，再接回自动备份任务。[导入历史](./history-and-restore.md) · [将桌面配置导出为服务器清单](./cli/profile-manifest.md)