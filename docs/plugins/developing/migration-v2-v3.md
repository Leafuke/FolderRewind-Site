---
sidebar_position: 20
title: "v2 到 v3 迁移与故障恢复"
description: "将旧 v2 插件职责迁移到独立 API 3 契约，重新设计激活、发现、设置和备份还原能力。"
reviewed_baseline: "1.11.5-api3.28"
---

# v2 到 v3 迁移与故障恢复

| 找回旧数据的用户 | 维护旧插件的作者 |
| --- | --- |
| 先复制配置、历史、归档和插件私有数据。阅读[迁移步骤](/docs/guides/data-migration)，再到插件中心确认新版插件和来源。 | 保留原来的稳定身份映射和测试数据。从[最小项目](/docs/plugins/developing/quick-start)开始，用下表逐项替换旧接口，并在副本上验证恢复。 |

Plugin System v3 是断代接口，不加载旧 v2 插件。一次性用户数据迁移不构成运行时兼容层。先备份配置、插件数据和归档；作者重新实现并编译独立 SDK 插件。

## 职责迁移表

| v2 接口／钩子 | v3 责任 |
|---|---|
| Initialize、GetSettingsDefinitions | ActivateAsync + 静态 typed settings |
| TryDiscoverManagedFolders、ConfigAugmenter | Discovery／ConfigReconciliation 的草稿与修订提案 |
| OnBeforeBackupFolder、BackupPreparationProvider | FilePolicy／BackupScope／BackupConsistency |
| OnAfterBackupFolder 改归档 | ArtifactTransformer 事务；只读观察用 CompletionObserver |
| OnBeforeRestoreFolder、OnAfterRestoreFolder | RestoreCoordinator／RestoreStagingPreparation，Host 写目标 |
| HotkeyProvider | PluginCommandDescriptor |
| ParameterizedKnotLinkCommandHandler、CapabilityProvider | KnotLinkIntegration + 可选 TargetResolver |

IFolderRewindPlugin 名称仍在，但方法契约已改变。移除宿主 DLL／Models 引用、旧字符串设置和路径式状态所有权；声明能力／服务与运行注册一致。

## 用户升级

应用可通过内置 MineRewind 离线迁移旧数据，保留启用选择和设置。旧插件文件进入可恢复的隔离区。请保留隔离区原件，第三方插件需等待作者提供 v3 包和迁移说明。把 ZIP 改名为 `.frplugin` 无法转换旧插件。

## 故障处理

配置损坏进入 Recovery Center，先保存诊断和原文件，再选择受控恢复。Safe Mode（--safe-mode）暂时禁用代码执行，不重写 Enabled Intent。操作／卸载／迁移中断让启动恢复日志处理；不要删除整个 config.json、quarantine 或 history。

验证恢复后配置身份、Provider State、插件设置、运行状态和归档可还原性，再恢复自动化。读取失败或 RecoveryRequired 时先修复，不能继续破坏性写入。
