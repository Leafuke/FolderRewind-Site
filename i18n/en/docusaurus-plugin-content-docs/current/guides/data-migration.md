---
sidebar_position: 8
title: "Upgrade and migrate configuration and history"
description: "Prepare configuration, history, archives and passwords when upgrading or moving PCs, confirm project paths and finish legacy backup adoption and recovery tests."
reviewed_baseline: "1.11.5-api3.28"
---

# Upgrade and migrate configuration and history

<span id="move-configuration-history-and-archives" />

Before changing channels or computers, pause automatic tasks on the old PC. Keep an independent copy of your app data and archives. Leave the originals in place until you have tested a restore on the destination.

| What you have | Where to start |
| --- | --- |
| Access to the old computer | [Export a migration package](#package). Choose whether to include backup files. |
| A backup drive but no package | [Check what is on the drive](#backup-drive) before trying to rebuild history. |
| A cloud project | [Continue on the same branch](/docs/guides/cloud-recovery#continue-project) or [recover to a new folder](/docs/guides/cloud-recovery). |
| A configuration JSON file | Import the settings. To restore older versions you also need history and the files it refers to. |

## Before upgrading to 1.11 {/* #upgrade */}

The app converts Rolling and Overwrite backup modes to Full. Old rolling archives remain restorable. The upgrade clears previous Minecraft region selections. [Select the regions again](/docs/guides/minecraft/selected-region-backup) before the next scheduled run. Until then, the whole source is eligible, subject to existing filters. For 1.8 archives see [legacy adoption](#legacy-upgrade).

## When the old computer already published its history

Suppose you want to continue your desktop's Documents project on a laptop. Open the cloud connection, find the project by its ID, and choose **Continue on this computer**. Select the laptop's Documents folder, a backup location, and the branch you want to continue. If the laptop already contains newer files, restore the cloud version to a separate folder for comparison before deciding which local files to keep. After restarting, approve local backups and cloud writes separately. See [cloud recovery](./cloud-recovery.md) for the full procedure.

<span id="entry" />
<span id="export-config" />
<span id="export-history" />
<span id="recommended-order-on-a-new-pc" />
<span id="related-links" />
<span id="prepare-three-kinds-of-data" />

## Prepare your files

### Choose a migration package {/* #package */}

On the old device, select **Settings → Data migration → Export migration data**. Select the projects and check the export scope. The standard export includes project settings, history and branch information.

- **Package migration information only** is the default. Copy the listed backup directories separately, including all base and incremental files, or verify that you have a complete cloud copy.
- **Include backup files in the package** exports the archives and dependencies for the selected history. It takes more space. Check the export result before disconnecting the drive.

![Verify the selected scope and choose whether to include backup files.](/img/docs/v1-11-5/migration-1115-en-light-1604.webp)

Both packages use `.frhistory`. The extension alone cannot tell you what is inside. Keep passwords and required plugins separately. Advanced exports can carry just settings or history. See [installation paths](/docs/getting-started/installation#data-directories-and-channels).

### Only have a backup drive? {/* #backup-drive */}

1. Work from a copy. Look for a migration package or a copy of the app data directory first. Keep folder names, metadata and every incremental file together. If the original drive held a folder copy, open the copied files directly.
2. With no projects yet, **Home → Recover or migrate a project → Local backup or backup drive** opens History. If you have the original project, select the correct source. In the source view, open **Maintenance & Settings → Scan & Rebuild History…**. Choose the folder directly containing the archives.
3. The scan checks the top level only. It looks for recognized archive names matching that source's display name. If the original project or source is missing, try to recover its settings first. A scan cannot reproduce a complete branch history from arbitrary files or restore missing increments. If it finds nothing, [check the stored files](/docs/guides/backup-file-spec) before trying another folder. Test a copy of a recovered version first.

<span id="config-migration" />
<span id="import-config" />
<span id="export-and-import-configuration" />

## Import configuration and restart

Open **Settings → Data migration → Import migration data** on the destination device, select your package or configuration JSON and preview projects, sources and backup paths. Choose Local recovery or Cross-device migration. Local recovery can retain matching valid branches and baselines; cross-device migration checks the new local environment.

Confirmation prepares a pending configuration. Choose Restart and apply configuration to switch, or cancel the import before restarting. The app waits for active tasks and saves the original configuration before switching.

The original automation and cloud switches are retained while migration checks restore permission to run each function. To recover switches turned off by an older build, use Read original switches from configuration with the original exported JSON.

<span id="history-migration" />
<span id="export-and-import-history" />

## Import history

If you exported history separately, import its `.frhistory` file now. If the package already included history, go straight to checking project IDs, sources, versions and branches. Multi-project files are processed per project and existing packs are deduplicated. Each project reports history commit, association and local initialization results. Retry incomplete projects from the report.

A reference bundle carries history and clues for locating its archives. When importing a 1.10.2 reference bundle, FolderRewind 1.11.0 or later can match a renamed archive by its contents in the new backup root. If a version still needs a base archive, import the history first and select the missing file when prompted. A full bundle also installs its archives. Choose another directory if the destination already contains different bytes. If no project with the original ID exists, import its configuration and check the association.

<span id="notes" />

<span id="complete-local-setup" />

## Complete local setup {/* #relocate */}

The app checks imported projects in a batch. Review paths, plugins, passwords and cloud connections in Data migration, then choose Check and resume ready projects. Local backup and cloud functions are assessed separately, so ready projects can resume first.

If several projects moved from `D:\Games` to `E:\Games`, use batch path relocation and review the selected projects before saving. Adjust other sources and destinations individually. Sources must be accessible and backup storage writable, with separate source and destination locations.

Check how the project was brought in before your first backup. A cross-device **configuration-only** import starts a new branch and Full baseline when no branch has been continued. Local recovery can reuse matching local state. If you continued a project from the cloud, confirm the branch you selected and check the parent of the first new version. To change branches later, [protect current changes before checking out](/docs/guides/history-branches).

<span id="move-archives-and-verify" />

## Prepare archives and test recovery

Review archive verification status in the migration report. Copied archives still need valid replica locations and complete dependencies. Prepare cloud data with the [cloud recovery guide](/docs/guides/cloud-recovery).

Restore a version into a test folder, check file contents and game loading, then enable automation. Keep original-device copies until these checks finish. Local password material uses Windows user-scoped DPAPI; prepare the encryption password using the [encryption guide](/docs/guides/encryption).

<span id="193-legacy-history-adoption-report" />

## Adopt legacy backups {/* #legacy-upgrade */}

When upgrading from 1.8 with older archives, open the legacy backup adoption report in history:

1. Check source assignments and assign unallocated records.
2. Locate archives and include Smart metadata and incremental dependencies.
3. Save and verify, then resolve missing-file or identity diagnostics.
4. Restore into a test folder and create a new Full backup as the current branch baseline.

Versions with unrecorded deletion coverage receive a restricted recovery status, supporting Overwrite or recovery to a new directory. Once a new complete baseline is ready, continue with Clean, branch switching and merging.

Migration keeps old v2 plugin code in quarantine; use compatible v3 plugins for those features. Prepare cloud connections again and retain the original remote data and incremental dependencies.

<span id="upgrading-from-18-or-rolling-back" />

## Roll back or finish recovery

To roll back, exit the current app and use the independently saved pre-upgrade configuration, history and archives. If startup or migration is interrupted, keep the logs, open the recovery center and follow its diagnostics.

If the app cannot load its configuration, [check the recovery center options](/docs/guides/troubleshooting#startup).
