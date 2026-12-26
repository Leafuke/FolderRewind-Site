---
sidebar_position: 4
title: "Encrypted backups and passwords"
description: "Set an encryption password, understand Windows-local password storage, prepare passwords and complete archives for migration and test recovery."
reviewed_baseline: "1.11.5-api3.28"
---

# Encrypted backups and passwords

:::warning[What the password covers]
The project password protects encrypted backup archives. For off-device storage, [upload a backup version](/docs/guides/cloud-archive). **Upload current folder** sends original files, even if the app asks for the project password. Anyone who can read that cloud directory can open them. A [folder copy](/docs/guides/backup-modes#folder-copy) also stores ordinary files. [Check what an upload will replace](/docs/guides/cloud-archive#current-folder).
:::

<span id="encryption-and-recovery-material" />

Encryption suits backups stored on external disks or in the cloud. After creating an encrypted project, make a backup and test a restore before using it for important files.

<span id="best-for" />
<span id="create-an-encrypted-config" />
<span id="recommended-strategy-combinations" />

## Create an encrypted project

Choose encryption during project creation, set a password and review source and backup locations. The project keeps that password after creation, so store it separately in a reliable place.

<span id="storage-and-security-notes" />
<span id="local-passwords-and-another-device" />

## Local use and migration

The app protects local password material with Windows user-scoped DPAPI. The same user on the same device can use saved material. Prepare the original password separately before moving to another device or account, along with complete archives and incremental dependencies.

Configuration exports carry project settings. Keep encryption passwords in your chosen password manager. Recovering encrypted content requires the original password.

<span id="faq" />
<span id="related-links" />
<span id="restore-behavior" />
<span id="what-if-i-forget-the-password" />
<span id="why-does-restore-fail-after-importing-config" />
<span id="restore-an-encrypted-version" />
<span id="troubleshooting" />

## Restore and check

Enter the password when prompted. The app extracts and verifies content before changing the destination. Check a test-folder restore before enabling automation or cloud uploads.

Plugin materializers may read decrypted content, so choose trusted plugins for the task. If recovery fails, check the password, archive locations and dependency chain separately, keep original copies and read the operation log.
