---
title: Releasing plugins, the SDK and FolderRewind
description: A repeatable cross-repository release sequence covering candidate verification, NuGet publication, frozen plugins, bundled Host payloads and public Setup assets.
reviewed_baseline: "1.11.5-api3.28"
---

# Releasing plugins, the SDK and FolderRewind

The workflow references below identify released versions. Use new version numbers and pushed commits for a future release. Never republish existing tags. Stop at the first nonzero command exit code.

| Repository and workflow | Reviewed revision | Version and distribution |
| --- | --- | --- |
| [FolderRewind](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/.github/workflows/plugin-v3-hardening.yml) | `7387e6a` | `v1.11.5` · API 3.28 · SDK 3.28.0 |
| [MineRewind](https://github.com/Leafuke/FolderRewind-Plugin-Minecraft/blob/v1.11.5/.github/workflows/release-plugin-v3.yml) | `288a29e` | `v1.11.5` · API 3.25 · bundled |
| [TextRewind](https://github.com/Leafuke/FolderRewind-Plugin-Text/blob/v0.3.0/.github/workflows/release-plugin.yml) | `618b371` | `v0.3.0` · API 3.28 · separate installation |
| [Catalog](https://github.com/Leafuke/FolderRewind-Plugin-Catalog/tree/408d5ba9b08cfc6f29a049ca0432d46d32427d68/.github/workflows) | `408d5ba` | verify published assets before catalog updates |

## Release order and versions

1. Freeze Host API sources, test the SDK candidate with the independent plugin, then publish NuGet.
2. Wait for public restore, then freeze public SDK provenance and hashes.
3. Build, test and package the plugin with the public SDK; publish the exact `.frplugin` and SHA-256.
4. Bundle the verified MineRewind package unchanged, update the preset and Host versions, verify and run Release Setup. Keep TextRewind separate.
5. Verify public downloads before updating the independent Catalog and website. Retain previous public releases for rollback.

| Identity | Example | Location and rule |
| --- | --- | --- |
| Host product / Windows package | `1.11.5` / `1.11.5.0` | `src/FolderRewind/FolderRewind.csproj`, `Package.appxmanifest`, default `ProductVersion` in both Installer `.wixproj` files |
| Plugin product | `1.11.5` | `Version` in `MineRewind/MineRewind.csproj` matches `version` in `manifest.json` |
| Minimum plugin API | MineRewind `3.25`, TextRewind `3.28` | Each manifest’s `pluginApi`. The Host must match the major and meet the minimum minor |
| NuGet SDK | `3.28.0` | Abstractions `Version`, `PackageVersion` and `FileVersion`. Plugins independently pin `PluginApiPackageVersion`. This MineRewind release uses `3.25.0` |
| API assembly identity | `3.0.0.0` | Unchanged throughout API 3.x, independent of product versions |

A product-only update can reuse an unchanged, published SDK. Do not rename the API package to `1.11.5` to match product versions.

## 1. Prepare repositories and commit sources

Check Host, MineRewind and Site independently, and Catalog when needed. Nested projects retain independent repositories and builds, integrating through Abstractions packages and exact plugin artifacts.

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

Commit under each repository's conventions using Conventional Commits, for example `chore(release): 准备 1.11.5 发布`. Push required branches and commits, recording exact SHAs. Commit API sources before packing so the NuGet repository commit identifies the candidate's source. Keep candidates, logs, screenshots and acceptance results in ignored `artifacts/` directories.

## 2. Verify and publish NuGet

For API changes, update the public contract baseline and run contract, Runtime, Host and isolated recovery tests. The core test entry point prepares tools and runs all four projects sequentially.

```powershell
Set-Location $HostRoot
dotnet restore FolderRewind.slnx -p:Platform=x64
./scripts/test/Invoke-SetupCoreTests.ps1
$ApiOutput = "artifacts/release-$ProductVersion/nuget"
dotnet pack src/FolderRewind.Plugin.Abstractions/FolderRewind.Plugin.Abstractions.csproj -c Release --no-restore -o $ApiOutput
$ApiCandidate = Join-Path $HostRoot "$ApiOutput/FolderRewind.Plugin.Abstractions.$ApiVersion.nupkg"
```

The candidate must contain only the BCL-only API DLL, XML documentation, README and NuGet metadata, with no package dependencies or Host/Core/Runtime/WinUI implementation. Verify MineRewind using a separate candidate feed and empty NuGet cache before publication; old same-version machine caches are insufficient.

Follow the [pinned candidate workflow](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/.github/workflows/plugin-v3-hardening.yml#L115-L184). `New-DevelopmentPluginContract.ps1` generates temporary provenance and NuGet configuration. Each plugin runs its own `tools/Build-Plugin.ps1`. Retarget the MineRewind SDK and manifest only in a disposable candidate checkout. Keep test evidence and use each plugin’s pinned public SDK for release.

### Automated default-branch publication

`plugin-v3-hardening.yml` publishes the NuGet package. Integrate the API sources into the default branch and select `publish_api`. The workflow tests pinned MineRewind and TextRewind commits against the same SDK candidate and requires Host tests and x86/x64/ARM64 Release builds. To override the MineRewind revision, set `plugin_ref` to a full commit SHA that has already been pushed.

```powershell
$DefaultBranch = gh repo view Leafuke/FolderRewind --json defaultBranchRef --jq .defaultBranchRef.name
$PluginCommit = git -C $PluginRoot rev-parse HEAD
gh workflow run plugin-v3-hardening.yml -R Leafuke/FolderRewind --ref $DefaultBranch -f publish_api=true -f "plugin_ref=$PluginCommit"
gh run list -R Leafuke/FolderRewind --workflow plugin-v3-hardening.yml --event workflow_dispatch --limit 5
# Check this run's branch and SHA, then assign its actual ID to $ApiRunId.
$ApiRunId = Read-Host 'Verified API run ID'
gh run watch $ApiRunId -R Leafuke/FolderRewind --exit-status
```

Publication requires the default branch and `publish_api=true`. For validation only, keep a nonempty `plugin_ref` and set `publish_api=false`. Omitting both skips the two-plugin candidate job. Check branch, SHA, workflow result and NuGet index. Download that run’s `plugin-api-candidate` and point `$ApiCandidate` at the tested package.

### Authorized manual publication

When development sources have not reached the default branch, for example, equivalent candidate validation can precede submitting the **same** candidate through the [NuGet upload page](https://www.nuget.org/packages/manage/upload): sign in → Browse → verify ID, version, dependencies and README → Submit. Alternatively, securely supply `NUGET_API_KEY` and use environment-variable support in .NET 10.0.300+:

```powershell
if (-not $env:NUGET_API_KEY) { throw 'Supply NUGET_API_KEY securely first; never write it to the repository or logs.' }
dotnet nuget push $ApiCandidate --source https://api.nuget.org/v3/index.json
```

A maintainer or CI Secret supplies the key; GitHub Secrets cannot be downloaded locally. Do not hide version conflicts with `--skip-duplicate`. Verify existing versions' provenance and DLLs instead of replacing them; corrections to a published contract need a new version. See the [official NuGet documentation](https://learn.microsoft.com/en-us/nuget/nuget-org/publish-a-package) for upload and indexing rules.

## 3. Freeze the public SDK

Wait for the target version to appear in the NuGet index. **Run the export below only when intentionally upgrading MineRewind to this SDK**, from the Host commit that produced the candidate. Skip export for MineRewind 1.11.5, which retains SDK 3.25.0. TextRewind verifies 3.28.0 in its own workflow.

```powershell
Set-Location $HostRoot
(Invoke-RestMethod 'https://api.nuget.org/v3-flatcontainer/folderrewind.plugin.abstractions/index.json').versions
./scripts/release/Export-PublishedPluginContract.ps1 -CandidatePackage $ApiCandidate -PluginRoot $PluginRoot
```

The script checks committed API sources, candidate version and repository commit, downloads the public package, compares the candidate DLL and assembly identity `3.0.0.0`, then updates `contracts/source-manifest.json` and the plugin SDK version. The download stays under the Host's `artifacts/published-contracts/`. Registry signing can change the complete package hash, so the script records the public package hash and requires identical DLL hashes.

Commit the updated plugin SDK version and `contracts/source-manifest.json`. Release builds restore the pinned version from NuGet.org through `NuGet.Config`. Packaging verifies the restored SDK archive, the DLL inside it and the DLL selected for compilation.

Ensure the NuGet repository commit is publicly accessible. An independent SDK tag can identify the candidate source without using the Host product tag. After establishing that the tag does not exist, run:

```powershell
$ApiSourceCommit = git -C $HostRoot rev-parse HEAD
git -C $HostRoot tag "plugin-api/v$ApiVersion" $ApiSourceCommit
git -C $HostRoot push origin "refs/tags/plugin-api/v$ApiVersion"
```

## 4. Build, test and package the plugin

Update product versions in the plugin project and manifest, keeping API requirements consistent with actual capabilities. Use a previously nonexistent public restore cache:

```powershell
Set-Location $PluginRoot
$PublicCache = "artifacts/public-sdk-$MineSdkVersion-$([guid]::NewGuid().ToString('N'))"
./tools/Build-Plugin.ps1 -PackageCache $PublicCache
$PluginPackage = Join-Path $PluginRoot "artifacts/packages/MineRewind-$MineVersion.frplugin"
Get-Content "$PluginPackage.sha256"
```

The script runs both plugin test suites, writes logs and TRX files under `artifacts/test-results/`, and produces the `.frplugin` and `.sha256` files. The packer checks the version, API, portable entry point and approved payload. The package includes `contract-source.json` to record the SDK source. See [plugin packaging and publication](/docs/plugins/developing/packaging) for installation, activation, cancellation, deactivation, upgrade/rollback, recovery and real-game checks.

## 5. Publish the plugin and freeze the Host copy

Push the plugin versions, SDK provenance and release notes to their default branches. MineRewind uses `.github/release-notes/v<version>.md` and TextRewind uses `.github/release-notes/<version>.md`.

Manual plugin workflows build, test and upload Actions artifacts by default. Select `publish` to create a GitHub Release with the tested package and checksum from the same run. Wait for the matching SDK to become available on NuGet.org before running TextRewind. Both workflows reject an existing version tag.

```powershell
gh workflow run release-plugin-v3.yml -R Leafuke/FolderRewind-Plugin-Minecraft --ref master -f publish=true
gh workflow run release-plugin.yml -R Leafuke/FolderRewind-Plugin-Text --ref main -f publish=true
```

Copy only the published MineRewind package and checksum unchanged into Host `src/FolderRewind/Assets/Plugins/`. Check `packagePath` in `Assets/PluginPresets/minecraft-enhanced-experience.v1.json` and keep exactly this MineRewind version and checksum. Compute public and bundled SHA-256 values separately. Both 1.11.5 hashes begin with `349e563dde71`. Compare all digits. Verify TextRewind separately against its catalog entry. Never rebuild a published version or overwrite assets.

## 6. Verify and publish FolderRewind

Align application and installer versions in the table and prepare bilingual Host `.github/release-notes/v<version>.md`.

```powershell
Set-Location $HostRoot
./scripts/release/Get-SetupReleaseMetadata.ps1
dotnet restore FolderRewind.slnx -p:Platform=x64
$sevenZip = ./scripts/build/Stage-SevenZip.ps1 -Platform x64 | Select-Object -Last 1
dotnet build FolderRewind.slnx -c Debug -p:Platform=x64 -p:GenerateAppxPackageOnBuild=false "-p:SevenZipExecutable=$sevenZip" --no-restore
./scripts/test/Invoke-SetupCoreTests.ps1
```

Automated UI acceptance uses winapp by default; record installation, older-version upgrade, uninstall and real-game acceptance separately. `Test-Legacy182ReleasePayload.ps1` verifies a single plugin, manifest and hashes in build/unpacked payloads, not installer execution.

Commit and push the final Host branch. These commands **verify only** and force core tests. Check the source SHA in the list before assigning `$SetupRunId`.

```powershell
$HostBranch = git -C $HostRoot branch --show-current
$HostCommit = git -C $HostRoot rev-parse HEAD
gh workflow run release-setup.yml -R Leafuke/FolderRewind --ref $HostBranch -f verify_only=true -f force_core_tests=true
gh run list -R Leafuke/FolderRewind --workflow release-setup.yml --event workflow_dispatch --limit 5
$SetupRunId = Read-Host 'Verified workflow run ID'
gh run watch $SetupRunId -R Leafuke/FolderRewind --exit-status

```

**To publish**, verify version and SHA, then run [Release Setup](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/.github/workflows/release-setup.yml) again with `verify_only=false`. That is the default and publishes as Latest on success. The workflow can reuse verified core test evidence or run fresh tests. Check the two x64 and ARM64 Setup EXEs and their checksums for exactly four assets. Keep internal MSI files, tests and fault-injection outputs private.

```powershell
gh release view "v$ProductVersion" -R Leafuke/FolderRewind --json url,isDraft,isPrerelease,assets
```

Reports are preserved in `setup-release-report`. `installerExperience: not-run` does not mean manual installation experience passed. For local candidates only, use `scripts/build/Build-SetupCandidate.ps1 -Platform x64 -Version $WindowsVersion`, building ARM64 separately. For remote verification explicitly use `verify_only=true`.

## 7. Catalog, website and post-release checks

Verify public plugin download, version, hash, API, architecture and manifest before updating source entries under the independent Catalog repository's conventions and passing CI. Bundled upgrades and Catalog updates are separate actions; see [official Catalog and plugin updates](/docs/plugins/developing/auto-update).

### Routine Catalog maintenance

After both stable plugin releases are public, run **Validate and publish catalog** on the Catalog repository's `main` branch with `refresh_official` selected. It verifies the assets and updates the versions, API levels and SHA-256 digests before deploying the catalog.

The Catalog is the source of installation and update facts. Replacing a Host bundle does not update it. Publish the plugin Release attachments, download them again and verify their bytes before promoting the Catalog entry.

1. In the independent `FolderRewind-Plugin-Catalog` repository, edit `source/<pluginId>.json`: synchronize product version, channel, immutable Release URL, SHA-256, `pluginApi`, `architectures` and `requestedHostServices`.
2. Synchronize Artifact summaries. Catalog `artifactFormats`, `artifactTransformers` and `restoreStrategies` contain string IDs taken from the manifest objects' `formatId`, `transformerId` and `strategyId`. Do not copy the object arrays. Check all declarations whenever the API or capabilities change.
3. From the Catalog root, generate and validate the index. The tool downloads the actual plugin and checks its hash and manifest:

   ```powershell
   dotnet run --project tools/Catalog.Build -- --source source --output public/catalog.v1.json
   ```

   Keep `public/catalog.v1.json` generated rather than editing it manually. Open a PR, check CI and merge into `main`; the existing workflow regenerates and deploys GitHub Pages. Check the [public Catalog](https://leafuke.github.io/FolderRewind-Plugin-Catalog/catalog.v1.json), then verify update discovery, download and installation in Host.
4. Use [`update-plugin.yml`](https://github.com/Leafuke/FolderRewind-Plugin-Catalog/blob/main/.github/workflows/update-plugin.yml) only for updates whose declarations are unchanged. Its `pluginId`, `version`, `artifactUrl` and `sha256` inputs create a PR updating the version, stable channel and artifact facts. It does not update API, architectures, Host services or Artifact summaries. An API 3.6 to 3.28 upgrade therefore needs a complete declaration update first.
5. Check that installation channels in `presets` match the entry; a stable publication should not still request candidate. The current format permits one entry per PluginId; retain older versions in Releases. Removing an entry or lowering its version does not downgrade installed plugins. Fix a published version with a higher version instead of replacing its attachments.

### Website and public assets

Update both website languages, download links and genuinely published baselines. From Site, run:

```powershell
Set-Location $SiteRoot
npm run check:all
```

Website `check:release` and `prepare:release` read the reviewed publication baseline. Record Host and plugin tags separately, with the public SDK, exact artifact hashes and Catalog binding. Blog dates use official publication time in Asia/Shanghai. Record website checks, screenshots and real-game scenarios with their actual results.

Finally check empty-cache NuGet restore, matching public and bundled MineRewind hashes, Host tag at the frozen SHA, exactly four public application attachments with valid checksums, and matching Catalog/website versions. Preserve failed candidates and run evidence, fix and reverify, without mixing files from other commits or runs.

## Historical exception for 1.10.0

[Host v1.10.0](https://github.com/Leafuke/FolderRewind/blob/v1.10.0/.github/workflows/plugin-v3-hardening.yml) tested only MineRewind and required `plugin_ref` for API publication. The plugin tag was `1.10.0`. That revision lacked the current `publish` input and `tools/Build-Plugin.ps1`. In the website’s `audit/baseline.json`, `previous110` records separate public (`57795c25…`) and bundled (`acf63fba…`) identities. Compare each historical package with its own full digest. The difference alone does not establish corruption.
