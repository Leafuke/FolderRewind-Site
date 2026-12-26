---
sidebar_position: 14
title: Cloud Archive
description: Use rclone to synchronize history, archives, and portable configuration data in MineBackup
reviewed_baseline: "minebackup-1.17.0"
---

# Cloud Archive

Suppose you want to recover last night's world on another computer. Back it up locally with MineBackup, then use rclone through the application to upload the archive and its history. On the other computer, read the history to find last night's entry, then download and verify the files it needs.

## Prerequisites

1. Complete a local backup-and-restore loop first.
2. Prepare a usable rclone path, remote path, and working directory.
3. Confirm that the remote account is configured in rclone.
4. Enable cloud synchronization in Settings.

rclone is not shipped with MineBackup. After confirmation, Settings can download a pinned managed rclone and validate its SHA-256 and `rclone version` before and after installation. MineBackup does not copy, parse, or upload the user’s rclone credential file.

## Two synchronization modes

| Mode | Content | Suitable for |
| --- | --- | --- |
| History only | History and state information used to analyze a profile | Rebuilding a history index on another machine |
| History + archives | History, archive files, and related metadata | Restoring a complete backup chain off-site |

Settings also control:

- Whether history is synchronized after an upload.
- Whether a missing archive is downloaded automatically before restore.
- Command timeout (the default model is 600 seconds) and retry count.
- The cloud working directory and last exit status.

## Configure the remote

For the target configuration, set:

- The rclone executable, or use the managed installation.
- The remote path.
- The cloud command working directory.
- Synchronization mode, timeout, and retry policy.

Remote paths are built from safe configuration and world path segments. Do not paste local credentials, access tokens, or the complete rclone configuration into ordinary task commands or history comments.

<span id="per-item-history-actions" />

## Upload a backup from the game

Configure cloud sync on the computer hosting the world. In game, run `/mb status` to check the selected project. Open `/mb cloud upload` and choose the backup by its time and comment. When the backend accepts the request, use the domain and operation number in the chat message with `/mb cloud status <domain> <operation>`. Once it finishes, run `/mb cloud sync-history` on the other computer in a session bound to the same configuration to retrieve the records. To restore an incremental backup, download the archives it depends on as well.

## Restore a cloud-only version

After local cleanup reclaims an uploaded archive, history keeps its cloud location. Configure the original remote on the desktop, then download the archive or enable automatic download before restore. A Smart version needs its Full baseline, dependent increments, and metadata. Pulling cloud history on another machine retrieves the index. Fetch the files for the chosen version before restoring. CLI cold restore requires a complete local chain.

## Portable configuration exchange

`portable-config.json` exchanges an explicit field whitelist and merges by stable `ConfigId`. It can contain the configuration name, logical world definitions, compression/backup/retention policy, blacklists, and portable cloud policy.

It does not upload or overwrite:

- Local save, backup, and snapshot paths.
- Compression, rclone, and font paths.
- Credentials, commands, scripts, and automation tasks.
- Special Config, legacy Service Mode fields, or run results.

A configuration added from the cloud is **Pending Local Binding**. Bind local paths and tools before allowing destructive or automated operations.

## Troubleshooting

- Cloud buttons are disabled: check that the configuration is enabled, the archive exists, and rclone is executable.
- History imports but archive download fails: check remote mapping, working directory, and permissions.
- Metadata is partially synchronized: complete the sync and verify the Smart chain before deleting the local baseline.
- Timeouts or exhausted retries: keep the local archive and inspect the log exit code and remote error.

If local history shows the new file but the remote refuses an upload, verify and retain the local archive. Check rclone permissions under the account running the task, retry the upload and confirm the remote entry. The CLI may return `partial_success` (10). If downloads still fail, locate the failing stage in the [diagnostic log](./logging-and-diagnostics.md). On another computer, also check the [archives and metadata](./data-and-migration.md#transfer).

For the first rollout, rehearse local Full → upload → cloud analysis/download → local restore. Only connect cloud synchronization to automation after this succeeds.
