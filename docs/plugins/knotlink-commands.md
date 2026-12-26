---
sidebar_position: 4
title: "KnotLink 命令参考"
description: "查阅 KnotLink 核心命令、参数与信号，用运行时能力清单验证备份、还原和重要标记操作。"
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink 命令参考

以下示例使用 FolderRewind 1.11.5 的[核心命令](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/KnotLinkCoreCommands.cs)。先用只读命令找对版本。备份、还原和标记示例用于不同场景，请勿整页连发。

**1.11.5 的 Minecraft 限制。** 以下写操作只用于普通文件夹项目。对 `BACKUP`、`BACKUP_ALL`、`RESTORE`、`MARK_IMPORTANT`、`AUTO_BACKUP`，只要带 `current_save=true`、来自 `minebackup.mod` 或目标属于 MineRewind，Host 就会拒绝 v2 请求并提示升级。请改用[Minecraft 联动 v3](/docs/guides/minecraft/knotlink-mod)。

<span id="公共格式" />
<span id="连接与发现" />
<span id="配置与历史查询" />

## 查询与公共目标

先做只读检查。逐条发送下列请求，用前三条的结果核对连接、能力和项目，将 `demo`、`Notes` 换成实际项目和来源。先按分号拆分响应字段，再对值做百分号解码。`func_list` 是能力清单，`LIST_VERSIONS` 的 `data` 是 JSON 数组，包含 `version_id`、`file` 和 `important`。

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_CONFIGS
cmd=LIST_FOLDERS;config_id=demo
cmd=LIST_VERSIONS;config_id=demo;folder=Notes
```

参数格式见[联动协议](/docs/plugins/knotlink)。以实际返回的 `func_list` 为准，当前清单 `manifestVersion=3.1.0`、`specVersion=1.0`，参数化协议为 v2。

| 命令 | 目标／结果 |
|---|---|
| PING | message |
| GET_CAPABILITIES | content_type、encoding、manifest_version、func_list |
| LIST_CONFIGS、GET_STATUS | data |
| LIST_FOLDERS、GET_CONFIG | config_id，返回 data |
| `LIST_BACKUPS` | `config_id`、`folder`，返回可用作 `file` 的名称，包括 `frv_` 虚拟名称 |
| `LIST_VERSIONS` | 同一来源的逻辑版本，优先使用稳定的 `version_id` |

config_id 接受稳定 ID，也支持名称／零基索引；folder 接受稳定 ID、名称、路径或零基索引。长期脚本优先稳定 ID，避免列表变动。会话操作 BACKUP、BACKUP_ALL、RESTORE、AUTO_BACKUP、STOP_AUTO_BACKUP、MARK_IMPORTANT、GET_IMPORTANCE 需 from、request_id。

<span id="backup" />
<span id="backup_all" />
<span id="备份与还原" />
<span id="自动备份控制" />

## 备份参数

`BACKUP` 指定一个来源，`BACKUP_ALL` 面向整个项目，不能传 `folder`。`AUTO_BACKUP` 绑定一个来源，显式传入至少为 1 的整数 `interval_minutes`。三者共用以下参数。

| 字段 | 语义 |
|---|---|
| comment | 本次操作备注 |
| backup_mode | full／smart；省略继承本地模式 |
| compression_method | LZMA2／Deflate／BZip2／zstd |
| compression_level | 有效整数，省略继承 |
| backup_blacklist | 与本地规则追加去重；空值不清空 |
| backup_whitelist | 追加去重；非空切换白名单模式 |
| backup_scope | 临时覆盖；full/all/default/none 禁用本次插件范围 |
| scope_dimensions | overworld／nether／end 及受支持别名 |
| scope_areas | 方块坐标矩形 x1,z1,x2,z2，每行一个；需 selected-regions |

操作覆盖不写持久配置；有效范围仍受来源硬边界约束。STOP_AUTO_BACKUP 只停止指定来源的远程周期任务。

```text
cmd=BACKUP;config_id=demo;folder=Notes;backup_mode=smart;from=panel;request_id=backup-001
```

## RESTORE

例如，对 `LIST_VERSIONS` 响应中的 `data` 解码后，可能看到下列记录。

```json
[{"version_id":"982e53a5329941cdb8b83decf453ed94","file":"example.7z","important":"false"}]
```

先核对查询返回的来源、文件名和版本 ID。以下命令会写入目标，默认清理可能删除备份中没有的文件。请先保护当前文件，只在练习目录内测试，并将示例 ID 换为上一步选中的值。

```text
cmd=RESTORE;config_id=demo;folder=Notes;version_id=982e53a5329941cdb8b83decf453ed94;from=panel;request_id=restore-by-id-001
```

| 字段 | 语义 |
|---|---|
| `version_id` | `LIST_VERSIONS` 返回的非空 GUID，不可与 `file` 同传 |
| `file` | 无歧义的旧文件名或 `frv_` 虚拟名，动态值需百分号编码 |
| mode | clean／overwrite，省略默认 clean |
| restore_whitelist | 与本地规则追加；Clean 保留匹配的当前路径，归档同路径内容优先 |
| restore_preserve_paths | 本次普通还原的相对文件／目录强保留；逗号分隔，目录以 / 结尾；当前内容与删除优先，不能扩大来源边界 |
| `preserve_player_data` | Minecraft 可省略以继承本地设置，传 `true` 或 `false` 仅覆盖本次 |

### 快速还原

仅当 `version_id` 和 `file` 都省略时，使用活动分支唯一且与本机一致的尖端。无活动分支时可选最近可恢复的旧备份。分支分叉、锚点过期或目标不可恢复时会阻止操作。已精确处于目标版本时返回 `NoChanges`。部分备份始终使用覆盖模式。以下为两种独立的快速还原写法。按需选用其中一种，不能把两行一起发送。

```text
cmd=RESTORE;config_id=demo;folder=Notes;from=panel;request_id=restore-001
```

如果要保留 `data/local.dat` 文件和 `datapacks/` 目录的当前状态，请改用下面的请求。

```text
cmd=RESTORE;config_id=demo;folder=Notes;restore_preserve_paths=data%2Flocal.dat,datapacks%2F;from=panel;request_id=restore-003
```

清单中的 `preserve_player_data` 是 Minecraft 选项。游戏世界的操作请走联动 v3，详见[热还原](/docs/guides/minecraft/hot-restore)。

<span id="mark_important" />

## MARK_IMPORTANT 与当前世界

MineRewind 的清单为下列八条命令声明了 `current_save=true` 选择器。声明用于发现，执行仍受上面的 v2 限制。只读查询可用 `cmd=LIST_VERSIONS;current_save=true`。需唯一活动世界，不能同传 `config_id` 或 `folder`。

`BACKUP`、`LIST_BACKUPS`、`LIST_VERSIONS`、`RESTORE`、`AUTO_BACKUP`、`STOP_AUTO_BACKUP`、`MARK_IMPORTANT`、`GET_IMPORTANCE`

标记和查询都必须指定 `version_id` 或 `file`，只能选其一。`GET_IMPORTANCE` 返回 `version_id`、`file` 和 `important`，仅说明是否受保护。`MARK_IMPORTANT` 默认设为 `true`，传 `important=false` 解除保护。

```text
cmd=GET_IMPORTANCE;config_id=demo;folder=Notes;version_id=982e53a5329941cdb8b83decf453ed94;from=panel;request_id=importance-001
```

<span id="信号" />
<span id="命令生命周期" />
<span id="响应状态" />

## 响应与信号

`status=error` 表示请求失败。`status=ok` 对长任务只表示已受理。发送前订阅信号，为每次调用使用新的 `request_id`，按原请求号查看 `event`。

- `command_accepted` 表示请求已被接收。请等待最终结果，再判断备份或还原是否完成。
- `command_started` 和 `command_progress` 表示开始和进度。
- `command_completed` 后检查 `result`，受保护备份可再检查 `file` 和 `important`。
- 遇到 `command_failed` 或 `command_error`，检查 `reason`、`error` 和任务日志。信号丢失或自动重进失败时先检查历史与实际文件，避免重复还原。

<span id="创建受保护备份与查询标记" />

## 创建受保护备份

`BACKUP` 可传 `protect=true`，在同一次操作中保护完整、无过滤的单来源版本；数据无变化时复用并保护已有版本。部分范围或过滤备份不满足条件时会拒绝。`BACKUP_ALL` 和 `AUTO_BACKUP` 不接受此参数。

```text
cmd=BACKUP;config_id=demo;folder=Notes;protect=true;from=panel;request_id=protected-001
```

<span id="相关链接" />

## 相关指南

[当前世界与联动组件](/docs/guides/minecraft/knotlink-mod) · [开发集成](/docs/plugins/developing/knotlink-api)
