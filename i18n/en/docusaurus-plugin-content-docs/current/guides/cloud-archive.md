---
sidebar_position: 4
title: "Cloud storage: connect, upload and sync"
description: "Connect WebDAV, OneDrive, S3 or OpenList storage, verify directory access, upload backup versions and synchronize history for recovery elsewhere."
reviewed_baseline: "1.11.5-api3.28"
---

# Cloud storage: connect, upload and sync

<span id="cloud-archives-connections-and-recovery" />

Keep a cloud copy alongside your local backups. Complete a local backup, connect storage, upload one version and try [recovering to a new folder](/docs/guides/cloud-recovery).

<span id="1-core-model" />
<span id="sync-scopes" />
<span id="history-and-archive-files" />

## Choose what to transfer

| What you want to do | Where to start | What you get |
| --- | --- | --- |
| Recover last night's backup on another computer | In **History**, select that version and upload a cloud copy. | The recipient can retrieve the version and the archives needed to restore it. |
| See which backups exist on both computers | Publish the version catalog or sync history from the **Cloud history** menu. | You can browse the records. Restoring one requires the files for that version. |
| Upload the files currently in a project folder | Choose **Upload current folder…** from the source card in Manage. | **Uploads original files without archive encryption.** Replaces matching cloud files and keeps cloud-only files. [Check the scope](#current-folder). |
| Send someone a one-off folder | Open [Tools → Folder delivery](/docs/guides/cloud-recovery#delivery). | The recipient can download the delivery into a new directory using a read-only account. |

<span id="3-rclone-initial-setup-onedrive-example" />
<span id="4-global-settings-prerequisites" />
<span id="5-config-settings---cloud-tab-actual-ui-behavior" />
<span id="argument-template-and-variables" />
<span id="download-and-install" />
<span id="environment-section" />
<span id="run-rclone-config" />
<span id="1-prepare-the-tools" />

## 1. Prepare rclone and a connection

Open **Project settings → Cloud storage → Choose location**. Select a verified connection, or add one and verify the directory. Save the project settings to use that location. Manage shared connections in the app settings.

| Service | What to prepare |
| --- | --- |
| WebDAV | Service URL, username, password and destination directory |
| OneDrive | Complete account authorization in the wizard and choose a directory |
| S3 | Endpoint, region, bucket and access credentials |
| Existing rclone remote | Select a configuration file, read its remotes and choose one |
| OpenList | Mount your storage in OpenList, then connect through WebDAV |

A cloud connection can be shared across projects or limited to one project. Updating shared credentials affects projects using that credential store; review the associated projects before reauthorizing.

<span id="9-troubleshooting" />
<span id="templates" />
<span id="2-configure-a-connection" />

## 2. Select and verify a directory

Browse or enter a cloud directory after selecting the remote. Read the directory first, then enable write verification when preparing to upload. The app uploads a dedicated test object of about 8 KiB, reads it back for verification and cleans up that object.

Confirm the account, directory and access result, save the connection, then select a local version to upload. Saving a connection and making the first upload are separate steps so you can check each one.

<span id="3-upload-and-recover" />
<span id="what-uploaddownload-actually-does" />
<span id="7-history-page-cloud-integration" />
<span id="analysis-stage" />
<span id="button-enable-rules" />
<span id="cloud-sync-section-manual" />
<span id="history-cloud-buttons-disabled" />
<span id="status-and-visual-cues" />

## 3. Upload one version

Open **History** and choose **Upload cloud copy** from the version’s menu. Review the location, versions and backup files. The first publication to an empty location asks permission to create project history there. Choose **Cloud history → Publish version catalog** if the other computer only needs to browse versions.

**Get history from cloud** reads remote records. **Sync history both ways** exchanges records between the computers. To retrieve files, choose the download action on the version you want. Open the individual entry in **Backup tasks** to see its destination, results and retry options.

<span id="upload-or-download-the-current-folder" />

## Upload or download the current folder {/* #current-folder */}

In **Manage**, choose **Upload current folder…** from the source card menu. Check the cloud location and target subfolder. This sends the original files. An encrypted project asks for its backup password, but anyone with read access to that cloud folder can open the uploaded files directly. Check the destination before confirming. Matching cloud files will be overwritten, and cloud-only files will be kept.

**Download to current folder** previews additions, replacements and local-only files before writing. Select **New folder** to download elsewhere. Both storage modes support these commands. To send a folder outside a project, open **Tools → Folder delivery**.

<span id="6-config-level-sync-dialog-details" />
<span id="analysis-importable-count-is-zero" />

## Choose which project settings to save {/* #choose-which-project-settings-to-save-1110 */}

Portable project settings are off by default. To reuse settings on another PC, open **Choose settings to save** under **Project settings → Cloud storage → Project settings saved with history**. Select the project name, source display names, project kind, relative backup filters or source scopes. Read the actual values shown before confirming. Local paths, account details, passwords and private plugin state stay on the device.

Settings are published separately after the corresponding version job succeeds. If the backup or catalog was published and settings failed, select **Retry settings publication**. Turning the option off revokes future publication from this device. Previously published snapshots remain visible to readers.

On the other PC, select **View cloud project settings**. If two devices independently changed settings, both candidates are available for review. Compare the old and new values and apply the changes you want. If the local project changed during review, refresh the comparison before confirming.

<span id="openlist-and-webdav-bridge-references" />

## Use OpenList

For an existing local, NAS or remote OpenList service, configure storage on its management page and use its WebDAV address. Select the actual mounted directory, such as the cloud drive's subdirectory within OpenList.

To let FolderRewind start a local instance, specify the OpenList executable, data directory and service address in the runtime environment settings and authorize startup when cloud work needs it. Check the port and instance paths. The management page handles login and storage mounts; FolderRewind accesses the files over WebDAV.

A started local service continues running. Use Stop this instance in Settings when you want to end it.

<span id="8-best-practices" />
<span id="advanced-upload-section-visible-when-auto-upload-enabled" />
<span id="auto-upload-switch" />
<span id="metadata-partial-warning" />
<span id="related-links" />
<span id="restore-from-cloud-only-entry" />
<span id="sync-history-snapshot-after-upload" />
<span id="timeoutretrylast-run-status" />
<span id="automation-and-troubleshooting" />

## Automatic uploads and recovery

Under **Project settings → Cloud storage → After each backup**, choose whether to publish history alone or include backup files, then save. This applies to future backups. To upload older versions, choose **History → Cloud history → Upload existing backups**. Review the directory, version count and estimated size, then follow the individual entries in **Backup tasks**.

For lost local archives or another PC, use [cloud recovery](/docs/guides/cloud-recovery). You can also prepare cloud copies for a selected version in history. If a transfer fails, read the stage and diagnostics before retrying.

<span id="2-remote-data-layout" />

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
