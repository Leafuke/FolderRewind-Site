---
sidebar_position: 13
title: "连接游戏与 MineBackup"
description: "安装本机通信服务和游戏联动组件，按实际世界目录绑定备份配置，通过桌面或常驻 CLI 检查热备份与还原结果。"
---

# 连接游戏与 MineBackup

在游戏中操作当前世界时，MineBackup 负责写入与还原归档，游戏端负责保存世界、释放文件和重新进入。两端通过本机 KnotLink 服务通信，并用 Minecraft 联动协议 v3 绑定同一个世界。

<span id="版本和服务前提" />

<span id="headless-server-推荐入口" />

## 安装并选择世界 {/* #install */}

1. 在实际存储世界的机器上安装 MineBackup 和 [KnotLinkService](https://github.com/KnotLink-Protocol/KnotLinkService/releases)。在备份配置中加入该世界，启用游戏联动。
2. 模组化游戏安装匹配加载器和游戏的 [MineBackup-Mod](/docs/guides/minecraft/minebackup-mod)。Spigot/Paper 使用[服务端插件](/docs/guides/minecraft/minebackup-plugin)。选择明确支持 v3 的构建。仅支持旧 v2 共享端点的组件无法绑定当前世界。
3. 使用桌面端，或以世界所属账户在服务器启动启用网络的 [`serve`](./cli/serve.md)。`--no-network` 会禁用该实例的游戏联动。

<span id="先做能力检查" />

<span id="不支持的扩展" />

## 核对连接与目标 {/* #bind */}

桌面设置中的“检查游戏联动”和 CLI 的 `serve status` 可检查监听状态。进入游戏后运行 `/mb status`，确认所选项目对应当前世界。若有多个候选，选中要备份的那一项。若报告归档目录冲突，为冲突的来源分配独立的备份目录，再重新检查。

<span id="当前世界的常用命令" />

<span id="事件关联" />

<span id="最小联调顺序" />

## 在测试世界验证一次 {/* #exercise */}

1. 在已绑定的模组世界运行 `/mb backup 联动测试`。等备份完成后，用 `/mb list backups` 核对时间、备注及实际生成的归档。
2. 选中刚才的备份发起还原。游戏会保存并退出，主程序确认文件释放、完成还原后才允许重开。如果结果待核对，先查看操作回执和日志，不要抢先重开服务器。
3. 如果这个配置启用了云同步，在聊天里用 `/mb cloud upload` 选择「联动测试」那条备份。游戏报告受理后，用消息里的任务标识查询最终结果。也可以在主程序中核对这次上传的日志。[云归档](./cloud-archive.md)
