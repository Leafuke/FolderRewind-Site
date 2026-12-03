---
title: Death Rewind（死亡回溯）
description: 在 Fabric 单人世界死亡后，从死亡界面一键回溯到 MineBackup 的最新归档，避免灾难性损失重开存档
reviewed_baseline: "1.10-api3.17"
---

# Death Rewind（死亡回溯）

Death Rewind 通过游戏内的 **MineBackup-Mod API v2** 请求检查点，并在死亡界面提供回溯入口。一代 MineBackup 主程序与联动模组之间使用 **Minecraft 联动协议 v3**。将附属模组与联动模组安装在托管世界的游戏实例中。[一代游戏联动](../minebackup-v1/knotlink-integration.md)

## 支持范围与前置

这里的检查点和死亡界面回溯用于单人世界或 LAN 房主。请在 [Death Rewind 发布页](https://github.com/Leafuke/DeathRewind/releases)选择与游戏和加载器匹配的构建。加载器要求的依赖是 **MineBackup-Mod 游戏模组**，只安装桌面程序无法满足该依赖。

## 安装

在 MineBackup 中配置世界，或在 FolderRewind 中通过 MineRewind 配置世界。安装匹配的 MineBackup-Mod、Death Rewind 和该构建要求的加载器依赖。进入测试世界，用 `/mb status` 核对目标，先通过模组完成一次普通备份，再试自动检查点。

## 定时检查点

Death Rewind 按服务器实际运行 Tick 计算间隔。以下状态不会推进计时：

- 单人游戏暂停。
- 世界没有运行。
- 已有 Death Rewind 检查点请求正在执行。
- 死亡界面已经打开。

达到间隔后，Death Rewind 会通过 MineBackup API v2 为当前世界请求一次备份，并传递配置中的完整/增量模式和压缩参数。

同一时间最多存在一个 Death Rewind 请求。MineBackup 忙碌、后端失败或请求异常时，本次不会排队或立即重试，而是在下一个完整周期再次尝试。

Death Rewind 的定时器与 MineBackup 的 `/mb auto` 是两套独立计划；两者可以同时启用，但 MineBackup 的世界操作门会阻止并发修改同一世界。

## 死亡界面回溯

死亡界面会在原版按钮下方增加“回溯到若干分钟前”按钮。按钮会等待原版 20 Tick 防误触延迟，并且只在以下条件满足时启用：

- 当前游戏由本机集成服务器承载。
- MineBackup 报告当前世界可操作。
- MineBackup 当前没有其他备份、目录或恢复操作。
- Death Rewind 没有已经提交的恢复请求。

点击后立即请求当前后端解析的恢复目标。连接 FolderRewind 时，目标为活动分支的唯一尖端版本，可来自 Death Rewind、JEA、自动任务或手动备份。MineBackup API 负责随后保存、退出、还原和重进。

从保存世界、玩家断开、FolderRewind 执行还原到客户端自动重连，整个生命周期都由 MineBackup 负责。请求被拒绝、异常或失败时，Death Rewind 会显示原因并解除 `forceDeathRewind` 对原版按钮的限制。

## 默认配置

首次进入世界生成的 `config/death-rewind.json`：

```json
{
  "schemaVersion": 1,
  "enabled": true,
  "intervalMinutes": 5,
  "showBackupInfo": true,
  "forceDeathRewind": false,
  "backup": {
    "mode": "incremental",
    "compressionMethod": "zstd",
    "compressionLevel": 6
  }
}
```

| 字段 | 说明 |
| --- | --- |
| `enabled` | 是否为新服务器会话启用 Death Rewind |
| `intervalMinutes` | 检查点间隔，范围 1～1440 分钟 |
| `showBackupInfo` | 是否在聊天栏显示检查点结果 |
| `forceDeathRewind` | 回溯可用或已提交时，是否暂时禁用原版死亡按钮 |
| `backup.mode` | `full` 或 `incremental` |
| `backup.compressionMethod` | `LZMA2`、`Deflate`、`BZip2` 或 `zstd` |
| `backup.compressionLevel` | `zstd` 为 1～22，其余算法按实现支持 0～9 |

配置只在服务器会话启动时读取。修改后退出并重新进入世界；无效 JSON、错误字段类型、未知枚举或越界数值会让本次会话禁用 Death Rewind，原文件不会被静默改写。

## 归档保留与实际边界

Death Rewind 检查点、JEA 快照和普通 MineBackup/FolderRewind 备份共用相同的归档保留策略。它没有独立配额、固定槽位或归档保护。

首次定时检查点前，可以先手动保存一个版本。死亡回溯使用当前后端解析的目标，归档可能已经包含伤害或世界变化；需要更早状态时，在历史中选择合适版本。

## 相关文档

- [Minecraft 专题总览](/docs/guides/minecraft/overview)
- [MineBackup 联动模组](/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin（Spigot/Paper）](/docs/guides/minecraft/minebackup-plugin)
- [Just Enough Accidents（险兆备份）](/docs/guides/minecraft/just-enough-accidents)
- [热还原机制详解](/docs/guides/minecraft/hot-restore)

第一次使用时，请先在测试世界演练一次“创建检查点—死亡—回溯—重新进入”的完整流程。
