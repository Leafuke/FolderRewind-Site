---
sidebar_position: 3
title: "Backup files and history storage"
description: "Understand archives, immutable history packs, local indexes and workspaces, prepare version dependencies and migrate backup data correctly."
reviewed_baseline: "1.11.5-api3.28"
---

# Backup files and history storage

<span id="backup-payloads-and-native-history-storage" />

| What are you looking for? | Start here |
| --- | --- |
| A backup file | Check the project's backup location. For an older file, [export the version](/docs/guides/history-timeline#one-file) instead of opening a single incremental archive. |
| Everything needed on a new computer | [Choose a migration package](/docs/guides/data-migration#package). Keep the original password and any required plugins. |
| A version you can see but cannot restore | Check the archive and its dependencies. If files are only in the cloud, [prepare a local copy](/docs/guides/cloud-recovery#offline). |

History records how versions relate to each other. Restoring one also requires the files saved for it.

<span id="backup-storage-structure" />

## Local repository

```text
<app data>/history/<encoded ConfigId>/
├─ repository.json
├─ packs/<first two characters>/<PackId>.frpack
├─ index/
├─ local-state/
├─ transactions/
└─ quarantine/
```

The app data directory depends on your [installation channel](/docs/getting-started/installation#data-directories-and-channels). The `packs` folder holds shared history records, `index` speeds up searches and `local-state` tracks this device's workspace and file locations. Rebuilding the index reads existing records. It cannot recreate missing files.

<span id="default-destination-path" />
<span id="field-definition" />
<span id="filename-format" />
<span id="metadatajson-version" />
<span id="naming-notes" />
<span id="remote-command-knotlink" />
<span id="source-code-parsing-regex" />
<span id="model" />

## From a run to a version

One run can back up several sources. Each has its own checkpoint. For example, an unchanged photos folder may reuse an earlier version while your documents get a new one. For the storage model behind these records, see [history and local state](/docs/architecture/data-models).

<span id="related-links" />
<span id="relationship-to-rebuild-history" />
<span id="maintenance-and-transfer" />

## Move and maintain data

A reference package points to external archives. Bring their complete backup directories along. A package exported with backup files includes the required archives and dependencies. Both use `.frhistory`. Check your export options and test a restore on the destination before retiring the original drive. See [migration](/docs/guides/data-migration#package).

<span id="auto-cleanup-and-safe-delete" />
<span id="important-flag-and-auto-pruning" />
<span id="protection" />

## Retain dependencies

Protection, branch tips, workspaces and safety points participate in dependency retention. Read impact and space reports before cleanup and manage local and cloud copies through the app to keep archive state and version relationships consistent.
