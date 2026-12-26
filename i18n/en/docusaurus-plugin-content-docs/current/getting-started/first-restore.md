---
sidebar_position: 3
title: "Your first restore"
description: "Select a historical version, check its destination, restore mode and protection options, and verify added, modified and deleted test files."
reviewed_baseline: "1.11.5-api3.28"
---

# Your first restore

<span id="before-you-start" />

Practise on your test folder. Check the destination and back up any current work you want to keep.

:::warning[What happens to your files?]
Both modes replace matching files by default. **Clean restore also removes extra files in scope.**
:::

Start with the [two files from your first backup](/docs/getting-started/first-backup). After saving “Initial version”, edit the report, delete the appendix and add a draft. With the entire folder in scope and no keep rules, expect the following results.

| Test file | Clean restore | Overwrite restore |
| --- | --- | --- |
| Edited `Report.txt` | “January” again | “January” again |
| Deleted `Appendix.txt` | Returns | Returns |
| New `Draft.txt` | Removed | Kept |

To compare both modes, repeat the three changes before each run and select the same initial version. **Only need one file?** [Export a copy first](/docs/guides/history-timeline#one-file) and take the file you need. [Partial backups and keep rules](#3-choose-a-restore-mode) work differently.

<span id="step-1-enter-the-history-page" />
<span id="step-2-understand-the-history-timeline" />
<span id="step-3-select-a-restore-point" />
<span id="1-choose-a-version" />

## 1. Select a historical version

Open history, select the project and source and find Initial version. Check its date, scope and recovery status, then choose Restore. For a cloud archive, prepare the version and its complete dependencies, or use [cloud recovery to a new folder](/docs/guides/cloud-recovery).

<span id="recommended-safety-settings" />
<span id="2-review-the-destination-and-protection" />

## 2. Check the destination and protection

Confirm the path and let programs using the folder finish writing. Encrypted archives require the original password. Minecraft hot restore also coordinates the game state.

![The 1.11.5 confirmation shows the destination, restore scope and what each mode changes.](/img/docs/v1-11-5/restore-1115-en-light-1604.webp)

Read the line about backing up before restore. If it is off and you need the current files, cancel and make a backup first. If enabled, a failed pre-restore backup stops the restore. See [safety snapshots](/docs/guides/safety-snapshots) for branch operations.

## 3. Choose a restore mode

| Mode | File changes |
| --- | --- |
| Clean restore | Restore the target state within the managed boundary and remove extra content there |
| Overwrite restore | Write the backed-up files and keep other current content |
| Partial or restricted legacy backup | Use Overwrite restore, keeping data outside backup coverage |

A restore whitelist preserves current paths during cleanup, while backup files win at matching paths. For an ordinary folder, external tools using KnotLink or the SDK can request [one-time preservation](/docs/guides/filters#restore-preserve-paths).

<span id="step-4-run-the-restore" />
<span id="step-5-verify-the-restore-result" />
<span id="troubleshooting" />
<span id="4-run-and-verify" />

## 4. Run and inspect

Confirm and wait for the task to complete. Open the files and inspect the added, modified and deleted examples. You can load a recovered game world in a copied test instance.

Use the [notification center](/docs/guides/notifications) to review warnings and logs. If recovery is required, [check what was written](/docs/guides/troubleshooting#restore) before retrying.

<span id="next-step" />
<span id="quick-restore-and-branch-operations" />

## Quick Restore and branches

Quick Restore targets the end of your active branch. If the branch has diverged, review both versions first. A source with no active branch can select the most recent recoverable legacy backup. To return to an earlier time, select a specific version in history.

To try alternative approaches, [create, switch or merge branches](/docs/guides/history-branches). Player preservation, restore whitelists and one-time preservation belong to the ordinary Restore workflow.
