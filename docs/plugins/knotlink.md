---
sidebar_position: 3
title: "KnotLink 协议与联动"
description: "通过 KnotLink 连接外部工具，先查询运行时能力，再发送备份与还原请求，使用关联信号查看任务最终结果。"
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink 协议与联动

通过 KnotLink 连接外部工具，理解参数化协议、请求接受与任务完成之间的区别。

FolderRewind 使用 KnotLink Server v3 和参数化协议 v2。运行时能力清单采用 manifestVersion 3.1.0、specVersion 1.0，由核心命令与插件声明共同生成。

**1.11.5 的 Minecraft 限制。** 以下写操作只用于普通文件夹项目。对 `BACKUP`、`BACKUP_ALL`、`RESTORE`、`MARK_IMPORTANT`、`AUTO_BACKUP`，只要带 `current_save=true`、来自 `minebackup.mod` 或目标属于 MineRewind，Host 就会拒绝 v2 请求并提示升级。请改用[Minecraft 联动 v3](/docs/guides/minecraft/knotlink-mod)。

<span id="两个版本号不要混淆" />
<span id="协议格式" />

## 格式与编码

请求为严格 cmd= 开头的键值字段，使用分号分隔。动态值按 RFC3986 percent-encoding；列表逗号分隔且逐项编码。旧空格指令不支持。长任务需 from 和 request_id。

```text
cmd=BACKUP;config_id=demo;folder=Notes;comment=Before%20upgrade;from=panel;request_id=backup-001
status=ok;from=panel;request_id=backup-001;message=Queued
```

<span id="先发现能力再发送命令" />

## 先发现再操作

先做只读检查。逐条发送下列请求，用前三条的结果核对连接、能力和项目，将 `demo`、`Notes` 换成实际项目和来源。先按分号拆分响应字段，再对值做百分号解码。`func_list` 是能力清单，`LIST_VERSIONS` 的 `data` 是 JSON 数组，包含 `version_id`、`file` 和 `important`。

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_CONFIGS
cmd=LIST_FOLDERS;config_id=demo
cmd=LIST_VERSIONS;config_id=demo;folder=Notes
```

<span id="安全建议" />
<span id="生命周期信号" />

## 生命周期与语义

查询返回 `status=ok` 和结果。备份和还原先确认受理，再通过同一 `request_id` 的 `command_completed` 或 `command_failed` 判断结果。远程还原默认清理目标目录，部分备份始终覆盖写入。`file` 与 `version_id` 互斥，只有两者都省略才走快速还原。

<span id="插件接入" />
<span id="相关链接" />

## 插件联动

MineRewind 为八个来源命令声明 `current_save=true`。它需要唯一可识别的活动世界，不能同时指定 `config_id` 或 `folder`。先用 `cmd=LIST_VERSIONS;current_save=true` 核对目标。

阅读[命令参考](/docs/plugins/knotlink-commands)、[开发 API](/docs/plugins/developing/knotlink-api)和[Minecraft 联动](/docs/guides/minecraft/knotlink-mod)。
