---
sidebar_position: 4
title: "Minecraft 热还原与玩家保留"
description: "协调 Java 世界保存、退出与还原，选择目标版本和玩家状态保留方式，通过通知与测试世界检查文件恢复和游戏重进结果。"
reviewed_baseline: "1.11.5-api3.28"
---

# Minecraft 热还原与玩家保留

<span id="minecraft-热还原与玩家数据保留" />

热还原会先协调游戏保存与退出，等世界文件释放后，由 FolderRewind 恢复目标内容。准备好游戏侧组件，再用测试世界走完一次流程。

<span id="两种触发方式" />
<span id="执行前提" />
<span id="执行流程源码对照" />
<span id="指令还原到指定备份" />
<span id="指令还原到最新备份" />
<span id="host-管理的还原" />
<span id="目标和模式" />

## 选择目标与方式

在游戏里运行 `/mb list backups`，按日期和备注找到目标版本，点击这一行的「还原」。默认倒计时为 10 秒，期间可以用 `/mb stop` 取消。专用服要先配置还原后的启动脚本。[游戏内还原](./minebackup-mod.md#restore-world) · [专用服重启](./minebackup-mod.md#server-restore)

在 FolderRewind 桌面端，可以从历史中选一个版本，也可以按 `Alt+Ctrl+Z` 快速还原到活动分支唯一的末端版本。当前内容已与目标完全相同时，结果会显示 `NoChanges`。

使用 MineBackup-Mod 4.1.0 和[还原前自动下载](../cloud-recovery.md)时，选中可下载的版本后，FolderRewind 先在游戏仍打开时下载并校验所需归档，再请求保存和退出。下载或校验失败时，先到桌面检查云端授权及缺失的文件。不要重复提交结果不明的还原。

### 外部面板如何固定还原版本 {/* #panel-restore */}

FolderRewind 1.11.5 的 Minecraft 写入走联动 v3。旧面板的 `cmd=RESTORE;current_save=true` 会被拒绝。先在已绑定的 `targetRef` 下读取 `backups` 目录，核对世界、日期和备注，再让操作者确认将被覆盖的目录和还原模式。

下面只展示 v3 的 `restore` 操作中 `options` 的内容。请将示例 UUID 换成所选记录的 `backupRef`，沿用已核实的会话、绑定和来源，为本次请求生成独立的 `operationId`。`clean` 会移除备份范围以外且未被保留的当前内容。部分备份用 `overwrite`。

```json
{
  "backupRef": "35dfccc7-2e64-4b25-bcdc-04f62079b788",
  "mode": "clean",
  "preservePlayerData": true
}
```

按原 `operationId` 核对结果中的版本和实际采用的方式。收到排队回执后请等待完成，结果不明时保持世界关闭。[联动与查询](./knotlink-mod.md)

<span id="玩家保留" />

## 保留玩家状态

在插件设置中启用 `PreservePlayerData`，普通还原会保留所有玩家的位置、朝向、维度、背包、末影箱、经验等选定 NBT 字段。备份中没有的玩家保留完整当前 NBT；统计与进度随备份恢复。

v3 选项 `preservePlayerData` 省略时沿用本地设置。`true` 或 `false` 只影响本次操作。若旧布局与 26.1 玩家数据布局不兼容，先在原游戏版本的测试副本中核实玩家数据。

应用先在暂存区组合目标与保留数据，再执行还原。Checkout 和 Merge 使用分支结果；此处玩家保留用于普通 Restore。

<span id="源码映射" />
<span id="单次路径强保留" />

## 保留某个当前文件或目录

已绑定的 v3 面板可在同一份 `options` 中使用 `preservePaths`。每项相对于目标世界，目录以 `/` 结尾。现有文件内容和已删除状态都优先保留。沿用上面的核对步骤并替换 `backupRef`。范围和限额见[强保留说明](../filters.md#restore-preserve-paths)。

```json
{
  "backupRef": "35dfccc7-2e64-4b25-bcdc-04f62079b788",
  "mode": "clean",
  "preservePaths": ["data/local.dat", "datapacks/"],
  "preservePlayerData": false
}
```

<span id="关键状态与结果" />
<span id="安全建议" />
<span id="常见失败点" />
<span id="流程时序文本版" />
<span id="状态机说明" />
<span id="相关链接" />
<span id="请求响应示例" />
<span id="完成与恢复状态" />

## 检查还原与重进

从[通知中心](/docs/guides/notifications)分别查看文件恢复和游戏重进结果。重进失败时先检查游戏环境，文件恢复结果保留在详情中。需要恢复处理时，完成应用诊断中的步骤后再进入世界。

先在副本中逐项检查玩家背包和位置。关闭保留再测试一次，确认统计和进度来自备份。基岩版请先关闭游戏，再按普通文件夹还原。
