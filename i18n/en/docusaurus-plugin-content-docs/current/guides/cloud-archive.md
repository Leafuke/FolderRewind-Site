---
sidebar_position: 4
title: "Cloud storage: connect, upload and sync"
description: "Connect WebDAV, OneDrive, S3 or OpenList storage, verify directory access, upload backup versions and synchronize history for recovery elsewhere."
reviewed_baseline: "development-1.11-api3.19"
---

# Cloud storage: connect, upload and sync

Keep a cloud copy alongside your local backups. Complete a local backup, connect storage, upload one version and try [recovering to a new folder](/docs/guides/cloud-recovery).

## 1. Prepare rclone and a connection

Open Connect cloud storage / Complete cloud copy from a project's cloud settings, or open cloud connection management in Settings. Prepare the rclone executable, configuration file and working directory, then choose a service:

| Service | What to prepare |
| --- | --- |
| WebDAV | Service URL, username, password and destination directory |
| OneDrive | Complete account authorization in the wizard and choose a directory |
| S3 | Endpoint, region, bucket and access credentials |
| Existing rclone remote | Select a configuration file, read its remotes and choose one |
| OpenList | Mount your storage in OpenList, then connect through WebDAV |

A cloud connection can be shared across projects or limited to one project. Updating shared credentials affects projects using that credential store; review the associated projects before reauthorizing.

## 2. Select and verify a directory

Browse or enter a cloud directory after selecting the remote. Read the directory first, then enable write verification when preparing to upload. The app uploads a dedicated test object of about 8 KiB, reads it back for verification and cleans up that object.

Confirm the account, directory and access result, save the connection, then select a local version to upload. Saving a connection and making the first upload are separate steps so you can check each one.

## 3. Upload one version

In 1.11.0, check the account, directory and project before initializing a repository at an empty destination. If a previously used destination loses its repository descriptor or a known history pack, the task pauses. Check the mount, credentials and original data, then retry the same task.

Publish the version catalog to let someone browse history from another computer. To restore files there, select a recoverable version and upload its backup. The task includes the selected representation, its dependencies and the corresponding history. The result shows whether the app checked presence, sizes or content hashes during publication. To test recovery, use a read-only account to restore into a new folder and inspect the files.

History identifies the state to recover; archives and their complete dependencies provide the files. Use the [notification center](/docs/guides/notifications) to check local backup, upload and history sync results individually.

## Choose which project settings to save (1.11.0)

Portable project settings are off by default. To reuse settings on another PC, open **Choose settings to save** on the project's cloud page. Select the project name, source display names, project kind, relative backup filters or source scopes. Read the actual values shown before confirming. Local paths, account details, passwords and private plugin state stay on the device.

Settings are published separately after the corresponding version job succeeds. If the backup or catalog was published and settings failed, select **Retry settings publication**. Turning the option off revokes future publication from this device. Previously published snapshots remain visible to readers.

On the other PC, select **View cloud project settings**. If two devices independently changed settings, both candidates are available for review. Compare the old and new values and apply the changes you want. If the local project changed during review, refresh the comparison before confirming.

## Use OpenList

For an existing local, NAS or remote OpenList service, configure storage on its management page and use its WebDAV address. Select the actual mounted directory, such as the cloud drive's subdirectory within OpenList.

To let FolderRewind start a local instance, specify the OpenList executable, data directory and service address in the runtime environment settings and authorize startup when cloud work needs it. Check the port and instance paths. The management page handles login and storage mounts; FolderRewind accesses the files over WebDAV.

A started local service continues running. Use Stop this instance in Settings when you want to end it.

## Automatic uploads and recovery

After testing upload and recovery, set automatic cloud publication to publish either the version catalog or recoverable backups. This applies to future successful backups. To backfill older versions, review the destination, eligible version count and estimated size before confirming. You can inspect or cancel the queued work in Tasks.

For lost local archives or another PC, use [cloud recovery](/docs/guides/cloud-recovery). You can also prepare cloud copies for a selected version in history. If a transfer fails, read the stage and diagnostics before retrying.

## Cloud directory layout

```text
<RemoteBasePath>/_folderrewind/history/<encoded ConfigId>/
├─ repository.json
└─ packs/<first two characters>/<PackId>.frpack

<RemoteBasePath>/_folderrewind/replicas/<ReplicaId>/
├─ manifest.json
└─ payload
```

History sync combines immutable packs from multiple devices. Each device keeps its own active branch and workspace. Choose a version or branch in history when you want to adopt another device's state.

For service-specific parameters, see [rclone](https://rclone.org/docs/) and [OpenList](https://doc.oplist.org.cn/).

<span id="1-core-model" />
<span id="2-remote-data-layout" />
<span id="3-rclone-initial-setup-onedrive-example" />
<span id="4-global-settings-prerequisites" />
<span id="5-config-settings---cloud-tab-actual-ui-behavior" />
<span id="6-config-level-sync-dialog-details" />
<span id="7-history-page-cloud-integration" />
<span id="8-best-practices" />
<span id="9-troubleshooting" />
<span id="advanced-upload-section-visible-when-auto-upload-enabled" />
<span id="analysis-importable-count-is-zero" />
<span id="analysis-stage" />
<span id="argument-template-and-variables" />
<span id="auto-upload-switch" />
<span id="button-enable-rules" />
<span id="cloud-sync-section-manual" />
<span id="download-and-install" />
<span id="environment-section" />
<span id="history-cloud-buttons-disabled" />
<span id="metadata-partial-warning" />
<span id="openlist-and-webdav-bridge-references" />
<span id="related-links" />
<span id="restore-from-cloud-only-entry" />
<span id="run-rclone-config" />
<span id="status-and-visual-cues" />
<span id="sync-history-snapshot-after-upload" />
<span id="sync-scopes" />
<span id="templates" />
<span id="timeoutretrylast-run-status" />
<span id="what-uploaddownload-actually-does" />

<span id="cloud-archives-connections-and-recovery" />
<span id="1-prepare-the-tools" />
<span id="2-configure-a-connection" />
<span id="3-upload-and-recover" />
<span id="history-and-archive-files" />
<span id="automation-and-troubleshooting" />
