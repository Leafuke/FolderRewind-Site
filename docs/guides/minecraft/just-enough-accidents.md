---
title: Just Enough Accidents（险兆备份）
description: 检测 Minecraft 险兆并通过 MineBackup 创建事故现场快照，在 Fabric 26.2 和 Fabric 26.4 管理世界级安全锚点
reviewed_baseline: "1.11.5-api3.28"
---

# Just Enough Accidents（险兆备份）

Just Enough Accidents（JEA）检测游戏中的危险状态，通过 MineBackup-Mod 的游戏内 API 请求备份。使用一代时，模组会通过 Minecraft 联动协议 v3 绑定选定的 MineBackup 世界。[配置游戏联动](../minebackup-v1/knotlink-integration.md)

JEA 保存检测触发时的事故现场。低生命值或图腾触发的快照可能已经包含伤害与图腾消耗。需要较早进度时，可以在历史中选择之前的版本。

## 支持范围与前置

[JEA 0.4.0](https://github.com/Leafuke/JustEnoughAccidents/releases/tag/v0.4.0) 的五种构建都支持单机和 LAN 房主。请先为世界建立版本备份，再按加载器安装 JEA 和[匹配的主模组](./minebackup-mod.md)。

| 游戏与加载器 | 运行环境 | 专服与安全锚点 |
| --- | --- | --- |
| Fabric 26.1–26.1.2 | Java 25、Loader 0.18.4+、Fabric API | 不支持 |
| Fabric 26.2 | Java 25、Loader 0.19.3+、Fabric API | 支持 |
| Fabric 26.4 | Java 25、Loader 0.20.1+、Fabric API 0.169.3+26.4 或更新的 26.4 构建 | 支持 |
| NeoForge 1.21–1.21.8 | Java 21、NeoForge 21.0.167+ | 不支持 |
| Forge 1.20–1.20.4 | Java 17、Forge 46+ | 不支持 |

FolderRewind 1.11.5 需要 MineBackup-Mod 4.0.2 或更新版。Forge 1.20.2–1.20.4 仅使用上文主模组指南中的历史版组合。

## 首发检测器

默认启用以下检测器。

1. 预测致命摔落。
2. 氧气即将耗尽。
3. 进入岩浆且没有抗火效果。
4. 滑翔中的鞘翅剩余耐久过低。
5. 有效生命值（生命值加伤害吸收）过低。
6. 不死图腾成功触发。
7. 玩家附近有正在膨胀的苦力怕。
8. 附近 TNT 即将爆炸，默认排除水下 TNT。
9. 玩家的宠物生命值过低。
10. 数据包或命令方块发出的计分板请求。

低氧检测会核对玩家眼部是否入水、是否处于气泡柱中，以及原版的水下呼吸状态。有效生命值默认在 2 或更低时触发，并在恢复到 4 后可再次触发。JEA 按三维半径查找宠物，持续留在同一片岩浆只触发一次。

检测结果会交给 MineBackup API v2 创建当前世界备份。归档可用后，集成服务器房主可通过聊天消息进入 `/mb restore` 确认流程。

## 冷却、合并与归档保留

- 同一 Tick 内的多个险兆会合并为一次世界快照请求。
- MineBackup 接受请求后进入默认 60 秒全局冷却。提交期间收到拒绝时，下一次独立险兆仍可立即触发。
- 正在执行的请求、冷却期间的请求和后端拒绝不会排队重试。
- 事故快照、安全锚点和普通备份共用绑定项目的归档保留策略。

### 恢复事故现场后的首次扫描

在同一存档路径恢复已有凭证的事故快照后，JEA 在对应玩家的首次扫描核对玩家、维度、险兆类型和来源。精确匹配的持续险兆视作此前已触发。脱险后再次遇到该危险、遇到新的危险或其他玩家遇险时，保护照常触发。图腾和计分板请求按各自事件触发。

缺少有效凭证时，首次扫描照常保护，包括旧归档、复制到其他路径的存档，以及原运行存档的清理还未确认的情况。JEA 在每个实际存档路径保留最近 1024 条已确认凭证，归档仍由绑定项目按其保留策略管理。

## 计分板触发

JEA 不会自动创建计分板目标。数据包或管理员可以先执行：

```mcfunction
scoreboard objectives add jea_request dummy
scoreboard players add #global jea_request 1
```

JEA 会把所有大于等于 1 的值合并为一次请求，并在提交前将 `#global` 分数设为 0。即使请求因为冷却或后端忙碌而没有执行，分数也不会恢复或排队。

## 默认配置

首次进入世界会生成 `config/just-enough-accidents.json`。各维护目标的通用默认配置如下。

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

配置只在服务器会话启动时读取。修改后退出并重新进入世界。无效 JSON、错误枚举或越界数值会禁用当前会话的 JEA，并保留原文件。

<span id="当前不包含" />

## 安全锚点与专用服务器

此功能适用于 Fabric 26.2 和 Fabric 26.4。默认至少一名合格玩家在线且连续 30 秒没有已知危险后，JEA 会检查当前绑定的活动分支是否需要 `[JEA SAFE]` 备份。已确认锚点的默认刷新间隔为 30 分钟。后端报告无变化时，目录中仍有可用锚点才计为已刷新。这两个目标在配置中另有 `safeAnchor.enabled`、`safeAnchor.quietSeconds` 和 `safeAnchor.refreshMinutes`，默认分别为 `true`、`30` 和 `30`。

事故发生后，JEA 优先提供已创建的事故现场恢复目标，再查询与当前绑定相符且早于首次检测时间的本地可用锚点。未创建事故快照时，也会尝试查询已有锚点。已有锚点写入时，事故批次最多等待 2 秒，超时后本批结束。专用服务器可用的恢复按钮会将命令填入聊天框，由玩家发送并经 MineBackup 权限检查。

### 安全锚点指令

集成服务器房主或拥有原版管理员权限的命令来源可以查询和解除待确认记录。

| 指令 | 行为 |
| --- | --- |
| `/jea anchor status` | 查看锚点写入状态和待确认的本地记录 UUID |
| `/jea anchor resolve <记录号>` | 核实原操作已停止后，用 `status` 显示的记录号解除等待，待下一次正常安静期重新评估 |

JEA 会在能识别原操作时查询该锚点写入的操作回执，并保留世界与提交时的后端关联。JEA 的备份写入等待明确终态或管理员解除记录。解除只处理等待状态，原操作结果仍以 MineBackup 为准。

<a id="候选版人工验收" />

## 人工验收

1. 在测试世界触发一次持续险兆，观察接受与归档反馈。保持原危险时只触发一次。脱险并过冷却后，再次遇险应创建新的请求。
2. 在同一存档路径恢复带凭证的事故快照，核对首次扫描仅保留精确匹配险兆的触发状态。另用缺少凭证的归档或复制存档验证首次扫描照常保护。
3. 在 Fabric 26.2 和 Fabric 26.4 核对安静期、可用锚点与事故时间、待确认记录和 `resolve` 后的维护行为。专用服务器还应验证恢复命令须由授权玩家发送。

## 相关文档

- [Minecraft 专题总览](/docs/guides/minecraft/overview)
- [MineBackup 联动模组](/docs/guides/minecraft/minebackup-mod)
- [MineBackupPlugin（Spigot/Paper）](/docs/guides/minecraft/minebackup-plugin)
- [Death Rewind（死亡回溯）](/docs/guides/minecraft/death-rewind)
- [FolderRewind 过滤器与备份策略](/docs/guides/filters)
