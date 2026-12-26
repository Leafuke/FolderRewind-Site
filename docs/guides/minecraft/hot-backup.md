---
sidebar_position: 3
title: "Minecraft 热备份"
description: "准备 KnotLink 与游戏侧组件，在 Java 世界运行时协调保存与文件读取，选择一致性要求，并检查实际备份结果和警告。"
reviewed_baseline: "development-1.11-api3.25"
---

# Minecraft 热备份

<span id="minecraft-热备份与一致性租约" />

热备份让你在游戏中保存进度。MineRewind 识别活动世界，并与游戏侧组件协调世界保存和读取时机。

如果使用第一代主程序，请按 [MineBackup 游戏内备份指南](../minebackup-v1/hot-backup.md)检查世界绑定与备份结果。

<span id="触发条件" />
<span id="目标与活动检测" />

## 准备游戏联动

在 FolderRewind 设置中运行「Minecraft 入门预设」，为 Java 世界建好项目，再安装适合加载器的游戏模组。打开世界，执行 `/mb status` 核对项目名和存档路径。[预设与创建项目](./quick-start.md) · [模组安装](./minebackup-mod.md)

活动世界结合有效路径与 `session.lock` 状态识别。手动备份、默认 `Alt+Ctrl+S` 和远程命令进入同一任务流程。

## 玩游戏时更新文件夹副本

创建项目时选择「文件夹副本」，并让兼容的 MineBackup-Mod 绑定到这个世界。先用 `/mb status` 核对实际目录，再从桌面手动备份一次。游戏会先保存世界，FolderRewind 会在游戏允许读取的时间内复制文件。任务完成后，在项目里选择「打开副本」核对刚保存的世界。确认手动更新成功后，也可以让计划备份更新这份副本。

如果界面提示世界未绑定、游戏端需要更新或读取时间已过，请按提示重新绑定、更新模组，或保存并退出世界后再更新副本。需要从游戏里挑选某一天的存档还原时，请使用「版本备份」项目。

<span id="与普通备份的差异" />
<span id="关键超时与行为" />
<span id="推荐实践" />
<span id="源码映射" />
<span id="协调" />
<span id="prefer-与-require" />

## 选择一致性要求

| 设置 | 处理方式 |
| --- | --- |
| Prefer | 优先协调保存；允许的降级路径会保留备份并记录警告 |
| Require | 满足握手、保存及稳定读取条件后开始捕获，条件不足时显示阻断原因 |

开始后，游戏侧组件保存世界并回传状态，应用在受控来源上完成枚举与归档。结束、取消或失败后释放本次协调与临时资源。

<span id="典型响应" />
<span id="命令触发示例" />
<span id="执行流程源码对照" />
<span id="流程时序文本版" />
<span id="相关链接" />
<span id="触发入口" />
<span id="请求" />
<span id="请求与验证" />

## 发起备份并检查结果

在游戏聊天中执行 `/mb backup 村庄改造前`。等聊天报告成功后，用 `/mb list backups` 按备注找到这条记录。

从外部管理面板调用 FolderRewind 的 KnotLink 参数化接口（v2）时，可先用 `GET_CAPABILITIES` 检查 `BACKUP` 的参数，再发送下面的请求。

```text
cmd=BACKUP;current_save=true;backup_mode=smart;from=panel;request_id=hot-001
```

面板按 `request_id` 查找这次请求的结果。也可以在 FolderRewind 的[通知中心](/docs/guides/notifications)展开备份详情，查看实际采用的备份方式和警告。

第一次用于整合包时，试一次在线备份、取消和历史还原，在世界副本中检查建筑、实体和玩家状态。
