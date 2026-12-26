---
sidebar_position: 6
title: "Configuration and immutable history models"
description: "Understand configuration, source identities, checkpoints and branches, shared history, local workspaces and representations for reliable persistence and recovery."
reviewed_baseline: "1.11.5-api3.28"
---

# Configuration and immutable history models

<span id="core-model-descriptions" />

<span id="appconfig" />
<span id="appconfig-hierarchy" />
<span id="backupconfig" />
<span id="globalsettings" />
<span id="managedfolder" />
<span id="serialization" />

## User configuration

`AppConfig` organizes global settings, projects and presets. `BackupConfig` stores stable identity, revision, Kind, sources, archive, filters, automation, cloud and encryption settings. `ManagedFolder` retains source ID, path, display name, SourceScope and Provider State.

A Kind is OwnerId + KindId. Provider state is addressed by StateOwnerId, project and optional source. Display names can change while identities continue linking history.

<span id="history-and-tasks" />
<span id="incremental-backup-metadata" />
<span id="history-facts" />
<span id="source-owned-branches" />

## Shared history facts

```mermaid
flowchart LR
  Run[Backup Run] --> CP[Source Checkpoint]
  CP --> SV[Source Version]
  SV --> Rep[Version Representation]
  Rep --> Copy[Storage Replica]
  BU[Source Branch Update] --> CP
  WS[Local Workspace] --> BU
```

A Backup Run records an invocation and its participating source outcomes. A Source Checkpoint represents one source's history position and Version. Checkpoint parents express history continuation; Version parents express content ancestry.

Each source owns its Branches, so two sources in one project can each use `main`. Immutable Branch Updates advance branches. Ordinary restore updates the content baseline; Checkout changes the active branch.

A Representation describes materialization, dependencies and fidelity. A Replica records a physical copy's lifecycle. Commit Packs atomically publish shared facts, and Annotations update comments, Pins and presentation.

## Local state and caches

Workspace durably tracks active branches, continuation anchors and content baselines. Local Replica Catalog tracks local payload locations. Both are managed per device. History Index and Capture Baseline Cache can be rebuilt from facts or new capture.

Safety Snapshots protect source checkpoints and dependencies independently of active branches. Move configuration, history and archives through their respective [migration workflows](/docs/guides/data-migration).

Public plugin snapshots use Abstractions records. The app and Core manage internal Host models.

## Two sources across three runs

One project tracks notes and photos. Only notes change before the second run. Neither changes before the third. With unchanged boundaries and a reliable local baseline, the version references can look like this.

```text
Run 1    Notes → N1             Photos → P1
Run 2    Notes → N2             Photos → P1 (reused)
Run 3    Notes → N2 (reused)    Photos → P1 (reused)
```

`NoChanges` can reuse a content version, so a run need not create a new archive. Before migrating, check whether the export contains configuration alone. Keep external archives when history references them. Even with embedded archives, retain passwords and decoder plugins. Check local credentials and workspace state separately. See [migration](/docs/guides/data-migration).
