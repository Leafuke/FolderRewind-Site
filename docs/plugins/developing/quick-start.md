---
sidebar_position: 1
title: "插件开发快速上手"
description: "使用公开 SDK 3.17.0 创建独立插件类库，了解生命周期和静态清单，构建 .frplugin，并在应用中安装、启用和检查结果。"
reviewed_baseline: "1.11.5-api3.28"
---

# 插件开发快速上手

从一个只实现生命周期的最小插件开始，先走通构建、打包和安装，再添加需要的能力。

<span id="插件架构概览" />
<span id="第一步创建项目" />
<span id="创建独立类库" />

<span id="准备环境" />
<span id="准备环境与项目" />

## 路线一：原样运行示例

安装 .NET 10 SDK、Node.js 24、Python 3.10+ 和 PowerShell 7，获取[完整网站仓库](https://github.com/Leafuke/FolderRewind-Site)。以下两条路线都从网站仓库根目录运行。示例使用 SDK 3.17.0 演示兼容性，可在支持 API 3.28 的 FolderRewind 1.11.5 中验证。

```powershell
node scripts/pack-plugin.mjs MinimalPlugin
Get-FileHash .\artifacts\examples\MinimalPlugin-1.0.0.frplugin -Algorithm SHA256
```

打开「设置 → 插件中心 → 从本地安装…」，选择上面的 `MinimalPlugin-1.0.0.frplugin`，启用并检查状态。该示例没有工具入口。若只想运行示例，到这里即可。

<span id="生命周期" />
<span id="第三步实现最小插件" />

## 实现生命周期

下面的代码直接来自可构建示例：

import CodeBlock from '@theme/CodeBlock';
import MinimalSource from '!!raw-loader!@site/examples/plugins/MinimalPlugin/Plugin.cs';

<CodeBlock language="csharp" title="MinimalPlugin/Plugin.cs">{MinimalSource}</CodeBlock>

示例只检查激活与停用，不注册业务能力。项目引用公开 Abstractions 包，`Private="false"` 让 Host 提供共享程序集。`CopyToOutputDirectory` 会把清单和设置模式复制到构建目录。

import MinimalProject from '!!raw-loader!@site/examples/plugins/MinimalPlugin/MinimalPlugin.csproj';

<CodeBlock language="xml" title="MinimalPlugin.csproj">{MinimalProject}</CodeBlock>

<span id="第二步编写-manifestjson" />
<span id="静态清单与设置" />

## 清单与设置

import MinimalManifest from '!!raw-loader!@site/examples/plugins/MinimalPlugin/manifest.json?raw';
import MinimalSettings from '!!raw-loader!@site/examples/plugins/MinimalPlugin/settings.schema.json?raw';

<CodeBlock language="json" title="manifest.json">{MinimalManifest}</CodeBlock>
<CodeBlock language="json" title="settings.schema.json">{MinimalSettings}</CodeBlock>

清单使用 `manifestVersion=3`、API major／minor 和稳定插件 ID。入口类型写完全限定名，设置模式即使没有项目也提供合法空数组。

<span id="下一步" />
<span id="常见错误排查" />
<span id="第五步安装与测试" />
<span id="第四步打包为-zip" />
<span id="验证加载成功" />
<span id="构建打包与安装" />
<span id="验证与排错" />

<span id="构建与安装" />

## 路线二：从副本构建自己的插件 {/* #custom-project */}

以下命令复制四个源文件，分别修改项目名、命名空间、入口 DLL、完整类型、显示名、稳定 ID 和版本。正式发布前换成自己控制的唯一 ID。已有工程可直接参考[打包自检](/docs/plugins/developing/packaging)。

```powershell
$src = 'examples/plugins/MinimalPlugin'
$dst = 'artifacts/MyFirstPlugin'
if (Test-Path $dst) { throw "Choose a new folder before continuing" }
New-Item -ItemType Directory -Path $dst | Out-Null
Copy-Item "$src/MinimalPlugin.csproj" "$dst/MyFirstPlugin.csproj"
Copy-Item "$src/settings.schema.json" $dst
(Get-Content "$src/Plugin.cs" -Raw).Replace('namespace MinimalPlugin;', 'namespace MyFirstPlugin;') |
    Set-Content "$dst/Plugin.cs" -Encoding utf8NoBOM
$manifest = Get-Content "$src/manifest.json" -Raw | ConvertFrom-Json
$manifest.pluginId = 'com.example.myfirstplugin'
$manifest.name = 'My first plugin (local)'
$manifest.description = 'My local activation test'
$manifest.author = 'Local developer'
$manifest.version = '1.0.1'
$manifest.entryAssembly = 'MyFirstPlugin.dll'
$manifest.entryType = 'MyFirstPlugin.Plugin'
$manifest | ConvertTo-Json -Depth 10 | Set-Content "$dst/manifest.json" -Encoding utf8NoBOM
node scripts/pack-plugin.mjs "$dst/MyFirstPlugin.csproj"
if ($LASTEXITCODE) { throw 'Packaging failed' }
Get-FileHash .\artifacts\examples\MyFirstPlugin-1.0.1.frplugin -Algorithm SHA256
```

在插件中心安装 `MyFirstPlugin-1.0.1.frplugin`。在「已安装」核对显示名 **My first plugin (local)**，打开技术信息确认版本 `1.0.1` 和 ID `com.example.myfirstplugin`。若看到 MinimalPlugin，检查安装文件与传给脚本的项目路径。

查看实际运行状态和激活诊断。遇到加载问题时，依次核对 API、入口类型、设置与能力注册；界面要求重启时完成重启。

继续阅读[GameRewind 实战](/docs/plugins/developing/tutorial)、[API 参考](/docs/plugins/developing/plugin-api)和[打包说明](/docs/plugins/developing/packaging)。
