---
sidebar_position: 3
title: Use AI to Generate a Configuration
description: "Use redacted excerpts to edit MineBackup 1.17.0 manifests or diagnose errors, then validate the changes and preview a restore locally."
reviewed_baseline: "minebackup-1.17.0"
---

# Use AI to Generate a Configuration

Start with a template from MineBackup 1.17.0’s `profile init`. An assistant can explain a field, draft a change or interpret an error. Check every change locally.

:::caution[Make a redacted copy before sharing]

Keep the original manifest, commands and diagnostic output on your computer. Copy only the fields needed to answer the question. Remove passwords, tokens, private keys, remote locations, account names, command arguments and personal details. Even a `doctor` report without passwords contains full paths. See [how to prepare a diagnostic sample](../logging-and-diagnostics.md).

For example, replace the saves folder with `/example/saves`, the world with `world` and the backup folder with `/example/backups`. Use the same alias everywhere a value appears. Preserve parent folders and relative paths. Keep the mapping to real values private.
:::

## Three ways to use an AI assistant

Use the first prompt to edit a template, the second to learn how to set up one world or the third to troubleshoot. All paths and names below are examples.
## Prompt 1 — Recommended: edit an official template

Run this command locally. Choose a different output name if the file already exists.

```bash
minebackup-cli --json profile init --output server.json
```

Copy only the fields you want to change. For example, to keep 14 versions, ask the following.

```text
Help me change retention in a MineBackup 1.17.0 manifest (schemaVersion 1).
I am sharing redacted fields only. Keep the aliases. Do not ask for real paths,
credentials, a full manifest or raw logs.
Here is part of one configuration: {"retention":{"keepCount":7}}
I want to keep 14 versions. Return only the replacement JSON fragment and
explain how to preview the diff locally. Keep other fields and IDs unchanged.
Do not suggest deletion, pruning or a real restore.
```
## Prompt 2 — Generate a Manifest from scratch

Read the [one-world example](./profile-manifest.md#one-world) first. Compare the draft with your local template and copy across only the changes you need.

```text
Draft a one-world example for MineBackup 1.17.0, schemaVersion 1.
Use only redacted aliases. Never ask for real paths, passwords, full manifests or raw output.
Use /example/saves for saveRoot, world as a relative path and /example/backups for backupRoot.
Use Full backups, retain 14 versions, enable backup before restore, keep session.lock
and leave cloud sync off. Explain how the world belongs to the configuration.
Give new objects distinct example UUIDs (v4). Ask about missing settings before guessing.
Leave out external process steps, deletions and real restores. Scheduling belongs to the OS.
List fields to fill in locally and include read-only checks.
```
## Prompt 3 — Audit and repair an existing Manifest

If `doctor` finds the folder but a restore preview is blocked, share only the relevant world status.

```text
Help me understand a blocked restore preview in MineBackup 1.17.0.
I am sharing redacted fields only. Keep aliases and do not ask for real paths,
full manifests, credentials or raw output.
Command: doctor. Target: test world named world.
World excerpt: {"relativePath":"world","exists":true,"occupied":true,"coldRestoreReady":false}
Separate the evidence from guesses. Give local checks and explain when to stop.
Do not bypass occupancy checks, delete files, enable networking or perform a real restore.
```

## Minimum checks after using AI

1. Work on a local copy of the original manifest. Restore real paths, names and references locally. Keep existing IDs, check new UUIDs for uniqueness and look for unexpected commands, uploads or deletions.
2. Follow the [manifest guide](./profile-manifest.md) to run `profile validate`, `profile diff` and `profile apply --dry-run`. Stop at any unexpected change. Leave out `--prune` during initial setup.
3. Once satisfied, run `profile apply` and `doctor`. Follow the [first backup guide](./quick-start.md) with a closed test world. Verify and preview the same archive. Leave out `--confirm`.
4. If a problem remains, inspect the exit code and logs locally. Prepare a new redacted excerpt before asking for more help.
