---
sidebar_position: 2
title: "实战教程：GameRewind 插件"
description: "通过可独立构建的 GameRewind 示例实现发现草稿、文件过滤和命令，理解配置身份、宿主服务以及一致性和还原的扩展方式。"
reviewed_baseline: "1.11.5-api3.28"
---

# 实战教程：GameRewind 插件

<span id="实战教程gamerewind-v3-插件" />

GameRewind 使用公开 API 3.17，识别用户指定且包含 `save.dat` 的目录，提出配置草稿、排除缓存，并通过 Host 发起备份。它也提供一个用于联动测试的 `EXAMPLE_ECHO` 命令。

<span id="0-项目初始化" />
<span id="4-插件设置" />
<span id="创建主类骨架" />
<span id="创建项目" />
<span id="编写-manifestjson" />

## 完整源码

import CodeBlock from '@theme/CodeBlock';
import GameSource from '!!raw-loader!@site/examples/plugins/GameRewind/Plugin.cs';
import GameManifest from '!!raw-loader!@site/examples/plugins/GameRewind/manifest.json?raw';

<CodeBlock language="csharp" title="GameRewind/Plugin.cs">{GameSource}</CodeBlock>
<CodeBlock language="json" title="manifest.json">{GameManifest}</CodeBlock>

import GameSettings from '!!raw-loader!@site/examples/plugins/GameRewind/settings.schema.json?raw';
import GameCommands from '!!raw-loader!@site/examples/plugins/GameRewind/Plugin.Commands.cs';

<CodeBlock language="csharp" title="GameRewind/Plugin.Commands.cs">{GameCommands}</CodeBlock>
<CodeBlock language="json" title="settings.schema.json">{GameSettings}</CodeBlock>

<span id="1-定义配置类型与自动发现" />
<span id="批量创建配置" />
<span id="注册配置类型" />
<span id="自动发现存档目录" />
<span id="发现与配置所有权" />
<span id="已知位置与手选范围" />

## 从目录得到配置草稿

发现入口检查 `UserRoots`，返回 `ConfigDraft` 和 `FolderDraft`。Host 在用户确认后分配来源身份并保存项目。附加的 `IDiscoveryDefinitionCatalog` 将候选关联到 `example-game`。示例将别名和外部 ID 留空。

需要加入机器已知位置时，按 `DiscoveryRequest.IncludeKnownLocations` 决定；用户选择目录扫描时保持指定范围。可用稳定的候选身份支持后续对账。

<span id="2-备份钩子快照与过滤" />
<span id="5-快捷键" />
<span id="6-knotlink-参数化命令" />
<span id="过滤不需要的文件" />

## 文件策略与命令

FilePolicy 返回必要排除规则，Host 在来源范围内组合项目过滤。备份命令读取明确的 configId，通过 Backups 服务发起操作；`EXAMPLE_ECHO` 使用自己的命令与参数声明。

配置发生变化时，可通过 `IConfigReconciliationCapability` 返回绑定修订的提案，由 Host 审阅与提交。

<span id="3-还原钩子保留用户数据" />
<span id="备份前创建快照" />
<span id="备份后清理快照" />
<span id="热备份与还原扩展的边界" />

<span id="加入游戏协调" />

## 扩展练习：游戏协调（示例未实现）

为写入中的游戏增加热备份时，实现 `IBackupConsistencyCapability`，在租约期间协调落盘并提供稳定来源。为还原增加外部协调时，实现 `IRestoreCoordinatorCapability`，准备游戏环境后调用一次 Host continuation。

玩家等当前数据的保留通过 `IRestoreStagingPreparationCapability` 返回相对文件提案，Host 验证后写入暂存区。分支切换与合并使用各自的目标语义。地图和领域合并扩展见[API 参考](/docs/plugins/developing/plugin-api)。

<span id="7-打包与发布" />
<span id="下一步" />
<span id="构建和测试" />

## 构建和练习

在[快速上手](/docs/plugins/developing/quick-start)的仓库根目录运行，创建一次性测试目录。

```powershell
node scripts/pack-plugin.mjs GameRewind
$demo = Join-Path $env:TEMP ("GameRewind-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path "$demo/cache" -Force | Out-Null
Set-Content "$demo/save.dat" 'level=1'
Set-Content "$demo/scratch.tmp" 'temporary'
Set-Content "$demo/cache/index.txt" 'cached'
Write-Output $demo
```

1. 在插件中心安装 `artifacts/examples/GameRewind-1.0.0.frplugin` 并启用。手动选择输出的目录本身，示例只检查所选根目录。
2. `DiscoverSaves` 默认开启，此插件应给出一个候选、一份草稿。关闭并保存后重新扫描，应为零。重新打开后再创建项目。参见[设置模式](/docs/plugins/developing/settings-schema)。
3. 发起一次备份，查看备份内容。应包含 `save.dat`，排除 `scratch.tmp` 和 `cache/index.txt`。只用练习目录修改文件并还原，检查内容回到 `level=1`。
4. `backup` 需要 `configId`。另一条[快捷键命令](/docs/plugins/developing/hotkey-api)只在恰有一个示例项目时请求备份。
5. 启用 KnotLink 后，先用 `GET_CAPABILITIES` 确认示例命令，再发送下列只读请求。

```text
cmd=EXAMPLE_ECHO;text=a%3Bb%3Dtest
```

对响应的 `message` 值解码一次，应得到 `a;b=test`。更多扩展见[能力设计](/docs/plugins/developing/capabilities)。
