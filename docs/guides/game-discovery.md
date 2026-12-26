---
sidebar_position: 20
title: "自动发现游戏存档 Beta"
description: "扫描常见 Windows 游戏存档位置，按游戏和备份集合选择资源，检查账号、路径和范围，再结合预设创建备份项目。"
reviewed_baseline: "1.11.5-api3.28"
---

# 自动发现游戏存档 Beta

从「新建备份项目 → 其他游戏」或「自动发现游戏存档 Beta」进入。要保护 Minecraft 世界，请看 [Minecraft 快速开始](/docs/guides/minecraft/quick-start)。

<span id="自动发现游戏存档-beta" />
<span id="发现什么" />

## 准备与扫描

下载或更新 Ludusavi 清单，也可以使用已有的有效清单和本地覆盖规则。选择 Steam、GOG 或 Epic 安装位置，核对账号和库目录。Steam 默认使用最近的账号，找不到游戏时可展开其他账号。检查各位置的诊断，特别留意注册表资源的支持状态。

<span id="审阅与创建" />
<span id="来源范围" />
<span id="验收" />
<span id="193-的分阶段确认" />

## 审阅并创建项目

1. 选择游戏和备份集合。多个账号有同名存档时，逐一核对完整路径。
2. 查看备份预设、相对包含规则和有效文件预览。项目过滤和插件规则会进一步缩小范围。
3. 选择来源之外的备份位置。核对摘要后创建项目，完成一次备份并[验证还原](/docs/getting-started/first-restore)。

<span id="再发现" />

## 再次发现

重新扫描时，核对新增存档、移动过的目录和范围缩小的项目。对照上次手动修改再保存。某个库未连接时，先接回磁盘重新扫描，避免误删来源。


## Minecraft 与自定义位置

便携启动器或自定义目录支持手动选择实际实例或存档目录。要为匹配结果复用策略，参阅[模板与备份预设](/docs/guides/templates)。

## 开发版预览

带「备份方案」入口的构建使用[独立流程](/docs/preview/discovery)。方案文件（`.frrecipe.json`）和方案分享码与 1.11.5 的模板分开使用。

- <span id="选择发现来源" />[选择发现来源](/docs/preview/discovery#选择发现来源)
- <span id="试做一条自定义规则" />[试做一条自定义规则](/docs/preview/discovery#试做一条自定义规则)
- <span id="核对结果并创建项目" />[核对结果并创建项目](/docs/preview/discovery#核对结果并创建项目)
- <span id="新数据出现时怎么处理" />[新数据出现时怎么处理](/docs/preview/discovery#新数据出现时怎么处理)
