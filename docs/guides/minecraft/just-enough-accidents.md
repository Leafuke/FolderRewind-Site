---
title: Just Enough Accidents（险兆备份）
description: 检测 Minecraft 高风险状态并自动创建事故现场快照，在死亡、爆炸等意外发生前保留可回溯的存档点
reviewed_baseline: "1.10-api3.17"
---

# Just Enough Accidents（险兆备份）
Just Enough Accidents（JEA）检测游戏中的危险状态，通过 MineBackup-Mod 的游戏内 API 请求备份。使用一代时，模组会通过 Minecraft 联动协议 v3 绑定选定的 MineBackup 世界。[配置游戏联动](../minebackup-v1/knotlink-integration.md)

JEA 保存检测触发时的事故现场。低生命值或图腾触发的快照可能已经包含伤害与图腾消耗；需要较早进度时，可以在历史中选择之前的版本。

## 支持范围与前置

按游戏和加载器选择配套的 JEA 与 MineBackup-Mod 构建。Fabric 还需安装 Fabric API。在 MineBackup 中绑定世界，或配置 FolderRewind 和 MineRewind。Fabric 26.2 构建支持专用服务器及世界级安全锚点。其他已列出的目标（Fabric 26.1、NeoForge 1.21、Forge 1.20）可在单人世界或 LAN 房主端创建事故快照。[下载与前置要求](https://github.com/Leafuke/JustEnoughAccidents/releases)

## 首发检测器

默认启用的检测器包括：

1. 预测致命摔落。
2. 氧气即将耗尽。
3. 进入岩浆且没有抗火效果。
4. 滑翔中的鞘翅剩余耐久过低。
5. 有效生命值（生命值加伤害吸收）过低。
6. 不死图腾成功触发。
7. 玩家附近有正在膨胀的苦力怕。
8. 附近 TNT 即将爆炸；默认排除水下 TNT。
9. 玩家的宠物生命值过低。
10. 数据包或命令方块发出的计分板请求。

检测结果会交给 MineBackup API v2 创建当前世界备份。归档成功后，世界所有者会收到可点击的还原文本，该文本调用 MineBackup 现有的 `/mb restore` 确认流程。

## 冷却、合并与归档保留

- 同一 Tick 内的多个险兆会合并为一份世界快照。
- MineBackup 接受请求后进入默认 60 秒全局冷却；立即拒绝不会占用冷却。
- 正在执行的请求、冷却期间的请求和后端拒绝不会排队重试。
- 快照使用绑定项目的保留设置。
- 频繁触发可能使较旧归档按正常策略清理；JEA 不提供独立配额、固定槽位或保护槽位。

## 计分板触发

JEA 不会自动创建计分板目标。数据包或管理员可以先执行：

```mcfunction
scoreboard objectives add jea_request dummy
scoreboard players add #global jea_request 1
```

JEA 会把所有大于等于 1 的值合并为一次请求，并在提交前将 `#global` 分数设为 0。即使请求因为冷却或后端忙碌而没有执行，分数也不会恢复或排队。

## 默认配置

首次进入世界生成的 `config/just-enough-accidents.json`：

```json
{
  "schemaVersion": 1,
  "enabled": true,
  "cooldownSeconds": 60,
  "backup": {
    "mode": "incremental",
    "compressionMethod": "zstd",
    "compressionLevel": 6
  },
  "detectors": {
    "fatalFall": { "enabled": true },
    "lowAir": {
      "enabled": true,
      "triggerAir": 60,
      "rearmAir": 200
    },
    "lava": { "enabled": true },
    "elytra": {
      "enabled": true,
      "remainingDurability": 10
    },
    "lowHealth": {
      "enabled": true,
      "effectiveHealth": 2.0
    },
    "totem": { "enabled": true },
    "creeper": {
      "enabled": true,
      "normalRadius": 6.0,
      "chargedRadius": 12.0
    },
    "tnt": {
      "enabled": true,
      "radius": 12.0,
      "maxFuseTicks": 40,
      "excludeUnderwater": true
    },
    "petDanger": {
      "enabled": true,
      "radius": 32.0,
      "healthThreshold": 0.25
    }
  },
  "scoreboard": { "enabled": true }
}
```

配置只在服务器会话启动时读取；修改后退出并重新进入世界。无效 JSON、错误枚举或越界数值会保留原文件，并禁用当前会话的 JEA。

<span id="当前不包含" />

## 安全锚点与专用服务器

在支持安全锚点的 Fabric 构建上，有符合条件的玩家在线且一段时间内未检测到风险时，JEA 会请求创建 `[JEA SAFE]` 备份。发生事故后，可以选择首次检测时间之前的锚点。它与普通备份共用保留策略。专用服务器上的恢复按钮会将命令填入聊天框，由玩家发送并经模组检查权限。事故本身不会自动触发还原。

## 相关文档

- [Minecraft 专题总览](/docs/guides/minecraft/overview)
- [MineBackup 联动模组](/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin（Spigot/Paper）](/docs/guides/minecraft/minebackup-plugin)
- [Death Rewind（死亡回溯）](/docs/guides/minecraft/death-rewind)
- [FolderRewind 过滤器与备份策略](/docs/guides/filters)

启用前请先在测试世界观察一次触发、归档和手动还原流程，确认检测阈值符合你的整合包玩法。
