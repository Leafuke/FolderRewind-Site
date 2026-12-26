---
title: Death Rewind（死亡回溯）
description: 在单人世界或 LAN 房主的死亡界面，通过 Death Rewind 请求 MineBackup 恢复当前后端的最新版本
reviewed_baseline: "1.11.5-api3.28"
---

# Death Rewind（死亡回溯）

Death Rewind 通过游戏内的 **MineBackup-Mod API v2** 请求检查点，并在死亡界面提供回溯入口。一代 MineBackup 主程序与联动模组之间使用 **Minecraft 联动协议 v3**。将附属模组与联动模组安装在托管世界的游戏实例中。[一代游戏联动](../minebackup-v1/knotlink-integration.md)

## 支持范围与前置

[Death Rewind 2.2.0](https://github.com/Leafuke/DeathRewind/releases/tag/v2.2.0) 为单机玩家和 LAN 房主提供定时检查点与死亡界面回溯。按下表同时选择附属模组和[主模组](./minebackup-mod.md)。以下搭配以 FolderRewind 1.11.5 为准。

| 游戏与加载器 | MineBackup-Mod |
| --- | --- |
| Fabric 26.1–26.1.2、26.2、26.4 | 4.1.0 对应版本及 Fabric API |
| NeoForge 1.21–1.21.8 | 4.1.0 对应区间 |
| Forge 1.20–1.20.1 | 4.1.0 |
| Forge 1.20.2–1.20.4 | [历史版 4.0.2 的 Forge 包](https://github.com/Leafuke/MineBackup-Mod/releases/tag/v4.0.2)，该区间已停止维护 |

Fabric 26.4 还需要 Loader 0.20.1+ 和 Fabric API 0.169.3+26.4 或更新的 26.4 构建。旧版组合请先在存档副本中测试，勿直接降级世界。

## 安装

在 MineBackup 中配置世界，或在 FolderRewind 中通过 MineRewind 配置世界。安装匹配的 MineBackup-Mod、Death Rewind 和该构建要求的加载器依赖。进入测试世界，用 `/mb status` 核对目标，先通过模组完成一次普通备份，再试自动检查点。

## 定时检查点

Death Rewind 按集成服务器实际运行的 Tick 计算间隔。计时在以下情况下暂停。

- 世界停止 Tick，例如单人游戏暂停。
- 房主死亡并等待重生。
- 已手动暂停定时检查点。
- 已有 Death Rewind 检查点请求正在执行。

房主活着且世界正常运行时，LAN 来访者死亡期间照常计时。

达到间隔后，Death Rewind 会通过 MineBackup API v2 为当前世界请求一次备份，并传递配置中的完整/增量模式和压缩参数。

同一时间最多存在一个 Death Rewind 检查点请求。MineBackup 忙碌、后端失败或请求异常后，下一次尝试等待一个完整周期。

Death Rewind 的定时器与 MineBackup 的 `/mb auto` 是独立计划。MineBackup 的世界操作门负责协调同一世界的操作。

### 检查点指令

房主、拥有操作员权限等级 2 或更高的玩家和控制台可在集成服务器使用这些指令。

| 指令 | 行为 |
| --- | --- |
| `/dr status` | 查看检查点状态和计时 |
| `/dr pause` | 暂停本次会话的定时检查点 |
| `/dr resume` | 解除手动暂停，计时仍须等房主重生及现有检查点结束 |
| `/dr interval <分钟>` | 将本次会话的间隔设为 1～1440 分钟并重置计时 |

## 死亡界面回溯

房主的死亡界面提供“回溯到最新备份”按钮。按钮遵守原版的 20 Tick 防误触延迟，可用条件如下。

- 当前客户端是本机集成服务器的房主。
- MineBackup 报告当前世界可操作且空闲。
- 当前界面可以提交一次新的回溯。

点击后立即请求当前后端解析的最新恢复目标。连接 FolderRewind 时，目标为活动分支的唯一尖端版本，可来自 Death Rewind、JEA、自动任务或手动备份。

回溯使用 MineBackup 的默认反馈，保存、退出、还原和重进也由 MineBackup 负责。请求被拒绝、失败或取消时，Death Rewind 会解除 `forceDeathRewind` 对原版按钮的限制。

回溯结果未确认时，原版按钮恢复可用。若已取得原后端和操作号，Death Rewind 会进行有限次数的只读复查，也可点击“查看回溯结果”查询同一个操作。确认恢复失败且回溯重新可用后，玩家可以主动再次回溯。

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
| `showBackupInfo` | 是否在聊天栏显示定时检查点结果 |
| `forceDeathRewind` | 回溯可用或已提交时，是否暂时禁用原版死亡按钮 |
| `backup.mode` | `full` 或 `incremental` |
| `backup.compressionMethod` | `LZMA2`、`Deflate`、`BZip2` 或 `zstd` |
| `backup.compressionLevel` | `zstd` 为 1～22，`BZip2` 为 1～9，`LZMA2` 和 `Deflate` 为 0～9 |

配置只在服务器会话启动时读取。修改后退出并重新进入世界。无效 JSON、错误字段类型、未知枚举或越界数值会让本次会话禁用 Death Rewind，并保留原文件。

## 归档保留与实际边界

Death Rewind 检查点、JEA 快照和普通 MineBackup/FolderRewind 备份共用绑定项目的归档保留策略。

首次定时检查点前，可以先手动保存一个版本。最新归档可能已经包含伤害或世界变化。需要更早状态时，在历史中选择合适版本。

<a id="候选版人工验收" />

## 人工验收

1. 在测试世界先手动备份一次，再用 `/dr interval 1` 和 `/dr status` 观察一次定时检查点。
2. 在 LAN 测试来访者和房主分别死亡。核对来访者死亡时计时继续，以及房主等待重生期间 `/dr resume` 只解除手动暂停。
3. 在测试世界开启 `forceDeathRewind`，分别验证回溯失败后原版按钮恢复可用，以及回溯成功后 MineBackup 显示反馈并重进世界。
4. 模拟一笔已提交的回溯暂时无法取得终态。核对原版按钮可用，并验证自动复查和“查看回溯结果”只读取同一操作的回执。

## 相关文档

- [Minecraft 专题总览](/docs/guides/minecraft/overview)
- [MineBackup 联动模组](/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin（Spigot/Paper）](/docs/guides/minecraft/minebackup-plugin)
- [Just Enough Accidents（险兆备份）](/docs/guides/minecraft/just-enough-accidents)
- [热还原机制详解](/docs/guides/minecraft/hot-restore)
