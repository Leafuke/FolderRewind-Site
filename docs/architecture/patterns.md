---
sidebar_position: 2
title: "架构模式与事务边界"
description: "了解 MVVM、显式依赖、串行配置与事务边界，维护后台 I/O、取消和资源释放，并区分正式 Core 与隔离故障测试。"
reviewed_baseline: "1.11.5-api3.28"
---

# 架构模式与事务边界

<span id="mvvm-模式" />
<span id="静态服务架构" />
<span id="shell-导航模式" />
<span id="配置驱动" />
<span id="部分类组织" />
<span id="序列化策略" />

界面继续使用 MVVM。ViewModel 管理呈现状态与异步命令，视图代码桥接界面事件；耗时 I/O、事务和恢复放在对应服务中。

Core 保留领域与算法，Host 在组合入口提供依赖。仅在真实边界处引入接口或回调，不增加全局服务定位器。日志与诊断通过显式回调交回 Host；已有操作级诊断上下文仍记录测量和计数。

普通测试引用正式 Core，Core 不再被测试项目作为源文件重新编译。仍需链接的 Host 呈现或适配源码有明确清单；已迁入 Core 的类型不得再次链接。故障注入测试和进程探针使用独立输出，不能污染普通构建。

文件移动与行为变更分开审查。保持现有锁顺序、取消行为、资源释放、序列化字段和版本兼容；结构整理不构成改变这些语义的理由。

## 追踪一次文件夹备份 {/* #backup-trace */}

1. 从主页触发单个来源的备份。[`HomePageViewModel.BackupFolderAsync`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/ViewModels/Home/HomePageViewModel.cs#L156) 把选中的来源和备注交给 `BackupService.BackupFolderAsync`。
2. Host 的 [`ExecuteBackupTransactionAsync`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/Services/Backup/BackupService.Transaction.cs) 检查前置条件，调用 `CaptureBackupSourceAsync`，再由 `NativeHistoryCoreGateway.CommitBackupInsideOperationAsync` 交接历史提交。
3. Core 的 [`HistoryCommitCoordinator.CommitAsync`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Core/History/Application/HistoryCommitCoordinator.cs) 核对基线与来源边界。任务页的 `BackupTasksPageViewModel` 观察运行项，完成后到[历史](/docs/guides/history-timeline)核对来源和结果。

若历史已经提交而云上传失败，检查副本状态与诊断，避免重复提交。还原时只有 Host 控制的事务可以改变目标目录并执行回滚。ViewModel 和插件不得在异常处理里自行覆盖文件。
