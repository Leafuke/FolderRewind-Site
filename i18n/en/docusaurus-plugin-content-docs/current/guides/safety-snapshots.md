---
sidebar_position: 20
title: "Safety snapshots and recovery points"
description: "Protect current content before checkout or merge, inspect independent recovery points, prepare dependencies, restore and release snapshots when finished."
reviewed_baseline: "1.11.5-api3.28"
---

# Safety snapshots and recovery points

Before checkout or merging, a safety snapshot can retain an exact recovery point for current work. It is stored independently of the active branch, ready to recover the pre-operation state.

<span id="use" />

## Protect before applying

| What are you doing? | Where to check |
| --- | --- |
| Restoring a version | Read the pre-restore backup line in the confirmation. Look in the source history for the version created to protect your work. |
| Switching or merging branches | Review the protection option. For a separate snapshot, open **History → Advanced → Maintenance & Settings → Safety recovery points** for the source. |

Review current work and protection options in the Checkout, Merge or applicable controlled-restore confirmation. Wait for protection capture before continuing writes. Open recovery points in advanced history to inspect the affected sources and checkpoints.

<span id="restricted-legacy-history" />

## Restore and release

Select a point, check source paths, prepare archives and all dependencies and restore through the app. Keeping a snapshot also keeps the files it needs, so counts can exceed everyday retention.

Once later versions and backups are secure, explicitly release the recovery point. The app evaluates other protection and dependencies when calculating physical cleanup.

<span id="failures" />

## Handle issues

In a test project, save “before switching” in a document and leave the edit uncommitted. Switch branches with snapshot protection. Reopen History, find the point by source and time, restore it and check the text. Make a regular backup before releasing the snapshot. If the point is missing or recovery is pending, [stop and check the operation](/docs/guides/troubleshooting#restore).



For restricted adopted backups, recover into a new folder and create a Full baseline before branch operations. See [legacy adoption](/docs/guides/data-migration#legacy-upgrade).
