---
sidebar_position: 4
title: "Service orchestration and responsibilities"
description: "Locate configuration, capture, history, merging, cloud recovery, notifications and plugin services and follow preparation, commits and UI results."
reviewed_baseline: "1.11.5-api3.28"
---

# Service orchestration and responsibilities

<span id="automation--scheduling" />
<span id="core-backup" />
<span id="other" />
<span id="plugin--extension" />
<span id="security" />
<span id="system-integration" />
<span id="ui-helpers" />
<span id="service-orchestration-and-core-responsibilities" />

| Subsystem | Entry points and responsibility |
| --- | --- |
| Configuration | ConfigService, ConfigWriteCoordinator: snapshots, serialized persistence, recovery and migration activation |
| Capture | BackupService and Core policy: scope, differences, compression input and capture outcomes |
| History | HistoryRuntime, query and commit services: immutable facts, source branches, Workspace and index |
| Merging | MergeOperationService and HistoryMerge services: plans, decisions, result review and controlled apply |
| Maps | SpatialWorkspace and SpatialPreview: fixed history inputs, comparison, selection and display state |
| Cloud | CloudSetupCoordinator, CloudSyncService: connections, authorization, upload and sync |
| Cloud recovery | CloudReadOnlyRecoveryService: read history, download dependencies and recover to a new location |
| OpenList | OpenListRuntimeService: status and startup of a specified local instance |
| Plugins | PluginService, PluginRuntimeManager: installation, activation, routes, leases and updates |
| Discovery | GameDiscoveryService, Review, DraftTransaction: candidate review and project creation |
| Automation | AutomationService: scheduling, conditions, cancellation and unchanged-run stopping |
| Notifications | NotificationCoordinator, NotificationCenterService: result aggregation, alert policy and navigation |

Restore assesses, materializes and verifies before the Host transaction changes the destination. Plugin coordination surrounds actual mutation; analysis and building use staged inputs and outputs.

Connections, history sync and payload transfers track outcomes separately. Operation contexts carry cancellation and diagnostics to ViewModels. Final results appear in Tasks, logs and the notification center.

Locate concrete partial files by project and feature directory. See the [architecture overview](/docs/architecture/) for dependencies.

## Recover from the cloud to a new location

[`CloudSetupViewModel`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/ViewModels/Cloud/CloudSetupViewModel.cs#L830) requests a preview. After confirmation it passes the version, selected representation and new directory to `CloudReadOnlyRecoveryService.RestoreToNewLocationAsync`. The Host prepares the connection, cache and protected directories. Core exports through `HistorySharedVersionExportService.ExportAsync`. The service distinguishes authentication, permission and history verification failures. The ViewModel redacts details before displaying the task error. See [cloud recovery and troubleshooting](/docs/guides/cloud-recovery).
