---
sidebar_position: 19
title: MineBackup FAQ
description: Product boundaries, backup, restore, migration, and integration answers for MineBackup
---

# MineBackup FAQ

## How does MineBackup relate to FolderRewind?

MineBackup is the first-generation archive time machine in the FolderRewind ecosystem. It keeps its own profile, Smart chain, KnotLink integration, and cross-platform boundaries. The general FolderRewind documentation is not a MineBackup capability reference; this section and [First-generation overview](/en/docs/guides/minebackup-v1/overview) follow MineBackup source behavior.

<span id="which-platforms-does-1162-support" />

## Which systems have packages?

The desktop app is packaged for Windows x64, Linux x86_64 and Apple Silicon macOS. Windows and Linux also have standalone CLI packages. See [platform support](./platform-support.md) for minimum OS requirements and package types.

<span id="can-i-still-install-or-start-service-mode" />

## Can the old service run scheduled backups?

Use Windows Task Scheduler or a systemd timer to call `minebackup-cli job run`. Windows Service Mode is retired. You can [recreate a legacy Special Config as a job](./special-mode.md).

## Can MineBackup run without starting the GUI at all?

Yes. `minebackup-cli` is the headless entry point and can run profiles, doctor, backup, history, verify, restore, Jobs, and `serve` without the GUI. Start a new server with the [CLI overview](/en/docs/guides/minebackup-v1/cli/overview) and [quick start](/en/docs/guides/minebackup-v1/cli/quick-start), following the documented validation chain.

## Do the CLI and GUI share backup history?

Yes. Both use the same core, profile, and HistoryRepository, so a single profile exposes the same configuration, Jobs, history, and archive associations. A profile still has only one owner at a time: the CLI returns `profile_busy` while the GUI owns it, and vice versa. Use a separate server profile and close the GUI before migration.

## Is `serve` the old Windows Service Mode?

No. `serve` is an optional cross-platform headless runtime that holds one profile through local IPC and can keep KnotLink available. It does not install a Windows service or revive deprecated `--service`. Legacy Service Mode only supports inspecting and safely removing an existing validated service; see [Legacy Windows service cleanup](/en/docs/guides/minebackup-v1/service-mode) and [Serve runtime](/en/docs/guides/minebackup-v1/cli/serve).

## Why does a Job have no timer setting?

A Job describes what to execute—backup targets, steps, and ordering—while a systemd timer or Windows Task Scheduler describes when to execute it. The same Job can therefore be run manually, once, or under a platform scheduling policy. See [CLI Jobs](/en/docs/guides/minebackup-v1/cli/jobs), [Linux systemd](/en/docs/guides/minebackup-v1/cli/linux-systemd), and [Windows Task Scheduler](/en/docs/guides/minebackup-v1/cli/windows-task-scheduler).

## Can AI generate a Manifest for me?

Yes, as an optional configuration assistant—not as the validator or source of truth. Never provide passwords, tokens, rclone secrets, private keys, or complete internal paths to a model. After generation, require `profile validate`, `profile diff`, `profile apply --dry-run`, `profile apply`, and `doctor` to confirm the result. See [AI-assisted configuration](/en/docs/guides/minebackup-v1/cli/ai-assisted-config) for the safety warning and reusable prompts.

## Which mode should I use for the first backup?

Start with a Full backup and restore it on a test world before enabling Smart.

<span id="what-if-the-full-baseline-for-smart-was-deleted" />

## What if a Smart backup is missing its baseline?

Recover the original Full, dependent Smart archives and metadata from your backup disk or cloud remote, then verify the selected version. A new Full can start a chain for future backups. [Check and clean up a chain](./backup-modes.md)

<span id="which-restore-method-should-i-choose" />

## Which restore method should I use?

Use Clean for the archived state or Overwrite to retain extra current files. Both prepare the result before replacing the idle world. Read [your first restore](./first-restore.md) before using a Partial archive.

<span id="are-hot-backup-and-hot-restore-guaranteed" />

## How can I check a coordinated backup?

Use `/mb status` in game to check the binding, make a backup with a note, and find its entry in history. If the receipt reports a degraded capture, failure, or uncertain outcome, check the log. [Test the game link](./knotlink-integration.md)

## Where are configuration and history stored?

MineBackup uses a separate profile: the current configuration is `<profile>/config/config.ini`, history is `<profile>/data/history.json`, and logs are under `<profile>/logs` or the platform’s standard log location. Archive files are still controlled by each configuration’s `backupPath` and do not have to be beside the profile. See [Profiles and migration](/en/docs/guides/minebackup-v1/data-and-migration).

## How can I start over safely?

Do not delete one legacy configuration file or remove the active profile while MineBackup is running. Close MineBackup, copy the profile, history, and archive inventory that must be retained, and use a new absolute `--data-dir` for an isolated experiment. A profile reset does not automatically delete archives under `backupPath`, but it can disconnect their history, so make a backup first.

## Why can’t I back up immediately after importing from the cloud?

Cloud `portable-config.json` contains only an explicit portable whitelist. It excludes local world paths, archive paths, tool paths, credentials, commands, scripts, and automation. An imported configuration remains pending until you bind local `saveRoot`, world entries, `backupPath`, and optional `snapshotPath`. See [Cloud archive](/en/docs/guides/minebackup-v1/cloud-archive).

## Is rclone bundled, and are credentials synchronized?

rclone is not bundled with MineBackup. The managed installer obtains the release-pinned version from the official source only after user confirmation and version/SHA-256 verification. MineBackup does not copy, parse, or upload the user’s rclone credential file; the user remains responsible for remote permissions.

<span id="which-knotlink-versions-are-required" />

## Which component links the game?

Use a mod that supports Minecraft interop v3 for your loader, or the companion plugin on Spigot/Paper. Run KnotLinkService and the backup application on the machine hosting the world. [Install and bind](./knotlink-integration.md)

<span id="will-migration-delete-my-old-data" />

## What if an old profile fails to open?

Keep the original profile and archives and follow the [legacy upgrade procedure](./data-and-migration.md#upgrade). Resolve outstanding entries in the migration report before reopening the converted profile.

## Why can’t I find files such as `auto_log.txt`?

The current release uses `minebackup.log`, the Log panel, and **Export Diagnostics**. Legacy log files are no longer written, migrated, or deleted. Diagnostic export redacts known paths and URL-sensitive values, but review it manually before sharing. See [Logging and diagnostics](/en/docs/guides/minebackup-v1/logging-and-diagnostics).

## When should I create a new configuration?

Create one when the world or archive path has changed, a Smart chain cannot be made safe, filters have become difficult to explain, or you need to test a different compression/cloud setup. A new configuration has its own stable `ConfigId` and history association. Do not create one blindly to bypass migration or permission errors; preserve the original profile and diagnostics first.

<span id="where-is-the-english-documentation" />

## How do I switch the guide language?

Use the language menu at the top of the page to open the corresponding guide in the other language.
