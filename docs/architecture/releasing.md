---
title: 插件、SDK 与主程序发布流程
description: 按候选验证、NuGet 发布、插件冻结与分发、Host 内置载荷及 Setup 发布的顺序，完成可重复的跨仓库发布并核对公开产物。
reviewed_baseline: "1.11.5-api3.28"
---

# 插件、SDK 与主程序发布流程

本文对照以下正式版的工作流。数字用于核对已发布事实。准备下一版时请换成新版本和已推送的提交，勿重复发布已有标签。PowerShell 命令返回非零退出码时立即停止。

| 仓库与工作流 | 核对提交 | 版本与分发 |
| --- | --- | --- |
| [FolderRewind](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/.github/workflows/plugin-v3-hardening.yml) | `7387e6a` | `v1.11.5` · API 3.28 · SDK 3.28.0 |
| [MineRewind](https://github.com/Leafuke/FolderRewind-Plugin-Minecraft/blob/v1.11.5/.github/workflows/release-plugin-v3.yml) | `288a29e` | `v1.11.5` · API 3.25 · 随应用提供 |
| [TextRewind](https://github.com/Leafuke/FolderRewind-Plugin-Text/blob/v0.3.0/.github/workflows/release-plugin.yml) | `618b371` | `v0.3.0` · API 3.28 · 单独安装 |
| [Catalog](https://github.com/Leafuke/FolderRewind-Plugin-Catalog/tree/408d5ba9b08cfc6f29a049ca0432d46d32427d68/.github/workflows) | `408d5ba` | 核对公开附件并更新目录 |

## 发布顺序与版本

1. 冻结 Host API 源码，测试 SDK 候选与独立插件，再发布 NuGet。
2. 等待公共源可恢复，冻结公开 SDK 的来源与哈希。
3. 用公共 SDK 构建、测试、打包插件，发布精确 `.frplugin` 与 SHA-256。
4. Host 内置经验证的 MineRewind 原包，更新预设与主程序版本，验证后运行 Release Setup。TextRewind 保持独立安装。
5. 验证公开下载，再更新独立 Catalog 和网站。保留旧公开版本供回退。

| 身份 | 示例 | 修改位置与规则 |
| --- | --- | --- |
| Host 产品 / Windows 包版本 | `1.11.5` / `1.11.5.0` | `src/FolderRewind/FolderRewind.csproj`、`Package.appxmanifest`，两个 Installer `.wixproj` 的默认 `ProductVersion` |
| 插件产品版本 | `1.11.5` | `MineRewind/MineRewind.csproj` 的 `Version` 与 `manifest.json` 的 `version` 一致 |
| 插件最低 API | MineRewind `3.25`，TextRewind `3.28` | 各自 manifest 的 `pluginApi`。同一主版本下，Host 次版本须满足最低要求 |
| NuGet SDK | `3.28.0` | Abstractions 的 `Version`、`PackageVersion`、`FileVersion`。插件独立固定 `PluginApiPackageVersion`，MineRewind 此版为 `3.25.0` |
| API 程序集身份 | `3.0.0.0` | API 3.x 保持不变，不跟随产品版本升级 |

仅升级产品时可以复用已公开且契约未变的 SDK；不要为配齐产品版本而把 API 包改为 `1.11.5`。

## 1. 准备各仓库并提交源码

分别检查 Host、MineRewind、Site，需要更新 Catalog 时也单独检查。嵌套项目保持独立仓库与构建，插件通过 Abstractions 包和精确产物集成。

```powershell
$HostRoot = 'D:\Programs\FolderRewind'
$PluginRoot = Join-Path $HostRoot 'FolderRewind-Plugin-Minecraft'
$SiteRoot = Join-Path $HostRoot 'FolderRewind-Site'
$TextRoot = Join-Path $HostRoot 'FolderRewind-Plugin-Text'
$ProductVersion = '1.11.5'
$WindowsVersion = '1.11.5.0'
$ApiVersion = '3.28.0'
$MineVersion = '1.11.5'
$MineSdkVersion = '3.25.0'
git -C $HostRoot status --short
git -C $PluginRoot status --short
git -C $SiteRoot status --short
git -C $TextRoot status --short
```

按各仓库约定提交，采用 Conventional Commits，例如 `chore(release): 准备 1.11.5 发布`。发布所需分支和提交必须已推送；记录精确 SHA。API 源码先提交再打包，NuGet repository commit 应指向候选来源。候选、日志、截图和验收结果放在忽略的 `artifacts/`。

## 2. 验证并发布 NuGet

API 变化时同步维护公开契约基准，运行契约、Runtime、Host 和隔离恢复测试。核心测试入口会准备工具并顺序运行四个测试工程。

```powershell
Set-Location $HostRoot
dotnet restore FolderRewind.slnx -p:Platform=x64
./scripts/test/Invoke-SetupCoreTests.ps1
$ApiOutput = "artifacts/release-$ProductVersion/nuget"
dotnet pack src/FolderRewind.Plugin.Abstractions/FolderRewind.Plugin.Abstractions.csproj -c Release --no-restore -o $ApiOutput
$ApiCandidate = Join-Path $HostRoot "$ApiOutput/FolderRewind.Plugin.Abstractions.$ApiVersion.nupkg"
```

确认候选仅包含 BCL-only API DLL、XML 文档、README 和 NuGet 元数据，没有包依赖或 Host/Core/Runtime/WinUI 实现。发布前用独立候选 feed、空 NuGet 缓存验证 MineRewind，不能仅依赖机器上旧的同名缓存。

双插件候选验证以[固定工作流](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/.github/workflows/plugin-v3-hardening.yml#L115-L184)为准。`New-DevelopmentPluginContract.ps1` 生成临时来源和 NuGet 配置。两个仓库各自执行 `tools/Build-Plugin.ps1`。MineRewind 仅在可丢弃的候选副本中临时调整 SDK 和清单。验证结束后保留测试记录，正式发布仍走各插件固定的公开 SDK。

### 默认分支自动发布

`plugin-v3-hardening.yml` 负责发布 NuGet 包。先把目标 API 源码集成到默认分支，再勾选 `publish_api`。工作流默认使用固定的 MineRewind 和 TextRewind 提交测试同一 SDK 候选，并要求 Host 测试和 x86/x64/ARM64 Release 构建通过。如果要覆盖 MineRewind 的默认版本，请在 `plugin_ref` 中填写已推送的完整提交 SHA。

```powershell
$DefaultBranch = gh repo view Leafuke/FolderRewind --json defaultBranchRef --jq .defaultBranchRef.name
$PluginCommit = git -C $PluginRoot rev-parse HEAD
gh workflow run plugin-v3-hardening.yml -R Leafuke/FolderRewind --ref $DefaultBranch -f publish_api=true -f "plugin_ref=$PluginCommit"
gh run list -R Leafuke/FolderRewind --workflow plugin-v3-hardening.yml --event workflow_dispatch --limit 5
# 核对本次运行的分支与 SHA，再把实际 ID 赋给 $ApiRunId。
$ApiRunId = Read-Host 'Verified API run ID'
gh run watch $ApiRunId -R Leafuke/FolderRewind --exit-status
```

正式发布仅在默认分支且 `publish_api=true` 时发生。只验证双插件时保留非空的 `plugin_ref`，将 `publish_api` 改为 `false`。两者都省略会跳过双插件候选任务。核对分支、SHA、工作流结果和 NuGet 索引，下载该次运行的 `plugin-api-candidate`，把 `$ApiCandidate` 指向这个包。

### 已授权的人工发布

开发分支尚未集成默认分支等情况下，可在完成同等候选验证后，通过 [NuGet 上传页面](https://www.nuget.org/packages/manage/upload)提交**同一份**候选：登录 → Browse → 核对 ID、版本、依赖、README → Submit。也可以安全注入 `NUGET_API_KEY` 后使用 .NET 10.0.300+ 环境变量方式：

```powershell
if (-not $env:NUGET_API_KEY) { throw '请先安全设置 NUGET_API_KEY，不要写进仓库或日志。' }
dotnet nuget push $ApiCandidate --source https://api.nuget.org/v3/index.json
```

密钥由维护者或 CI Secret 提供，GitHub Secret 不能下载到本地。不要用 `--skip-duplicate` 掩盖版本冲突；已有版本先核对来源和 DLL，不覆盖，需要修正已发布契约时发布新版本。上传和索引规则见 [NuGet 官方说明](https://learn.microsoft.com/en-us/nuget/nuget-org/publish-a-package)。

## 3. 冻结公开 SDK

等 NuGet 索引列出目标版本。**只有当 MineRewind 确实要升级到这个 SDK 时**，才在生成候选的 Host 提交上运行下方导出脚本。复核 MineRewind 1.11.5 时跳过导出，它保留 SDK 3.25.0。TextRewind 按自身工作流验证 3.28.0。

```powershell
Set-Location $HostRoot
(Invoke-RestMethod 'https://api.nuget.org/v3-flatcontainer/folderrewind.plugin.abstractions/index.json').versions
./scripts/release/Export-PublishedPluginContract.ps1 -CandidatePackage $ApiCandidate -PluginRoot $PluginRoot
```

脚本检查 API 源码已提交、候选版本与 repository commit 一致，下载公开包，比对候选 DLL 和 `3.0.0.0` 程序集身份，然后更新 `contracts/source-manifest.json` 和插件 SDK 版本。下载的公开包保存在 Host 的 `artifacts/published-contracts/`。NuGet 签名可能改变整包哈希，因此记录公开包哈希，要求 DLL 哈希一致。

提交更新后的插件 SDK 版本和 `contracts/source-manifest.json`。正式构建按 `NuGet.Config` 从 NuGet.org 还原固定版本，打包时核对还原的 SDK 包、包内 DLL 和编译实际引用的 DLL。

确保 NuGet repository commit 可在远端访问。可为候选来源建立独立 SDK 标签，不使用主程序的产品 tag；确认标签不存在后执行：

```powershell
$ApiSourceCommit = git -C $HostRoot rev-parse HEAD
git -C $HostRoot tag "plugin-api/v$ApiVersion" $ApiSourceCommit
git -C $HostRoot push origin "refs/tags/plugin-api/v$ApiVersion"
```

## 4. 构建、测试和打包插件

更新插件项目和 manifest 产品版本；API 要求与实际能力一致。使用尚不存在的公共恢复缓存：

```powershell
Set-Location $PluginRoot
$PublicCache = "artifacts/public-sdk-$MineSdkVersion-$([guid]::NewGuid().ToString('N'))"
./tools/Build-Plugin.ps1 -PackageCache $PublicCache
$PluginPackage = Join-Path $PluginRoot "artifacts/packages/MineRewind-$MineVersion.frplugin"
Get-Content "$PluginPackage.sha256"
```

脚本运行两套插件测试，将日志和 TRX 写入 `artifacts/test-results/`，并生成 `.frplugin` 和 `.sha256`。打包器检查版本、API、可移植入口和固定载荷。`contract-source.json` 随包记录 SDK 来源。安装、启用、取消、停用、升级/回退、失败恢复及真实游戏检查见[插件打包与发布](/docs/plugins/developing/packaging)。

## 5. 发布插件并冻结 Host 内置副本

准备好插件版本、SDK 来源和发布说明后，推送到各自的默认分支。MineRewind 使用 `.github/release-notes/v<版本>.md`，TextRewind 使用 `.github/release-notes/<版本>.md`。

手动运行插件工作流时，默认只构建、测试并上传 Actions 产物。勾选 `publish` 才会用同一次运行中通过测试的插件包和校验文件创建 GitHub Release。TextRewind 需要先等对应版本的 SDK 在 NuGet.org 上可用。两个工作流都会拒绝已有的版本标签。

```powershell
gh workflow run release-plugin-v3.yml -R Leafuke/FolderRewind-Plugin-Minecraft --ref master -f publish=true
gh workflow run release-plugin.yml -R Leafuke/FolderRewind-Plugin-Text --ref main -f publish=true
```

仅把 MineRewind 公开包及其校验文件原样复制到 Host `src/FolderRewind/Assets/Plugins/`。核对 `Assets/PluginPresets/minecraft-enhanced-experience.v1.json` 的 `packagePath`，确保只有这一版 MineRewind 及校验文件。公开包与内置包分别计算 SHA-256。1.11.5 的两份值均以 `349e563dde71` 开头，验证必须比较完整值。TextRewind 只核对独立包及目录。避免重打同版本或覆盖附件。

## 6. 验证并发布 FolderRewind

统一版本表中的主程序和安装器版本，准备 Host `.github/release-notes/v<版本>.md` 中英文说明。

```powershell
Set-Location $HostRoot
./scripts/release/Get-SetupReleaseMetadata.ps1
dotnet restore FolderRewind.slnx -p:Platform=x64
$sevenZip = ./scripts/build/Stage-SevenZip.ps1 -Platform x64 | Select-Object -Last 1
dotnet build FolderRewind.slnx -c Debug -p:Platform=x64 -p:GenerateAppxPackageOnBuild=false "-p:SevenZipExecutable=$sevenZip" --no-restore
./scripts/test/Invoke-SetupCoreTests.ps1
```

UI 自动验收默认使用 winapp。安装、旧版本升级、卸载和真实游戏场景分别记录结果；`Test-Legacy182ReleasePayload.ps1` 用于检查构建或解包目录中的插件、manifest 和哈希，安装流程另行执行。

提交并推送最终 Host 分支。下方命令**只验证**，并强制运行核心测试。核对列表中的来源 SHA 后给 `$SetupRunId` 赋值。

```powershell
$HostBranch = git -C $HostRoot branch --show-current
$HostCommit = git -C $HostRoot rev-parse HEAD
gh workflow run release-setup.yml -R Leafuke/FolderRewind --ref $HostBranch -f verify_only=true -f force_core_tests=true
gh run list -R Leafuke/FolderRewind --workflow release-setup.yml --event workflow_dispatch --limit 5
$SetupRunId = Read-Host 'Verified workflow run ID'
gh run watch $SetupRunId -R Leafuke/FolderRewind --exit-status

```

**正式发布时**，确认版本和 SHA 后，重新运行[Release Setup](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/.github/workflows/release-setup.yml)，将 `verify_only` 设为 `false`。默认值为 `false`，通过后会直接发布并设为 Latest。工作流可能复用经核对的核心测试记录，或执行当前测试。检查 x64 和 ARM64 的 Setup EXE 及各自 SHA-256 共四个附件。内部 MSI、测试程序集和故障注入产物不得公开。

```powershell
gh release view "v$ProductVersion" -R Leafuke/FolderRewind --json url,isDraft,isPrerelease,assets
```

报告保存在 `setup-release-report` artifact；`installerExperience: not-run` 不能解释成人工安装体验已通过。只需本地候选时，使用 `scripts/build/Build-SetupCandidate.ps1 -Platform x64 -Version $WindowsVersion`，ARM64 另行构建；远程验证务必使用 `verify_only=true`。

## 7. Catalog、网站和发布后检查

确认插件公开下载、版本、哈希、API、架构与 manifest 相符后，按独立 Catalog 仓库规范更新 source 项并通过 CI。内置升级与 Catalog 更新是两个动作，见[官方目录与插件更新](/docs/plugins/developing/auto-update)。

### Catalog 日常维护

两个插件的稳定版均已发布后，在 Catalog 的 `main` 分支手动运行 **Validate and publish catalog**，勾选 `refresh_official` 可校验附件并同步两个插件的版本、API 和 SHA-256，再部署目录。

Catalog 是安装与更新的目录事实源。替换 Host 内置包不会自动更新 Catalog；先发布并重新下载插件 Release 附件，确认字节后再更新目录。

1. 在独立 `FolderRewind-Plugin-Catalog` 仓库修改 `source/<pluginId>.json`，同步产品版本、频道、固定 Release URL、SHA-256、`pluginApi`、`architectures` 与 `requestedHostServices`。
2. 同步 Artifact 摘要。目录中的 `artifactFormats`、`artifactTransformers`、`restoreStrategies` 是 ID 字符串数组，分别取 manifest 对象的 `formatId`、`transformerId`、`strategyId`，不要直接复制对象数组。API 或声明有变化时，必须完整核对这些字段。
3. 在 Catalog 根目录生成并验证目录，工具会下载实际插件并核对哈希与 manifest：

   ```powershell
   dotnet run --project tools/Catalog.Build -- --source source --output public/catalog.v1.json
   ```

   `public/catalog.v1.json` 由工具生成，不手工维护。提交 PR，检查 CI 后合入 `main`；现有工作流会重新生成并部署 GitHub Pages。最后检查[公开目录](https://leafuke.github.io/FolderRewind-Plugin-Catalog/catalog.v1.json)，并在 Host 中验证发现更新、下载和安装。
4. 只有声明未变的小版本更新，才适合使用 [`update-plugin.yml`](https://github.com/Leafuke/FolderRewind-Plugin-Catalog/blob/main/.github/workflows/update-plugin.yml)。它接收 `pluginId`、`version`、`artifactUrl`、`sha256` 并创建 PR，只更新版本、stable 频道及制品信息，不更新 API、架构、Host 服务和 Artifact 摘要。例如从 API 3.6 升到 3.28，需先完整更新声明，不能只运行该工作流。
5. 同时核对 `presets` 中的安装频道与条目一致；正式上架 stable 时，不应继续要求 candidate。当前格式每个 PluginId 只能有一个条目，旧版保留在 Releases。撤下条目或降低目录版本不会自动降级已安装插件；修复已公开版本时应发布更高版本，不覆盖同版本附件。

### 网站与公开资产

网站同步中英文说明、下载入口和真实已发布基准。在 Site 运行：

```powershell
Set-Location $SiteRoot
npm run check:all
```

网站的 `check:release` 与 `prepare:release` 读取已核对的发布基准。更新基准时分别填写正式 Host 和插件标签、公开 SDK、精确制品哈希及 Catalog 绑定；博客日期取正式发布时间的 Asia/Shanghai 日期。网站检查、截图与真实游戏场景分别保存实际结果。

最后确认：NuGet 空缓存恢复成功；MineRewind 公开包与内置副本哈希一致；Host tag 指向冻结 SHA；主程序公开附件恰好四个且校验匹配；Catalog 和网站指向同一版本。失败时保留同一候选和运行证据，修复后重新验证，不混用其他提交或运行的文件。

## 历史例外：1.10.0

[Host v1.10.0](https://github.com/Leafuke/FolderRewind/blob/v1.10.0/.github/workflows/plugin-v3-hardening.yml) 仅验证 MineRewind，发布 API 时需要 `plugin_ref`。当时的插件标签为 `1.10.0`，没有上文的 `publish` 输入或 `tools/Build-Plugin.ps1`。站点 `audit/baseline.json` 的 `previous110` 分别记录公开包 `57795c25…` 和内置包 `acf63fba…`。复核旧包时按来源比对各自完整哈希，历史差异本身不能证明包受损。
