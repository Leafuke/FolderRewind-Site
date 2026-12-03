---
sidebar_position: 9
title: Filter Rules
description: "Use MineBackup exclusions and restore preservation rules to decide which world files to archive and which current files to keep during a restore."
---

# Filter Rules

MineBackup primarily uses a **blacklist** for configuration-level backup filtering. Restore has a separate **restore whitelist** for the deletion step of Clean restore. MineBackup does not directly provide FolderRewind’s backup-whitelist mode.

## Backup blacklist

Blacklists apply while scanning and creating an archive. Matching files and directories are excluded from the new archive. Typical candidates include:

- Regenerable caches.
- Runtime logs and temporary files.
- Downloads or build outputs that are not part of the recovery point.

Do not exclude `level.dat`, world data, important configuration, or Smart-chain dependencies merely to reduce size. Start with a small number of explicit rules.

## Rule matching

The source path-rule implementation normalizes case and slash direction and supports:

- File-name matches such as `latest.log`.
- Relative-path or directory-segment matches such as `cache` or `logs/server`.
- Absolute-path matches, with an attempt to remap them when the original root changes.
- ECMAScript regular expressions prefixed with `regex:`, matched case-insensitively.

An invalid regular expression is ignored for compatibility and recorded; saving a rule does not prove that it matches. These rules are not arbitrary 7-Zip command-line arguments, and `*` or `?` should not be assumed to be independent shell-wildcard syntax.

## Keep current files during restore

Restore preservation rules carry matching content from the current world into the prepared result. For example, keep selected map data while restoring the rest of the world to the chosen backup. To extract only selected archived files, use the desktop Custom option. Paths, regions, and player-data preservation selected through game integration apply only to that operation. [Restore methods](./first-restore.md)

## Safe validation workflow

1. Add the rule in a test configuration.
2. Inspect the backup log and archive contents to confirm that important files remain.
3. Use Overwrite or Clean in a copy of the destination and compare the treatment of files outside the archive.
4. Apply the rule to production only after two correct test results.

If a rule is too broad, remove or narrow it instead of hiding the ambiguity under more exceptions.

<span id="restore-whitelist" />
