---
title: "Semantic backups and checkpoints (experimental)"
description: "Enable experimental semantic backups with a compatible plugin, test recovery and understand checkpoints, fallback and plugin requirements."
reviewed_baseline: "1.11.5-api3.28"
---

# Semantic backups and checkpoints (experimental)

Compatible plugins can reuse unchanged content inside large files. Savings depend on the files and the edits. For everyday documents, start with [Full or Smart](/docs/guides/backup-modes). Maps, [world merging](/docs/guides/minecraft/world-merge) and [text comparison](/docs/plugins/textrewind) work with this option off.

:::warning[Keep a regular backup first]
Semantic backup is off by default. Restoring an existing semantic version requires a plugin that can read its format, **even for a self-contained checkpoint**. Keep your ordinary backup, original password and plugin version details until you have tested recovery in a separate folder.
:::

## Check prerequisites and enable the feature

1. Enable a plugin that supports this source and format in [Plugin center](/docs/plugins/using-plugins). Use a Version history project with Full or Smart. Select the entire source and turn off region and subset backups.
2. Open the backup policy in project settings. Find **Semantic backup (experimental)**. If you only see an explanation, check the project type, plugin status and scope. Select **Refresh plugin availability** if shown.
3. Turn on **Enable experimental semantic incremental backup**. Choose whether to try a full file backup if plugin processing fails, then save. Fallback requires a source that can still be captured safely and produces a warning. If you choose to stop, a failure leaves you without a new version.

## Verify two versions

Run a backup on a test project. Edit one file and back up again. Look for fallback warnings in the task details. [Export a copy](/docs/guides/history-timeline#one-file) of each version from History and check that the file has the expected contents before and after the edit. A successful backup may have used the fallback format.

## Create a checkpoint or turn the feature off

A **Self-contained checkpoint** reduces reliance on earlier increments. It saves settings first and covers all sources even when files have not changed. Allow extra time and disk space. If manual checkpoint creation fails, keep your existing versions and read the diagnostics.

Turning off semantic backup leaves existing semantic versions intact. The next ordinary backup creates a new full file baseline. Before changing plugins or moving to another PC, check that the destination can read the old format. A checkpoint may not free any disk space. See [retention](/docs/guides/backup-modes) before cleaning up.
