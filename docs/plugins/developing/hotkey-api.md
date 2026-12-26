---
sidebar_position: 4
title: "命令与快捷键 API"
description: "声明插件命令和默认快捷键，使用类型化参数请求宿主操作，管理全局与应用内绑定、用户覆盖、按键冲突和调用取消。"
reviewed_baseline: "1.11.5-api3.28"
---

# 命令与快捷键 API

声明插件命令与默认快捷键，通过类型化参数执行操作，并处理取消、冲突和持久化覆盖。

在 `IPluginCommandCapability` 中提供命令 ID、名称与参数模式。设置 `DefaultHotkey` 才会注册快捷键。Host 负责保存绑定和调度，触发时传入空参数字典。

<span id="pluginhotkeydefinition-字段" />
<span id="完整示例" />
<span id="接口定义" />

## 描述与执行

在 [GameRewind](/docs/plugins/developing/tutorial) 中，`backup` 需要 `configId`。应用内快捷键 `Ctrl+Shift+F8` 绑定独立命令 `backup-single`，通过 `configQuery` 查询本插件类型的项目。清单还申请 `backupRequest` 和 `logging`。

import CodeBlock from '@theme/CodeBlock';
import GameCommands from '!!raw-loader!@site/examples/plugins/GameRewind/Plugin.Commands.cs';

<CodeBlock language="csharp" title="GameRewind/Plugin.Commands.cs">{GameCommands}</CodeBlock>

在测试环境依次尝试零个、两个和一个 GameRewind 项目。前两种情况返回 `Blocked` 和 `example.no_project` 或 `example.multiple_projects`，不发起备份。仅有一个项目时会实际备份该项目，确认历史中有预期的来源。取消或停用时关联令牌会通知查询和备份服务。

<span id="全局热键-vs-应用内快捷键" />
<span id="设计建议" />

## 全局与应用内

IsGlobalHotkey=true 表示系统全局注册；false 表示应用内调度。用户可修改绑定，默认手势只是建议。与系统或其他程序冲突时查看注册诊断并更换组合，不承诺后加载插件会覆盖原绑定。

<span id="minerewind-示例" />
<span id="相关链接" />

## MineRewind 与验收

MineRewind 默认 Alt+Ctrl+S 备份、Alt+Ctrl+Z 快速还原当前活跃世界。活动目标通过 session.lock 识别；快速还原由 Host 按活动分支解析，不能用时间最新归档自行替代。

验证绑定、无活跃世界、多个目标、取消、停用后不再路由和重复调用。不要在回调里同步阻塞 UI，后台工作须尊重操作取消与插件生命周期。
