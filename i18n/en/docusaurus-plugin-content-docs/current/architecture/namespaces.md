---
sidebar_position: 3
title: "Namespaces and contract entrypoints"
description: "Locate implementation entrypoints by namespace and distinguish Host models, public plugin contracts and runtime responsibilities."
reviewed_baseline: "1.11.5-api3.28"
---

# Namespaces and contract entrypoints

Namespaces stay stable while directories and assemblies provide the new organizational boundaries.

| Namespace | Responsibility and ownership |
|---|---|
| FolderRewind.Views / ViewModels | Application UI and interactions |
| FolderRewind.Models | Pure models may live in Core; application configuration roots and presentation remain Host-owned |
| FolderRewind.Services | Headless Core policies and application orchestration/adapters, distinguished by project ownership |
| FolderRewind.History.* | Core history capabilities; Host binding entry points remain in the application |
| FolderRewind.Plugin.Abstractions | The only public plugin SDK |
| FolderRewind.Plugin.Runtime | Loading, activation, capability routing and Artifact transactions |

Use project references and actual file locations to identify assembly ownership. Assemblies, configuration and manifests each retain stable identities. Third-party plugins integrate through public Abstractions contracts.

[`BackupService`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/Services/Backup/BackupService.cs) and [`ArchiveCompressionPolicy`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Core/Services/Backup/ArchiveCompressionPolicy.cs) both use `FolderRewind.Services`. The WinUI application owns backup orchestration. Core owns compression policy. Check the [project directories](/docs/architecture/directory-structure) or [trace a backup](/docs/architecture/patterns#backup-trace) to find the implementation.
