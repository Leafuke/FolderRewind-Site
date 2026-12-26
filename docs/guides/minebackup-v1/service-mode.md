---
sidebar_position: 17
title: "旧 Windows 服务与服务器部署"
description: "识别旧安装残留的 Windows 服务，检查可执行文件和启动参数，选择系统任务计划或常驻 CLI 来部署新的备份作业。"
reviewed_baseline: "minebackup-1.17.0"
---

# 旧 Windows 服务与服务器部署

MineBackup 的旧 Windows Service Mode 已停用。不要把桌面程序的 `--service` 参数用来部署服务器。新部署可让任务计划程序运行一次性作业，或启动需要长期监听游戏联动的 `serve`。

<span id="当前支持什么" />

<span id="为什么删除前必须验证" />

## 确认服务属于哪个程序 {/* #identify */}

在 Windows“服务”中查看旧服务的可执行文件路径和启动参数。只有明确指向旧 MineBackup 可执行文件并使用 `--service` 的条目才属于这项清理。服务名称相同并不足以确认归属。

<span id="推荐清理流程" />

<span id="清理失败时怎么做" />

## 停用旧任务后切换 {/* #retire */}

先保留配置档、历史与归档，确认当前没有备份或还原正在执行。使用原来安装该服务的管理或卸载入口处理已核实的旧服务；路径、发布者或权限无法核实时，记录服务属性供管理员检查。再按 [Windows 任务计划](./cli/windows-task-scheduler.md) 手动运行新作业，核对目标和备份结果后启用计划。

切换后，在任务计划程序中核对新任务的「上次运行结果」、任务历史和下次运行时间。再用同一配置档查看 [CLI 作业](./cli/jobs.md)的目标世界和备份历史。若计划已运行但没有新归档，按[自动备份](./automation.md#check)区分无变化与失败。
