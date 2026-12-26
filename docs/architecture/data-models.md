---
sidebar_position: 6
title: "配置与不可变历史模型"
description: "理解项目配置、来源身份、来源检查点与分支，区分共享历史事实、本机工作区和备份表示，维护正确的持久化与恢复关系。"
reviewed_baseline: "1.11.5-api3.28"
---

# 配置与不可变历史模型

<span id="配置与不可变历史数据模型" />

<span id="appconfig" />
<span id="appconfig-层级结构" />
<span id="backupconfig" />
<span id="globalsettings" />
<span id="managedfolder" />
<span id="序列化" />
<span id="核心模型说明" />

## 用户配置

`AppConfig` 组织全局设置、项目和预设。`BackupConfig` 保存稳定 ID、修订、Kind、来源、归档、过滤、自动化、云与加密设置。`ManagedFolder` 保留来源 ID、路径、显示名、SourceScope 和 Provider State。

Kind 使用 OwnerId + KindId，提供器状态使用 StateOwnerId + 项目及可选来源定位。配置显示名称可以变化，身份继续用于历史关联。

<span id="历史与任务" />
<span id="增量备份元数据" />
<span id="历史事实" />
<span id="来源拥有分支" />

## 共享历史事实

```mermaid
flowchart LR
  Run[Backup Run] --> CP[Source Checkpoint]
  CP --> SV[Source Version]
  SV --> Rep[Version Representation]
  Rep --> Copy[Storage Replica]
  BU[Source Branch Update] --> CP
  WS[Local Workspace] --> BU
```

Backup Run 记录一次调用及参与来源的结果。Source Checkpoint 记录单个来源的历史位置和 Version；Checkpoint parents 表达历史延续，Version parents 表达内容来源。

每个来源拥有自己的 Branch，同一项目的两个来源可以分别使用 `main`。Branch Update 通过不可变更新推进分支。普通还原更新内容基线，Checkout 切换活动分支。

Representation 说明版本的物化方式、依赖与精度，Replica 记录物理副本生命周期。Commit Pack 原子公开共享事实，Annotation 记录备注、Pin 和展示更新。

<span id="本机与缓存" />

## 本机状态与缓存

Workspace 持久记录活动分支、延续锚点和内容基线，Local Replica Catalog 记录本机载荷位置；两者由本机管理。History Index 和 Capture Baseline Cache 可从已有事实或新捕获重建。

Safety Snapshot 独立保护来源检查点及依赖，保持活动分支状态。配置、历史和归档通过各自的[迁移流程](/docs/guides/data-migration)搬迁。

公开插件快照使用 Abstractions record，Host 内部模型由应用与 Core 管理。

## 两个来源，三次备份

项目同时管理笔记和照片。第二次只改了笔记，第三次两个来源都没有变化。假设捕获范围不变且本机基线可靠，版本引用如下。

```text
Run 1    Notes → N1             Photos → P1
Run 2    Notes → N2             Photos → P1 (reused)
Run 3    Notes → N2 (reused)    Photos → P1 (reused)
```

`NoChanges` 可以复用已有内容版本。一次运行与一个新归档并不一一对应。迁移时先确认是否只导出了配置。历史包若引用外部归档，要另外保留实际文件。若包含归档，仍需备好密码和解码插件。本机连接凭据与工作区状态需另行核对。见[迁移指南](/docs/guides/data-migration)。
