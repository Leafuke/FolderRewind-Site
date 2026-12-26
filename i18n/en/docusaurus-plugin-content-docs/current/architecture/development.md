---
title: Development, builds and verification
description: Build FolderRewind 1.11.5, run a focused contract test and prepare isolated recovery checks, installer payloads and performance comparisons.
reviewed_baseline: "1.11.5-api3.28"
---

# Development, builds and verification

Use Windows and the WinUI development toolchain. global.json selects the SDK; central package configuration and project overrides declare dependencies. Production projects live in src and tests in tests. Ordinary Host builds do not require website, MineRewind or Catalog sources.

## Build and test

Run these commands in PowerShell 7 from the Host repository root. For a contract change, start with this focused test. Check that at least one test ran and all passed.

```powershell
dotnet test tests/FolderRewind.Plugin.Abstractions.Tests/FolderRewind.Plugin.Abstractions.Tests.csproj -c Release --filter 'FullyQualifiedName~ContractTests&TestCategory!=PerformanceBenchmark'
```

Before building the application, install the Windows and WinUI development tools and ensure `7z.exe` is on PATH.

```powershell
$sevenZip = ./scripts/build/Stage-SevenZip.ps1 -Platform x64 | Select-Object -Last 1
dotnet restore FolderRewind.slnx -p:Platform=x64
dotnet build FolderRewind.slnx -c Debug -p:Platform=x64 -p:GenerateAppxPackageOnBuild=false "-p:SevenZipExecutable=$sevenZip" --no-restore
./scripts/test/Test-RepositoryLayout.ps1
./scripts/test/Invoke-SetupCoreTests.ps1
```

In the x64 Debug output under `src/FolderRewind/bin`, check for `FolderRewind.exe`, `FolderRewind.Core.dll` and `7za.exe`. `Invoke-SetupCoreTests.ps1` prepares hash-pinned tools and runs four test projects, including isolated recovery, excluding `PerformanceBenchmark`. Results default to `artifacts/core-tests`. Before running recovery tests separately, run `scripts/test/Initialize-CoreTestEnvironment.ps1` and pass `-p:FolderRewindFaultInjection=true` to the recovery test project.

PowerShell tools locate the root solution from their own path. Relative path parameters resolve against the repository root, and the caller's working directory is restored. Cross-repository integration scripts expose repository path parameters. Neighboring checkouts are not implicit source dependencies of ordinary Host or plugin builds.

<span id="packaging" />

## Installer payloads

`scripts/build` owns builds, compression-tool preparation and installer payloads; `scripts/test` owns resource, production-identity and isolated-install checks; `scripts/release` owns metadata and release orchestration. The MSI channel selects `FolderRewindDistributionChannel=Msi` and bundles both .NET and Windows App SDK. Check each x64/ARM64 payload's compressor, Core DLL, resources and licenses, excluding test assemblies and fault probes.

Release Setup checks versions, release notes, tests and hashes. Public assets are Setup EXEs and checksums. MSI files remain internal. The workflow publishes by default. Select `verify_only=true` for validation only. Test the installation experience separately.

<span id="performance" />

## Performance comparison

Use `tools/BackupPerformanceHost` and `benchmarks/performance`, freezing complete baseline and candidate outputs. Keep inputs, compressor, measurement code, parameters and timing boundaries identical. Use distinct, nonexistent output directories and alternate execution order to reduce cache/order effects. Fixed synthetic cases cover Full/Smart, many small files, history growth and single-byte changes; select relevant matrices according to risk.

Verify results, archive contents and complete samples before analyzing elapsed time, CPU, memory and I/O. Keep binary hashes and raw data in artifacts. Use separate scenarios for service performance, UI, real-cloud behavior and game loading, with sustained sampling for resource lifetime.

## Documentation and contributions

See [releasing plugins, the SDK and FolderRewind](/docs/architecture/releasing) for the cross-repository sequence, version matrix, NuGet/plugin freezing, Setup publication and retry rules.

The Host repository keeps terminology, effective architectural decisions and long-lived protocol/safety constraints. Tutorials and architecture introductions live on this bilingual website. Plans, progress, screenshots, reviews and acceptance reports are not permanent source documentation; retrieve old records through Git history. Describe the reason, actual validation and remaining limits when proposing changes.
