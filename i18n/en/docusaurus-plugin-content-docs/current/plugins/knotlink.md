---
sidebar_position: 3
title: "KnotLink protocol and integration"
description: "Connect external tools through KnotLink and distinguish parameterized requests, acceptance and final task completion."
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink protocol and integration

Connect external tools through KnotLink and distinguish parameterized requests, acceptance and final task completion.

FolderRewind uses KnotLink Server v3 and parameterized protocol v2. The runtime capability list uses manifestVersion 3.1.0 and specVersion 1.0, generated from core commands and plugin declarations.

**Minecraft in 1.11.5.** Use the write examples only with ordinary folder projects. The Host rejects v2 `BACKUP`, `BACKUP_ALL`, `RESTORE`, `MARK_IMPORTANT` and `AUTO_BACKUP` if `current_save=true`, the sender is `minebackup.mod` or the target belongs to MineRewind. Use [Minecraft integration v3](/docs/guides/minecraft/knotlink-mod).

<span id="do-not-confuse-the-two-version-numbers" />
<span id="wire-format" />

## Format and encoding

Requests start with cmd= and use strict semicolon-separated key/value fields. Percent-encode dynamic values per RFC3986; encode list items individually before joining with commas. Legacy space-separated commands are unsupported. Long operations need from/request_id.

```text
cmd=BACKUP;config_id=demo;folder=Notes;comment=Before%20upgrade;from=panel;request_id=backup-001
status=ok;from=panel;request_id=backup-001;message=Queued
```

<span id="discover-capabilities-before-sending-commands" />

## Discover before invoking

Start with read-only requests. Send each line separately. Check the connection, available commands and project names, then replace `demo` and `Notes` with your project and source. Split response fields at semicolons before percent-decoding their values. Read `func_list` for capabilities. The `data` field from `LIST_VERSIONS` is a JSON array with `version_id`, `file` and `important`.

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_CONFIGS
cmd=LIST_FOLDERS;config_id=demo
cmd=LIST_VERSIONS;config_id=demo;folder=Notes
```

<span id="lifecycle-signals" />
<span id="security-guidance" />

## Lifecycle and semantics

Queries return `status=ok` with their results. For backup and restore, wait for `command_completed` or `command_failed` with the same `request_id` after acknowledgement. Remote restore defaults to Clean. Partial backups always use Overwrite. Specify either `version_id` or `file`. Omitting both requests Quick Restore.

<span id="plugin-integration" />
<span id="related-links" />

## Plugins

MineRewind declares `current_save=true` for eight source commands. It requires one unambiguous active world. Omit `config_id` and `folder` and verify the target with `cmd=LIST_VERSIONS;current_save=true` first.

See the [command reference](/docs/plugins/knotlink-commands), [developer API](/docs/plugins/developing/knotlink-api) and [Minecraft integration](/docs/guides/minecraft/knotlink-mod).
