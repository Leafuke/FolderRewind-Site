---
sidebar_position: 3
title: "Plugin API reference"
description: "Compare SDK 3.17.0 and 3.28.0, look up 23 plugin capabilities and manifest service names and implement lifecycle, standalone tools and merge contracts."
reviewed_baseline: "1.11.5-api3.28"
---

# Plugin API reference

<span id="plugin-api-39-reference" />

FolderRewind 1.11.5 supports **Plugin API 3.28**. Use [FolderRewind.Plugin.Abstractions 3.28.0](https://www.nuget.org/packages/FolderRewind.Plugin.Abstractions/3.28.0) and `net10.0`. API 3.x shares assembly identity `3.0.0.0`.

A plugin is compatible when its API major matches and its requested minor is no newer than the Host's. Application, plugin product and SDK package versions each serve their own release and compatibility purpose.

Both examples pin [SDK 3.17.0](https://www.nuget.org/packages/FolderRewind.Plugin.Abstractions/3.17.0) for comparison on 1.10.0 and 1.11.5. MineRewind 1.11.5 requires API 3.25. TextRewind 0.3.0 requires API 3.28. To adopt a new contract, update your package reference, `pluginApi`, `capabilities` and service declarations. Test on your minimum and current Host versions.

<span id="core-interface-and-lifecycle" />
<span id="knotlink-and-hotkeys" />
<span id="manifest-and-target-framework" />
<span id="disable-and-settings-transitions" />

## Lifecycle and registration

`IFolderRewindPlugin` provides `ActivateAsync(IPluginActivationContext, CancellationToken)` and `DeactivateAsync(CancellationToken)`. Activation reads settings, configuration and folder snapshots, registers declared capabilities and returns `PluginActivationResult`.

The Host validates registrations and state patches, commits atomically and then exposes the capabilities. Register one implementation per capability contract; one instance can implement several interfaces. Use DataStore during committed runtime and the supplied snapshots during activation.

<span id="backup-filters-and-scopes" />
<span id="backup-preparation-and-folder-details" />
<span id="full-backuprestore-takeover" />
<span id="ifolderrewindbackuppreparationprovider" />
<span id="ifolderrewindbackupscopeprovider" />
<span id="ifolderrewindconfigaugmenter" />
<span id="ifolderrewindfolderdetailsprovider" />
<span id="ifolderrewindrestoreinterceptor" />
<span id="related-links" />
<span id="restore-interception-and-config-augmentation" />
<span id="discovery-scope-in-api-39" />

## All capabilities

### The 19 capabilities in API 3.17

| Interface | Capability name | Responsibility |
| --- | --- | --- |
| `IDiscoveryCapability` | `Discovery` | Candidates and configuration drafts |
| `IConfigReconciliationCapability` | `ConfigReconciliation` | Revision-bound configuration proposals |
| `IFilePolicyCapability` | `FilePolicy` | Required inclusion and exclusion rules |
| `IBackupScopeCapability` | `BackupScope` | Parameterized backup scopes |
| `IBackupConsistencyCapability` | `BackupConsistency` | Consistency coordination and source leases |
| `IFolderMetadataCapability` | `FolderMetadata` | Current-source details |
| `IVersionMetadataProviderCapability` | `VersionMetadataProvider` | Capture-time version metadata |
| `IRestoreCoordinatorCapability` | `RestoreCoordinator` | External environment coordination |
| `IRestoreStagingPreparationCapability` | `RestoreStagingPreparation` | Ordinary restore staging proposals |
| `IPluginCommandCapability` | `PluginCommand` | Commands and default shortcuts |
| `IKnotLinkIntegrationCapability` | `KnotLinkIntegration` | Remote commands and signals |
| `IProviderStateMigrationCapability` | `ProviderStateMigration` | Versioned provider-state migration |
| `IBackupArtifactTransformerCapability` | `BackupArtifactTransformer` | Immutable artifact transformation |
| `IBackupCompletionObserverCapability` | `BackupCompletionObserver` | Observation after commit |
| `IRestoreMaterializerCapability` | `RestoreMaterializer` | Isolated workspace materialization |
| `ISpatialPreviewCapability` | `SpatialPreview` | Read-only maps, tiles and point details |
| `ISpatialComparisonCapability` | `SpatialComparison` | Spatial changes between fixed inputs |
| `ISpatialScopeSelectionCapability` | `SpatialScopeSelection` | Map selections to backup scope parameters |
| `IMergeProviderCapability` | `MergeProvider` | Domain merge analysis and result building |

Manifest capability strings use camelCase, such as `spatialComparison` and `mergeProvider`. `IDiscoveryDefinitionCatalog`, `IKnotLinkTargetResolver` and `IArtifactFileViewProvider` extend their corresponding capability implementations.

### Four additional capabilities available in API 3.28

| Interface | Capability | Manifest value and purpose |
| --- | --- | --- |
| [`IBackupRunCoordinationCapability`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/BackupRunCoordination.cs) | `BackupRunCoordination` | `backupRunCoordination` Coordinate multiple sources in one run |
| [`IStoppedSourceProtectionCapability`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/StoppedSourceProtection.cs) | `StoppedSourceProtection` | `stoppedSourceProtection` Keep a stopped source closed during protected work |
| [`IStandaloneSpatialTransferCapability`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/StandaloneSpatialTransfer.cs) | `StandaloneSpatialTransfer` | `standaloneSpatialTransfer` Plan, build and verify terrain transfer between two worlds |
| [`IFileComparisonCapability`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/FileComparison.cs) | `FileComparison` | `fileComparison` Compare bounded inputs for a selected file |

Declare providers and compatible project kinds in `fileComparisonProviders`. A registered comparison provider can implement [`IStandaloneTextTools`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/StandaloneTextTools.cs) for [standalone text tools](/docs/plugins/textrewind) without another capability registration. The Host selects files, traverses folders and exports results.

<span id="identities-and-snapshots" />
<span id="host-services" />

## Identity and Host services

Use `PluginId` for products, `ConfigKindRef` for domain kinds, `DiscoveryProviderId` for discovery providers and `StateOwnerId` for state owners. Names serve display; stable IDs serve routing and persistence.

In `requestedHostServices` use the camelCase names from the [manifest contract](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/Manifest.cs). To query projects, start a backup and log a message, request `configQuery`, `backupRequest` and `logging`.

| Access point | Manifest string |
| --- | --- |
| `IPluginHostServices.Configs` | `configQuery` |
| `IPluginHostServices.Backups` | `backupRequest` |
| `IPluginHostServices.Restores` | `restoreRequest` |
| `IPluginHostServices.History` | `historyQuery` |
| `IPluginHostServices.Notifications` | `notification` |
| `IPluginHostServices.KnotLink` | `knotLink` |
| `IPluginHostServices.DataStore` | `dataStore` |
| `IPluginHostServices.TemporaryStorage` | `temporaryStorage` |
| `IPluginHostServices.Logger` | `logging` |
| Only in the corresponding artifact operation context | `artifactRead`, `artifactTransformStaging`, `restoreMaterializationWorkspace` |

Plugins execute in-process with the current user's permissions. Choose trusted code; service declarations describe and gate formal Host API access.

<span id="ifolderrewindbackupfilterprovider" />

## Typed file rules

`PathFilterRule` contains `Pattern`, `Target` and `SemanticsVersion`. Targets are `Any`, `File` and `Directory`. New rules use semantics version 2; legacy strings are read as version 1.

```csharp
var caches = new PathFilterRule("cache", PathFilterTarget.Directory);
var temporaryFiles = new PathFilterRule("*.tmp", PathFilterTarget.File);
```

`FilePolicyResult.TypedRequiredExclusions` and `TypedRequiredInclusions` carry typed rules. `MergeInputBoundary.TypedFilterRules` participates in historical coverage assessment. Rules operate within source scope. See [filter examples](/docs/guides/filters).

## Spatial preview, comparison and selection {/* #spatial-preview */}

`DescribeAsync` returns worlds, layers, view modes and height information. `RenderAsync` returns premultiplied BGRA tiles; `InspectAsync` returns point details. Navigation targets can include height, and `SpatialPreviewMode` describes modes such as surface and caves.

`SpatialPreviewSource.FixedInput` binds history to Host-prepared fixed content. `IsPartial`, coverage information and tile `ContentState` describe captured coverage and reading state. `CacheBudgetBytes` supplies the Host's cache budget. `IsFinal=false` lets the Host schedule bounded refinement of visible tiles.

Comparison uses `DescribeComparisonAsync` and paged `CompareAsync` results for categories and `SpatialChange`, with locations represented by `SpatialSubjectLocation`. `CloseComparisonAsync` and preview's `CloseAsync` release session resources idempotently.

`ResolveSelectionAsync` maps a selection to `BackupScopeId`, parameters, effective bounds and diagnostics. The Host reviews and saves configuration. See the [map guide](/docs/guides/minecraft/world-preview).

## Domain merging {/* #semantic-merge */}

The manifest's `mergeProviders` declares `MergeProviderId`, contract version, compatible kinds and versioned policies. Implement `IMergeProviderCapability`. In `AnalyzeAsync`, read fixed three-way inputs and use `IMergePlanWriter` for output groups, path claims and conflict subjects.

The Host persists analysis and user decisions before calling `BuildAsync`. Read decisions through `IMergeDecisionReader`, then reuse, generate or delete claimed paths through `IMergeOutputWorkspace`. The Host validates results, commits History and writes the destination.

Query coverage with `InspectPathAsync` and `CheckCoverageAsync`, handling unknown or filtered content through explicit diagnostics. Policy versions are independent of product versions; saved sessions bind their policy and fixed inputs.

<span id="exceptions-threads-and-compatibility" />
<span id="cancellation-outcomes-and-diagnostics" />

## Cancellation and results

Observe both `OperationCancellation` and `PluginLifetime` and release leases, streams and temporary resources. Results include Success, SuccessWithWarnings, NoChanges, Canceled, Failed, Blocked, RecoveryRequired and CommittedRecoveryRequired.

`CommittedRecoveryRequired` means history has committed and recovery still has work to finish. Follow the controlled recovery diagnostics. During disable, the Host revokes routes, cancels and drains calls, then invokes Deactivate. `RequiresRestart` identifies resources retained until restart.

Continue with [capability design](/docs/plugins/developing/capabilities), [artifact contracts](/docs/plugins/developing/artifacts) and [the quick start](/docs/plugins/developing/quick-start).
