---
sidebar_position: 7
title: "插件打包与发布"
description: "按静态清单打包 .frplugin，检查根目录结构、程序集、能力、服务与设置模式，发布固定版本和可核对的 SHA-256 制品。"
reviewed_baseline: "1.11.5-api3.28"
---

# 插件打包与发布

按静态清单打包 .frplugin，检查程序集、能力与设置模式，并发布可校验的插件制品。

<span id="dotnet-publish--手动打包" />
<span id="powershell" />
<span id="zip-结构要求" />
<span id="构建脚本" />

## 包结构

```text
MyPlugin-1.0.0.frplugin
├─ manifest.json
├─ settings.schema.json
├─ MyPlugin.dll
└─ private-dependency.dll
```

`.frplugin` 是 ZIP 容器，清单位于根目录。私有依赖随包提供，禁止携带 `FolderRewind.Plugin.Abstractions.dll`，Host 提供共享程序集 `3.0.0.0`。

按[自建项目](/docs/plugins/developing/quick-start#custom-project)准备副本，或将下方项目和产物路径换成自己的。从网站仓库根目录执行。脚本构建指定项目，以项目文件名和清单版本命名包，仅收集 DLL 和 JSON。

```powershell
node scripts/pack-plugin.mjs ./artifacts/MyFirstPlugin/MyFirstPlugin.csproj
if ($LASTEXITCODE) { throw 'Packaging failed' }
$package = './artifacts/examples/MyFirstPlugin-1.0.1.frplugin'
$expected = (Get-Content "$package.sha256" -Raw).Split(' ')[0]
if ((Get-FileHash $package -Algorithm SHA256).Hash -ine $expected) { throw 'Checksum mismatch' }
python -m zipfile -l $package
python -m zipfile -t $package
```

检查列表中包含 `MyFirstPlugin.dll`、清单和设置文件，排除 Host、Runtime 和 SDK 程序集。若缺少清单或设置文件，检查项目的 `CopyToOutputDirectory`。哈希和 ZIP 自检后仍需在目标 Host 安装验证。

<span id="manifestjson-完整字段" />

## Manifest

- `manifestVersion` 为 `3`，`pluginId` 是稳定的反向域名，`version` 使用 SemVer。`pluginApi` 分开填写 `major` 和 `minor`。
- `entryAssembly` 和 `settingsSchema` 是包内规范相对路径，`entryType` 为完整类型名。逐项核对 `configKinds`、[服务与能力](/docs/plugins/developing/plugin-api)、制品及观察者声明。
- `name`、`description` 可提供本地化文案。`author`、`homepage` 和 `repository` 仅供展示，官方来源由目录验证。字段使用 camelCase，移除旧的 `Id`、`EntryAssembly`、`MinHostVersion`。

<span id="发布前检查清单" />

## 静态验证

安装时 Host 检查哈希、Windows 路径、大小写冲突、链接、声明的文件、设置、API、架构与 PE 入口元数据。安装检查不会执行候选程序集。以下为[默认上限](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Runtime/Packaging/PluginPackageValidator.cs)。

| 限制 | 默认值 |
| --- | --- |
| 条目数量 | 10,000 |
| 总展开大小 | 1 GiB |
| 单条展开大小 | 256 MiB |
| 单条展开大小与压缩大小之比 | 100 |
| 清单大小 | 1 MiB |

<span id="版本策略" />
<span id="相关链接" />

## 发布

构建固定版本 `.frplugin` 与同名 SHA-256。使用不可变 Release 附件并保留旧版本供审核／恢复。正式官方更新需要 Catalog 绑定精确 URL、哈希、API、架构和 manifest；不能通过 manifest 自称 Official。

在干净 Host 验证安装默认停用、显式启用、设置、取消、停用、更新／回滚及失败恢复后再发布。SDK 包版本、插件产品 SemVer、宿主版本彼此独立。
