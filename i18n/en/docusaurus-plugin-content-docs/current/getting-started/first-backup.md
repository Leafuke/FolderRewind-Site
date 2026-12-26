---
sidebar_position: 2
title: "Your first backup"
description: "Add a test folder, create a backup project with separate storage, save the first complete version and check its history and task results."
reviewed_baseline: "1.11.5-api3.28"
---

# Your first backup

Start with a few test files. Your first backup will create a complete version you can find in History.

<span id="before-you-start" />
<span id="1-prepare-a-folder-and-backup-location" />

## 1. Prepare a folder and backup storage

Create an empty test folder such as `D:\Demo\Documents`. Add `Report.txt` with the text “January” and `Appendix.txt` with any short note. Use a separate backup location such as `D:\Demo\Backups`. For everyday protection, use another drive or keep a verified off-device copy.

<span id="1-create-a-new-config" />
<span id="2-add-folders-to-back-up" />
<span id="path-a-create-a-config-manually" />
<span id="path-b-create-a-config-from-a-template" />
<span id="template-related-next-steps" />
<span id="2-create-a-backup-project" />

## 2. Create a project

1. On Home, choose **Folder** if you see the initial setup choices. If you already have a project, open **New backup project**, select **Version history**, then **Folder**. **Folder copy** updates a browsable directory without creating versions to restore.
2. Name the project and add `Documents` as the source. Check the backup destination. If you pick a folder manually, the app uses that location directly.
3. Check the summary. The two test files should be in scope and the backup folder must be outside the source. Select **Create only** for this exercise.

![Choose Version history and the regular folder scenario.](/img/docs/v1-11-5/creation-1115-en-light-1604.webp)

For games, see [save discovery](/docs/guides/game-discovery) or [Minecraft setup](/docs/guides/minecraft/quick-start).

<details>
<summary>Still on 1.10?</summary>

Select a regular folder and enter the two paths. This version skips the backup method picker.

</details>

<span id="3-run-the-backup" />

## 3. Save the first version

Choose **Full** in backup policy, check filtering, compression and encryption, then save. For the first exercise, use the complete source scope.

Start a backup. If you chose **Create and back up now** in the wizard, wait for that task to finish. Check each source in **Backup tasks** or the [notification center](/docs/guides/notifications). In History, open the new version’s menu and use **Edit note** to label it “Initial version”.

<span id="next-step" />
<span id="option-a-view-history-records" />
<span id="option-b-run-automatic-core-validation" />
<span id="verify-backup-results" />
<span id="4-check-the-result" />

## 4. Find the version and try restoring

Open history, select the project and source, and find Initial version. Check its date, scope and recovery status. In the test folder, change “January” to “February” in `Report.txt`, delete `Appendix.txt` and create `Draft.txt`. Now follow [your first restore](/docs/getting-started/first-restore) to recover the original content.

If the task fails, open its logs and check the source path, backup destination, compression tool and password. After the exercise, choose an [everyday backup mode](/docs/guides/backup-modes) and set up [automation](/docs/guides/automation) or [cloud copies](/docs/guides/cloud-archive).
