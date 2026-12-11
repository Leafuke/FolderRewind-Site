---
title: MineBackupPlugin（Spigot/Paper 联动插件）
description: 为 Spigot 和 Paper 专用服务器提供 FolderRewind/MineBackup 联动能力，通过 KnotLink 协议请求备份与热还原，并由纯 JDK Sidecar 安全交接文件释放流程
reviewed_baseline: "1.10-api3.17"
---

# MineBackupPlugin（Spigot/Paper 联动插件）
MineBackupPlugin 面向 Spigot、Paper 与兼容 Bukkit/Spigot API 的专用服务器。它保存世界，通过 KnotLink 请求主程序备份，并在还原时使用纯 JDK Sidecar 交接停服后的文件操作。

同时运行 MineBackup 或 FolderRewind + MineRewind，并准备可用的 KnotLink 服务。

## 适用范围

在[插件发布页](https://github.com/Leafuke/MineBackup-Plugin/releases)选择与 Spigot/Paper 和 Java 匹配的 JAR。一代 MineBackup 需要启用 Minecraft 联动 v3，并将主世界实际目录加入备份配置。使用二代 FolderRewind 时通过 MineRewind 配置世界。[一代联动设置](../minebackup-v1/knotlink-integration.md)

## 前置与安装

将 JAR 放入服务器的 `plugins` 目录。在托管世界的机器上运行备份主程序与本机 KnotLink 服务。启动游戏服务器后运行 `/mb status` 核对主世界和备份项目。从插件 4.0.1 起，未固定项目时会跳过已确认离线的实例，自动绑定唯一匹配的在线项目。多个项目匹配时，请管理员用 `/mb status fix` 选择。固定项目失联时，可启动原备份软件、改选，或用 `/mb status ask` 解除固定并重新匹配。

## 命令参考

使用 `/mb help` 查看当前账户可以执行的命令。默认 OP 可用，服务器可通过 `minebackup.command.*` 分别授权。

| 命令 | 操作 |
| --- | --- |
| `/mb save` | 保存玩家和已加载的世界。 |
| `/mb backup [备注]` | 请求备份当前绑定的世界。 |
| `/mb list backups` | 浏览可选版本。 |
| `/mb restore [备份引用]` | 发起还原倒计时。提交前可用 `/mb confirm` 确认或 `/mb stop` 取消。 |
| `/mb cloud upload` / `/mb cloud sync-history` | 上传备份或拉取历史。有查询权限的玩家可点击「查询任务」查看结果，控制台可执行回显的完整查询命令。 |
| `/mb auto status` | 查看自动备份或提醒计划。 |

## 默认配置

首次启动会生成 `plugins/MineBackupPlugin/config.yml`。在 `dedicated-restore.restart-script` 中指定重启脚本。自动任务间隔为零时关闭，`auto-backup.mode` 可设为 `BACKUP` 或 `REMIND`。修改后用 `/mb reload` 重载。[配置与权限](https://github.com/Leafuke/MineBackup-Plugin)

## 热备份

插件可以保存已加载的世界。通用 Bukkit 平台遇到要求严格冻结写入的热备份步骤时，会拒绝该次操作。如果回执提示这一限制，请正常停服，再用主程序备份空闲世界。

## 专用服务器热还原与 Sidecar

还原前确认配置或自动找到的是唯一且正确的重启脚本。插件先保存世界，再把重启交给独立 Java 进程（Sidecar）。它会等待服务端 JVM 退出、世界文件释放，只有在主程序明确允许重开后才启动脚本。结果待核对时保持离线，检查原操作回执。请关闭面板的“退出立即重启”，服务器恢复连接后再让玩家进入。

## KnotLink 不可用时会怎样

- 插件仍可以加载，并会持续尝试重连。
- `/mb save` 仍可用于保存当前服务端世界。
- 依赖主程序的备份、还原、查询命令会返回通信错误。

排错时先运行 `/mb status`，确认主程序、KnotLink 和插件看到的当前操作状态，再尝试备份或还原。

## 与其他联动组件的关系

- [Minecraft 专题总览](/docs/guides/minecraft/overview)：选择模组化服务端或 Spigot/Paper 方案。
- [MineBackup 联动模组](/docs/guides/minecraft/minebackup-mod)：模组化服务端的游戏内桥梁。
- [Death Rewind（死亡回溯）](/docs/guides/minecraft/death-rewind)：单人死亡界面回溯扩展。
- [Just Enough Accidents（险兆备份）](/docs/guides/minecraft/just-enough-accidents)：事故检测扩展。
- [KnotLink 与联动模组](/docs/guides/minecraft/knotlink-mod)：协议和热备份/热还原握手细节。

正式世界启用前，请在测试服完整演练一次“备份—还原—启动—手动重连”闭环。
