---
sidebar_position: 5
title: "KnotLink 集成与目标解析 API"
description: "声明 KnotLink 命令、参数、信号与稳定目标解析，复用宿主备份还原服务，并通过运行时清单和关联信号验证远程操作。"
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink 集成与目标解析 API

声明 KnotLink 命令、参数、信号与目标解析，将远程请求交给同一套宿主核心操作。

在 FolderRewind 1.11.5 中，插件用 API 3.28 的 `IKnotLinkIntegrationCapability` 提供 `Commands`、`Signals` 和 `ExecuteAsync`。KnotLink Server v3、参数化协议 v2、运行时清单 `manifestVersion=3.1.0`、`specVersion=1.0` 和 Minecraft 联动 v3 各有独立版本。

<span id="knotlinkcommandrequest" />
<span id="参数化命令处理器" />
<span id="声明运行时能力" />
<span id="最小处理器示例" />

## 自定义命令

KnotLinkCommandDescriptor 描述 Command、FunctionName、Arguments、Returns 和 RequiredArguments。KnotLinkArgumentDescriptor 提供输入、默认值与可选值；KnotLinkSignalDescriptor 描述信号字段。元数据须与实际处理一致，Host 统一生成运行时能力清单。

GameRewind 的 EXAMPLE_ECHO 返回 `PluginCommandResult` 的 `message` 值，Host 负责 v2 响应编码。不要自己重复拆解 RawPayload 或接受旧空格指令。

<span id="minerewind-的-v2-扩展方式" />

## 语义选择器

IKnotLinkTargetResolver 是 integration 的附加接口，返回稳定 ConfigId／FolderId 或诊断。它不单独注册 capability。选择器确定目标后，Host 执行同一个核心命令及参数校验；不能再维护第二套备份／还原实现。

MineRewind 为八种命令声明 `current_save=true` 选择器，见[命令表](/docs/plugins/knotlink-commands)。可用 `LIST_VERSIONS` 做只读验证。1.11.5 在解析目标前就会[拦截](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/Services/KnotLink/KnotLinkService.Commands.cs#L57-L65)与 Minecraft 相关的 v2 `BACKUP`、`BACKUP_ALL`、`RESTORE`、`AUTO_BACKUP` 和 `MARK_IMPORTANT`，请使用[Minecraft 联动 v3](/docs/guides/minecraft/knotlink-mod)。

<span id="处理结果" />
<span id="相关链接" />
<span id="设计检查" />

## 服务与安全

发送事件时声明 KnotLink，备份和还原分别声明对应 Host 服务。保留显式玩家保留 false 的含义；服务缺少所请求的还原选项时返回 Blocked 和诊断。

先用 `GET_CAPABILITIES` 发现命令。普通项目还原优先使用 `LIST_VERSIONS` 返回的 `version_id`，与 `file` 互斥。两者都省略才请求快速还原。长任务收到 `status=ok` 后，按同一 `request_id` 追踪 `command_completed` 或 `command_failed`。
