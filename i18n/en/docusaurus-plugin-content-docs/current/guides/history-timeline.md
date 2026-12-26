---
sidebar_position: 6
title: "Browse history and manage versions"
description: "Find versions by project, source and backup run, check recovery status, protect milestones, prepare cloud copies and preview archive cleanup."
reviewed_baseline: "1.11.5-api3.28"
---

# Browse history and manage versions

History brings a folder's saved progress together. Choose a project and source to find versions, add comments, view branches or restore content.

![Browse a source's active branch and recoverable versions.](/img/docs/v1-9-6/history-en-light-1604.webp)

<span id="filtering-and-visualization" />
<span id="how-to-open" />
<span id="page-layout" />
<span id="what-you-can-do" />
<span id="normal-and-advanced-views" />
<span id="check-whether-a-version-is-restorable" />

## Find a version

Normal view supports filtering, comments, protection and restore. Browse versions for a source or inspect participating sources in a backup run. Unchanged runs can reuse existing versions.

Advanced view shows source branches, Checkout and Merge. Check the active branch before selecting a version. Each source retains its own branches and checkpoints.

## Get one file back without overwriting your folder {/* #one-file */}

1. In **History**, choose the project and source. Find the version by date and note. Check its scope and whether it can be restored.
2. Open that version's **More actions → Share this version**. This works locally. You do not need to send anything or connect a cloud account if all the files are available locally.
3. Review any missing downloads, choose a separate parent folder and confirm the **new** destination. The app exports the saved contents to a new folder. Your source and active branch stay unchanged.
4. Open the old file in that copy. Save your current file elsewhere before copying back the version you want. A partial backup only contains what it captured.

## Compare two versions {/* #compare */}

Select **More actions → Compare with another version…** and choose a second version. Review files added, deleted or changed. To see changes inside supported files, enable [TextRewind](/docs/plugins/textrewind#compare-files). If the preview is truncated, export both versions before comparing the entire files.

<span id="cloud-copy-operations" />
<span id="faq" />
<span id="rebuild-history" />
<span id="recommended-restore-flow" />
<span id="restore-result-is-not-expected" />
<span id="view-says-file-not-found" />
<span id="protection-and-cleanup" />
<span id="keep-current-files" />

## Prepare recovery

Select a version and inspect scope, recovery status and archive diagnostics. Prepare a local archive or cloud replica and complete dependencies, then review destination and protection options. Clean restores the managed state; Overwrite keeps content outside its coverage.

### Download missing archives before restore {/* #cloud-chain */}

In Settings, **Automatically download missing cloud backup chain before restore** fetches and verifies the missing archives needed for the selected version. If the connection fails, check the account, the cloud location and the upload on the original device. [Resolve a missing dependency](/docs/guides/cloud-recovery#issues) before trying again.

For Java worlds, open [historical maps and comparisons](/docs/guides/minecraft/world-preview). See [cloud recovery](/docs/guides/cloud-recovery) to recover into a separate folder.

<span id="related-links" />

## Quick Restore

Quick Restore targets the end of the active branch. If the branch has diverged, review both versions in History before choosing how to proceed. A source without an active branch can select its most recent recoverable legacy backup. An already exact state returns `NoChanges`. Choose a specific version for an earlier state.

<span id="management-tips" />
<span id="safe-delete" />
<span id="missing-files-and-legacy-history" />

## Protect and clean up

Protect important versions to keep them beyond count-based cleanup. Counts apply to the latest N recoverable versions per source; see [retention](/docs/guides/backup-modes).

Read the impact preview before deleting. The app rebuilds incremental dependencies as needed to keep later versions, reporting progress and storage changes. Rebuilding needs temporary space. Follow recovery prompts after an interruption.

Hiding a version, removing a local archive and retiring a cloud copy have different effects. Read the confirmation before continuing. For missing archives, check cloud copies and legacy adoption reports before choosing maintenance actions.

## Branches and current files

Use [branch switching and merging](/docs/guides/history-branches) for alternative approaches. External tools can also request [current-file preservation](/docs/guides/filters#restore-preserve-paths). Review operation results in the [notification center](/docs/guides/notifications).
