---
title: "Troubleshoot startup, backup and restore failures"
description: "Identify the last successful step, recover a configuration, handle missing archives or interrupted writes and share a useful diagnostic report."
reviewed_baseline: "1.11.5-api3.28"
---

# Troubleshoot startup, backup and restore failures

Keep the current files, backup storage and logs. Use the bell to find the task by time. Check the project, source and last completed step. Notifications cover the current session only. After restarting, check logs and History. Avoid repeating a restore, merge or cleanup while its outcome is unclear.

## Recovery center opens at startup {/* #startup */}

If the app cannot load its configuration safely, it pauses automatic tasks. The recovery center handles project settings. To recover a deleted document, use History.

1. Record the diagnostic code and configuration location. Use the export option to save a separate copy of the original file. Keep existing archives.
2. If the file was busy or a drive was disconnected, fix that first and retry loading the configuration.
3. If it still fails, check the dates of the recovery copies and restore one from before the problem. Restart when prompted. Check projects, source paths and backup locations before re-enabling automation.
4. If you cannot identify a good copy, keep the existing files and [ask for help](#report) before resetting. If no window opens, record the installation channel and Windows version and preserve the [app data folder](/docs/getting-started/installation#data-directories-and-channels).

## No new backup appeared {/* #backup */}

- **No task.** Keep the app running. Check the project switch, trigger time, selected sources and [automatic stopping after unchanged runs](/docs/guides/automation#stopped).
- **No changes.** Check that your edits fall within the [effective scope](/docs/guides/filters). Skipping unchanged files may let the task reuse an existing version.
- **Some sources failed.** In Manager, check the path, read access and filters for each affected source. Check that backup storage is writable and has space. Retry the failed sources individually.
- **Local backup succeeded but upload failed.** Confirm the local version in History, then [check the cloud connection](/docs/guides/cloud-archive). Retry just the failed step.

## Restore failed or recovery is required {/* #restore */}

| What you see | What to do first | When to continue |
| --- | --- | --- |
| Missing archive or dependency | Check version details. Reconnect the drive or [check the cloud copy](/docs/guides/cloud-recovery#issues). | Once the version is ready, [export it to a new folder](/docs/guides/history-timeline#one-file) to test it. |
| Wrong password or missing plugin | Find the [original password](/docs/guides/encryption) and enable the plugin that reads this format. | Check the files in a separate folder before writing back. |
| Files in use | Let the program save and exit. For games, follow the [integration workflow](/docs/guides/minecraft/hot-restore). | The task has ended, the folder is available and no recovery is pending. |
| Changes were committed or written but recovery is still required | Keep the operation ID and files in place. Leave temporary files alone. If History offers **Retry recovery**, read the diagnostic and use it to resume the original operation. | The warning has cleared and the files agree with the recorded result. |
| Files restored but the game did not reopen | Keep the restore result. Check game startup and rejoin messages separately. | Reopen the game once the original operation is complete and it is safe to load the world. Do not repeat the restore. |

## Before reporting a problem {/* #report */}

Keep original logs locally. Share only the app version, installation channel, Windows version, reproduction steps, expected result, actual message and a redacted log excerpt. Replace each path consistently, for example with “source A” or “backup drive B”. Remove accounts, credentials and personal filenames. Keep raw configuration, full logs, transfer packages and private files out of public posts.

Use [Discussions](https://github.com/Leafuke/FolderRewind/discussions) for questions or [Issues](https://github.com/Leafuke/FolderRewind/issues) for reproducible errors.
