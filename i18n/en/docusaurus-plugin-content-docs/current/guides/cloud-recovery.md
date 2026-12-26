---
sidebar_position: 5
title: "Recover from the cloud to a new folder"
description: "Connect to cloud storage, find a backup project, download and verify a version and its dependencies, and restore files to a new local folder."
reviewed_baseline: "1.11.5-api3.28"
---

# Recover from the cloud to a new folder

**Need a copy of an old version?** On a PC without projects, go to **Home → Recover or migrate a project → Cloud location**. If a project already exists, open the menu beside **New backup project** and choose **Restore a cloud copy to a new location**. The first three steps below read cloud data without changing the original project.

To [continue on the original branch](#continue-project), [share a version](#share), [keep offline copies](#offline) or [transfer a folder](#delivery), jump to the corresponding task.

![Choose a connection method in the cloud recovery wizard.](/img/docs/v1-10-0/cloud-recovery-110-en-light-1604.webp)

For a folder uploaded from **Manage**, choose **Download to current folder** on its source row. Use the recovery wizard for backup versions or to connect the existing project to this PC.

## 1. Prepare a connection

Prepare rclone and select the configuration file, remote and directory containing your FolderRewind cloud backups. You can reuse WebDAV, OneDrive, S3 or OpenList connections. See [cloud storage](/docs/guides/cloud-archive) for connection setup.

This recovery workflow reads cloud data. Its temporary connection is used for the current check and recovery; the original project's account, directory and cloud settings stay in place.

## 2. Find a project and version

Find cloud backup projects, select a project, then read its history. The list uses project and source identities from cloud Native History. Expand the details to check IDs when names are similar.

Select a version and review its recovery status, required data and diagnostics. For Smart, include the base archive and all required increments. For plugin formats, enable the plugin that reads the format and prepare all the files it needs. Encrypted backups require the original password.

## 3. Choose a new local folder

Choose a new destination, check free disk space and review the version, cloud directory and local path in the confirmation. A location separate from your existing sources makes the recovered files easy to inspect.

The app downloads the required backup data, verifies sizes, hashes and dependencies, then restores the files to the new folder. Once the task finishes, inspect the files. A recovered Minecraft world can be loaded in a test instance.

<span id="resolve-connection-and-data-issues" />

## Resolve connection and data issues {/* #issues */}

| Message or symptom | Next step |
| --- | --- |
| No project found | Check the remote and root directory; select the backup location containing `_folderrewind` data |
| Authorization required | Complete authorization in connection settings, then read the directory again |
| Missing archive or dependency | Check the original device's upload results and upload the full dependency set |
| Plugin format unavailable | Enable the matching plugin and check the version again |
| Download or verification failed | Read the task log, check the remote replica and retry |

After canceling, wait for the current task to finish before starting another recovery. The original cloud backups remain available for retrying.

## Use the recovered files

Recovery to a new folder leaves the original source and active branch in place. To use the recovered folder as an independent source, check its contents and create a project. If you have a migration bundle for the original project, import its configuration and history and confirm the local paths. See [data migration](/docs/guides/data-migration).

After changing an existing project's account or remote directory, you can also reconnect its original repository and retrieve history using the project's original ID.

<span id="continue-the-original-project-without-a-migration-bundle-1110" />

### Continue the original project without a migration bundle {/* #continue-project */}

1. Use the Home entry for your situation at the top of this page. Select a saved connection, refresh the repositories and check the project ID. Choose to continue on this computer. If the same ID is already active locally, the wizard offers to reconnect that project.
2. Select the sources you want to continue using. For each one, specify a local source directory and a branch. Choose a parent directory for local backups. Sources removed on the old computer may still appear in history.
3. Stage the project, restart when prompted and complete the local recovery checks. When the files match the checkpoint you can continue from that version. If their contents differ, review the full-capture option and keep the local files. You can also restore the cloud version elsewhere for comparison.
4. Approve local backups and cloud writes separately. Approving cloud writes requires write verification on the selected connection and another read of the original repository. You can approve local backups first. After the first backup, check its parent version and branch in History.

<span id="share-a-version-with-someone-else-1110" />

### Share a version with someone else {/* #share */}

For a one-time delivery, select a version in History and choose **Share this version**. Review the data to prepare, choose the export destination, then give the recipient that folder. For ongoing access to published versions, create a dedicated cloud directory and a separate read-only account at your storage provider.

Open **Share this project read-only** and review the other projects, files, sources, historical path hints and portable settings accessible under that root. The recipient can read everything the provider allows the account to access. Copy the connection instructions and supply the authorized location separately. The recipient uses their own read-only credentials to find the project ID and recover into a new directory. Revoke access through the storage provider.


<span id="keep-a-version-available-offline-on-this-device-1110" />

## Keep a version available offline on this device {/* #offline */}

Before travelling, for example, select last night's backup in the connected project's History page and open **Offline copy on this device**. Review the missing files and space required. FolderRewind checks the base archive and any incremental files the version needs. Have the password available for encrypted backups and enable the required plugin for a plugin format. Wait for the version to show that it is ready for offline recovery before disconnecting.

Use **Offline copies for this source** to have this device prepare future recoverable versions of the same source. After removing a pin, use **Release unprotected downloads** to reclaim space. FolderRewind first checks that the complete data can still be retrieved. It keeps bases needed by other versions, original archives and files whose ownership it cannot establish.

<span id="transfer-a-folder-1110" />

## Transfer a folder {/* #delivery */}

Open **Folder delivery** in Tools and select a shared cloud location both parties can access. The sender needs write access and the recipient needs read access. For example, you can send a folder of photos from a trip without creating a backup project.

1. On the sending device, choose the source folder. Check the file count, byte count and cloud location, then select **Send to this cloud location**. The app stages the delivery, verifies the uploaded files and publishes a completion manifest.
2. On the receiving device, select the same cloud location. Leave the relative cloud folder blank and select **Preview available folders**. Choose a delivery, enter a new folder name and choose its parent folder. Empty directories and zero-byte files are preserved. Choose another name if the destination already exists.
3. To retry a send, select the original item under **Pending deliveries**. To resume a download, select the same delivery, parent folder and destination name. To copy an ordinary cloud folder, enter its path relative to the verified location. The app rechecks the listing and indicates whether a sender manifest is available.
