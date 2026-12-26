---
sidebar_position: 6
title: "KnotLink 与 Minecraft 联动组件"
description: "配置 KnotLink 与 Minecraft 联动，核对协议、组件版本、当前世界目标和最终操作结果。"
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink 与 Minecraft 联动组件

KnotLink 在托管世界的电脑上连接游戏和备份软件。FolderRewind 1.11.5 和 MineRewind 1.11.5 通过 Minecraft 联动 v3 绑定世界，Java 版请配 [MineBackup-Mod 4.0.2 或更新版](./minebackup-mod.md)。

<span id="前置条件" />

## 前置与版本

在 Windows 的 FolderRewind 设置中打开「Minecraft 入门预设」并点击「一键安装」。看到服务连接成功后，为世界创建项目并安装游戏侧模组。使用第一代 MineBackup 时，可以在首次设置向导里安装 KnotLink。[FolderRewind 入门预设](./quick-start.md) · [模组安装](./minebackup-mod.md)

<span id="最小联调顺序" />

## 最小联调

先用版本备份项目测试。进入世界，输入 `/mb status` 查看匹配项目。用 `/mb backup 联动测试` 备份，在聊天中查看结果，再用 `/mb list backups` 找记录。使用文件夹副本时，按[副本检查步骤](./hot-backup.md)验证。若显示协议不匹配，检查主程序是否支持联动 v3。旧端点只提供诊断。

<span id="当前世界命令" />
<span id="相关链接" />

### 在外部管理面板中使用 v2 命令

外部面板可逐条发送下列只读请求。最后一条查询当前世界的版本列表，需要可识别的活动世界和版本备份项目。

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_VERSIONS;current_save=true
```

核对响应 `data` 中的 `version_id` 和 `file`。查不到世界时，先核对游戏绑定。普通文件项目另见[参数化命令参考](../../plugins/knotlink-commands.md)。

**发送备份或还原前请区分协议。** FolderRewind 1.11.5 会拒绝用 v2 的 `BACKUP`、`RESTORE` 直接写入当前世界或 MineRewind 项目。请通过游戏联动 v3，在绑定的世界运行 `/mb backup 联动测试`，或从 `/mb list backups` 明确选择还原点。开发面板如何固定版本见[还原选项](./hot-restore.md#panel-restore)。

<span id="minerewind-信号" />
<span id="联动回传" />

## 游戏回传与终态

在游戏中可以用 `/mb status` 查看最近的操作结果。如果回执中断，请在备份软件中按原任务编号查看进度。还原结果尚未确认时，保持世界关闭。专服由模组自带的辅助进程接手重启。[专服还原与恢复](./minebackup-mod.md#server-restore)
