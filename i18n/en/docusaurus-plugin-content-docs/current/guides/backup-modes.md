---
sidebar_position: 2
title: "Backup modes and retention"
description: "Choose between full and incremental backups, restore older archives after upgrading, and configure per-source retention, cleanup and compression."
reviewed_baseline: "1.11.5-api3.28"
---

# Backup modes and retention

Choose Full when you need an independent archive of the files included by your backup rules. Smart can save space when you back up frequently and only a few files change each time.

import DocScreenshot from '@site/src/components/DocScreenshot';

<DocScreenshot src="/img/docs/v1-9-6/retention-detail-en-light-1305.webp" alt="The Resources tab holds per-source retention, immediate cleanup and reports." />

*The Resources tab holds per-source retention, immediate cleanup and reports.*

<span id="folder-copies" />

## Folder copies {/* #folder-copy */}

Version 1.11 introduced a choice of two storage modes when you create a project. Consider a document you edit every day. Choose **Version history** when creating the project if you want to recover earlier drafts. Choose **Folder copy** if you want the latest copy on another drive, ready to open in File Explorer. If you later want both, create a second project with the same sources.

A folder copy stores ordinary files without archive encryption. Anyone with read access to that directory can open them. To keep encrypted versions, use [an encrypted project](/docs/guides/encryption) with Version history.

1. Add the folder containing the document. Choose a parent directory outside the source and review the subfolder assigned to each source.
2. After the first backup, select **Open copy** and open the document. Edit the source document and back it up again to update the copy. Files you delete from the source stay in the copy.
3. If someone has also edited the copy, save any edits you want to keep before [resolving the conflict](/docs/guides/folder-management).

<span id="choosing-tips" />
<span id="mode-comparison" />
<span id="quick-recommendation" />
<span id="starter-presets" />

## Choose a mode

| Mode | How it works | Useful for |
| --- | --- | --- |
| Full | Saves the entire managed range in an independent archive | First backups, milestones and a new baseline after upgrading |
| Smart | Records additions, changes and deletions relative to a baseline; restore needs the baseline and incremental chain | Large folders with small changes between saves |
| Rolling (1.10) | Creates a new complete archive from a trusted baseline and keeps previous archives | Falls back to Full if the baseline is unavailable |

**After upgrading to 1.11 or later**, older projects set to Rolling or Overwrite now create Full backups. You can still restore existing rolling archives from History. The old Incremental setting maps to Smart. On the restore page, Overwrite refers to how files are written back.

<span id="how-to-configure" />
<span id="key-settings-strongly-related-to-mode" />
<span id="related-links" />

## Configure and verify

Choose the mode, archive format and location in the project's backup policy. A full capture covers the source's managed range; excluded content is outside that backup.

The default Smart chain limit is 5, after which a new Full baseline is created. Skip if unchanged can mean a run creates no new version. Test additions, changes and deletions after changing modes.

For a full source with a compatible plugin, see [experimental semantic backup](/docs/guides/semantic-backup). Restoring these versions requires the plugin, even when you have a self-contained checkpoint.

## Keep the latest N versions

The retention count applies to **the latest N recoverable versions of each source**. **0** means unlimited retention. Protected versions are kept in addition, so the actual count can be higher.

Automatic cleanup runs only when it can reclaim space overall. Rebuilding an incremental chain needs temporary disk space; a cleanup that would increase usage is skipped automatically. Deleting Smart dependencies in File Explorer can break later restores.

## Manual cleanup and reports

![Manual cleanup report: local archives, actual space changes and source results.](/img/docs/v1-9-6/cleanup-en-light-1604.webp)

*Manual cleanup report: local archives, actual space changes and source results.*

Run immediate cleanup in project settings and review each source's result. You may choose to prioritize reaching the retention count, but that can increase disk usage.

Retention cleanup affects local archives, retaining logical history and cloud copies. Before deleting a history node, review the impact preview. The app can rebuild dependencies to keep later versions recoverable. See [history management](/docs/guides/history-timeline).

<span id="additional-7-zip-arguments" />
<span id="compression-and-performance" />
<span id="performance-presets-18" />
<span id="restore-rules-for-partial-backups" />

## Compression and partial captures

0 compression threads selects automatically. Light presets use roughly half the logical processors; the lightest uses at most 2. File-type compression rules disable solid archives. Advanced 7-Zip arguments cannot replace app-controlled output, source, password or progress options.

Partial captures, including selected Minecraft regions, restore with Overwrite and retain current content outside the capture.
