---
sidebar_position: 11
title: "把旧特殊配置迁移为作业"
description: "将旧特殊配置中的世界备份和外部命令整理为一次性作业，核对稳定标识、阶段顺序和系统调度，再验证无人值守运行。"
reviewed_baseline: "minebackup-1.17.0"
---

# 把旧特殊配置迁移为作业

旧的特殊配置（Special Config）和内置计划已停用。MineBackup 会保留旧数据，但不会自动执行或转换它们。要继续原来的工作流，先记录每一步的目标、顺序和运行时间。

<span id="核心开关" />

<span id="任务类型" />

<span id="backup" />

<span id="command" />

<span id="script" />

<span id="执行顺序" />

## 把每项工作对应到步骤 {/* #steps */}

| 原工作 | 在作业中的写法 |
| --- | --- |
| 备份世界 | 用 Backup 步骤指定备份配置的 `ConfigId` 与世界相对路径。通过 `config list` 和 `world list` 查找。 |
| 运行外部程序 | 用 Process 步骤分别填写可执行文件和参数。旧的命令文本或脚本需逐项检查。需要 shell 时要显式指定它。 |
| 先备份再运行命令 | 把命令放在下一个阶段。阶段依次执行，同阶段的步骤可并行。 |

例如旧计划每天 22:00 先备份 `world`，成功后再运行统计程序。迁移后，在[同一作业](./cli/jobs.md)中建立两个阶段。第一阶段只备份 `world`，第二阶段只运行统计程序。若第一阶段失败，第二阶段会跳过。每天 22:00 的触发时间只填在系统调度器里。

<span id="推荐配置流程" />

<span id="常见故障" />

## 验证后再安排时间 {/* #schedule */}

按[清单指南](./cli/profile-manifest.md)检查和导入作业。用将来运行调度器的账户执行 `job show` 和 `job run`，确认备份历史与各步骤结果。然后让 [systemd timer](./cli/linux-systemd.md) 或 [Windows 任务计划程序](./cli/windows-task-scheduler.md) 调用同一条命令，每次都指定配置档的绝对路径。只有需要长期监听游戏联动等功能时才启动 [`serve`](./cli/serve.md)。
