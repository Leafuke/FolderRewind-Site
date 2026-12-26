---
sidebar_position: 2
title: "Architecture patterns and transaction boundaries"
description: "Understand MVVM, explicit dependencies and transaction boundaries for cancellable operations and reliable state commits."
reviewed_baseline: "1.11.5-api3.28"
---

# Architecture patterns and transaction boundaries

<span id="mvvm-pattern" />
<span id="static-service-architecture" />
<span id="shell-navigation-pattern" />
<span id="configuration-driven-design" />
<span id="partial-class-organization" />
<span id="serialization-strategy" />

The UI retains MVVM. ViewModels own presentation state and asynchronous commands; view code bridges UI events. I/O, transactions and recovery belong to their services.

Core retains domain behavior and algorithms while the Host supplies dependencies at composition boundaries. Interfaces or callbacks are introduced for concrete dependencies, without a new global service locator. Explicit callbacks deliver diagnostics to the Host; existing operation-scoped diagnostics still record measurements and counters.

Ordinary tests reference production Core rather than recompiling its source files. Remaining source-linked Host presentation or adapter code has an explicit inventory; types moved to Core must not be linked again. Fault-injection tests and process probes use isolated outputs that cannot contaminate normal builds.

Review file moves separately from behavior changes. Preserve lock ordering, cancellation, disposal, serialization fields and compatibility. Structural cleanup does not authorize changing those semantics.

## Trace a folder backup {/* #backup-trace */}

1. Back up one source on Home. [`HomePageViewModel.BackupFolderAsync`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/ViewModels/Home/HomePageViewModel.cs#L156) sends the source and comment to `BackupService.BackupFolderAsync`.
2. The Host’s [`ExecuteBackupTransactionAsync`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/Services/Backup/BackupService.Transaction.cs) checks preconditions, calls `CaptureBackupSourceAsync` and hands off the commit through `NativeHistoryCoreGateway.CommitBackupInsideOperationAsync`.
3. Core’s [`HistoryCommitCoordinator.CommitAsync`](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Core/History/Application/HistoryCommitCoordinator.cs) checks the baseline and source boundary. `BackupTasksPageViewModel` observes running tasks. Check the source and outcome in [History](/docs/guides/history-timeline) after completion.

If cloud upload fails after history commits, inspect replica status and diagnostics before retrying. During restore only a Host-controlled transaction may modify the destination and roll back. ViewModels and plugins must never overwrite files in exception handlers.
