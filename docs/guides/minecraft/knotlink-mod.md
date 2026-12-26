---
sidebar_position: 6
title: "KnotLink 与 Minecraft 联动组件"
description: "配置 KnotLink 与 Minecraft 联动，核对协议、组件版本、当前世界目标和最终操作结果。"
reviewed_baseline: "development-1.11-api3.25"
---

# KnotLink 与 Minecraft 联动组件

KnotLink 是运行在房主电脑或服务器上的本机通信服务。MineBackup-Mod 4.0 通过它找到备份软件，用 Minecraft 联动 v3 确认当前世界属于哪个项目，然后提交备份或还原。

<span id="前置条件" />

## 前置与版本

在 Windows 的 FolderRewind 设置中打开「Minecraft 入门预设」并点击「一键安装」。看到服务连接成功后，为世界创建项目并安装游戏侧模组。使用第一代 MineBackup 时，可以在首次设置向导里安装 KnotLink。[FolderRewind 入门预设](./quick-start.md) · [模组安装](./minebackup-mod.md)

<span id="最小联调顺序" />

## 最小联调

进入世界，输入 `/mb status` 查看匹配的项目。用 `/mb backup 联动测试` 做一次备份，在聊天中查看结果，再用 `/mb list backups` 找到这条记录。若显示协议不匹配，请检查正在运行的主程序是否提供 Minecraft 联动 v3。模组只能读取旧端点的诊断信息。

<span id="当前世界命令" />
<span id="相关链接" />

### 在外部管理面板中使用 v2 命令

FolderRewind 也向外部工具提供 KnotLink 参数化接口（v2）。下面是发给这个接口的请求。先发送前两条读取能力，再选择一条与任务相符的命令。最后一条会还原世界，请只在准备还原时发送。

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_BACKUPS;current_save=true
cmd=BACKUP;current_save=true;from=panel;request_id=mc-001
cmd=RESTORE;current_save=true;preserve_player_data=false;from=panel;request_id=mc-002
```

按软件实际返回的清单填写参数。`current_save=true` 选择正在运行的世界，`from` 与 `request_id` 标识由哪个工具发起了哪次操作。[外部工具命令参考](/docs/plugins/knotlink-commands)

<span id="minerewind-信号" />
<span id="联动回传" />

## 游戏回传与终态

在游戏中可以用 `/mb status` 查看最近的操作结果。如果回执中断，请在备份软件中按原任务编号查看进度。还原结果尚未确认时，保持世界关闭。专服由模组自带的辅助进程接手重启。[专服还原与恢复](./minebackup-mod.md#server-restore)
