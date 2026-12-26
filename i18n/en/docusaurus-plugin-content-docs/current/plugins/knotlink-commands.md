---
sidebar_position: 4
title: "KnotLink command reference"
description: "Look up KnotLink commands, parameters and signals, using the runtime capability manifest to verify backup, restore and protection requests."
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink command reference

Use the [core commands](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Abstractions/KnotLinkCoreCommands.cs) for FolderRewind 1.11.5 to identify the version first. The backup, restore and pin examples are separate operations. Run only the operation you intend.

**Minecraft in 1.11.5.** Use the write examples only with ordinary folder projects. The Host rejects v2 `BACKUP`, `BACKUP_ALL`, `RESTORE`, `MARK_IMPORTANT` and `AUTO_BACKUP` if `current_save=true`, the sender is `minebackup.mod` or the target belongs to MineRewind. Use [Minecraft integration v3](/docs/guides/minecraft/knotlink-mod).

<span id="common-format" />
<span id="connection-and-discovery" />
<span id="configuration-and-history-queries" />

## Queries and shared targets

Start with read-only requests. Send each line separately. Check the connection, available commands and project names, then replace `demo` and `Notes` with your project and source. Split response fields at semicolons before percent-decoding their values. Read `func_list` for capabilities. The `data` field from `LIST_VERSIONS` is a JSON array with `version_id`, `file` and `important`.

```text
cmd=PING
cmd=GET_CAPABILITIES
cmd=LIST_CONFIGS
cmd=LIST_FOLDERS;config_id=demo
cmd=LIST_VERSIONS;config_id=demo;folder=Notes
```

See the [wire format](/docs/plugins/knotlink) and check the returned `func_list`. The current manifest uses `manifestVersion=3.1.0` and `specVersion=1.0` with parameterized protocol v2.

| Command | Target/result |
|---|---|
| PING | message |
| GET_CAPABILITIES | content_type, encoding, manifest_version, func_list |
| LIST_CONFIGS, GET_STATUS | data |
| LIST_FOLDERS, GET_CONFIG | config_id, returns data |
| `LIST_BACKUPS` | `config_id` and `folder` return file selectors, including `frv_` virtual names |
| `LIST_VERSIONS` | Logical versions for the same source. Prefer stable `version_id` values |

config_id accepts stable ID/name/zero-based index. folder accepts stable ID/name/path/zero-based index. Prefer stable IDs in long-lived scripts. BACKUP, BACKUP_ALL, RESTORE, AUTO_BACKUP, STOP_AUTO_BACKUP, MARK_IMPORTANT and GET_IMPORTANCE require from/request_id.

<span id="backup" />
<span id="backup_all" />
<span id="backup-and-restore" />
<span id="periodic-backup-control" />

## Backup options

`BACKUP` targets one folder. `BACKUP_ALL` targets a project and rejects `folder`. `AUTO_BACKUP` binds one folder and requires an integer `interval_minutes` of at least 1. All three support these options.

| Field | Meaning |
|---|---|
| comment | Per-operation comment |
| backup_mode | full/smart; omission inherits local mode |
| compression_method | LZMA2/Deflate/BZip2/zstd |
| compression_level | Valid integer; omission inherits |
| backup_blacklist | Append/deduplicate local rules; empty does not clear |
| backup_whitelist | Append/deduplicate; nonempty selects whitelist mode |
| backup_scope | Per-operation override; full/all/default/none disables local plugin scope |
| scope_dimensions | overworld/nether/end and supported aliases |
| scope_areas | Block-coordinate rectangles x1,z1,x2,z2, one per line; selected-regions required |

Overrides do not persist and cannot expand source boundaries. STOP_AUTO_BACKUP stops the folder's remote periodic job.

```text
cmd=BACKUP;config_id=demo;folder=Notes;backup_mode=smart;from=panel;request_id=backup-001
```

## RESTORE

For example, decoding `data` from `LIST_VERSIONS` might give this result.

```json
[{"version_id":"982e53a5329941cdb8b83decf453ed94","file":"example.7z","important":"false"}]
```

Verify the source, filename and ID from your query. This request writes to the destination. Clean can remove files absent from the backup. Protect your current files, test in a practice directory and substitute the ID you selected above.

```text
cmd=RESTORE;config_id=demo;folder=Notes;version_id=982e53a5329941cdb8b83decf453ed94;from=panel;request_id=restore-by-id-001
```

| Field | Meaning |
|---|---|
| `version_id` | Nonempty GUID from `LIST_VERSIONS`. Mutually exclusive with `file` |
| `file` | Unambiguous legacy name or `frv_` virtual name. Percent-encode the value |
| mode | clean/overwrite; default clean |
| restore_whitelist | Append local rules; Clean retains current matches unless archive supplies the same path |
| restore_preserve_paths | One-shot relative files/directories; comma-separated, trailing / for directories; current content/deletions win within the source boundary |
| `preserve_player_data` | For Minecraft omit to inherit, or override once with `true` or `false` |

### Quick Restore

Omit both `version_id` and `file` to select the unique active branch tip matching this workspace. With no active branch, Quick Restore can select the latest recoverable legacy backup. Divergence, a stale anchor or an unavailable target blocks the operation. An exact match returns `NoChanges`. Partial backups always use Overwrite. Choose just one of these write operations.

```text
cmd=RESTORE;config_id=demo;folder=Notes;from=panel;request_id=restore-001
```

To preserve the current state of `data/local.dat` and `datapacks/`, use this request instead.

```text
cmd=RESTORE;config_id=demo;folder=Notes;restore_preserve_paths=data%2Flocal.dat,datapacks%2F;from=panel;request_id=restore-003
```

The manifest includes `preserve_player_data` for Minecraft. For game worlds, use integration v3 as described in [hot restore](/docs/guides/minecraft/hot-restore).

<span id="mark_important" />

## Importance and current-world selectors

MineRewind declares `current_save=true` for eight commands. The v2 restrictions above still apply at execution. To query a single active world, use `cmd=LIST_VERSIONS;current_save=true` without `config_id` or `folder`.

`BACKUP`, `LIST_BACKUPS`, `LIST_VERSIONS`, `RESTORE`, `AUTO_BACKUP`, `STOP_AUTO_BACKUP`, `MARK_IMPORTANT`, `GET_IMPORTANCE`

For both pin commands supply exactly one of `version_id` and `file`. `GET_IMPORTANCE` returns `version_id`, `file` and `important`. A pin says nothing about restore readiness. `MARK_IMPORTANT` defaults to `true`. Pass `important=false` to unpin.

```text
cmd=GET_IMPORTANCE;config_id=demo;folder=Notes;version_id=982e53a5329941cdb8b83decf453ed94;from=panel;request_id=importance-001
```

<span id="signals" />
<span id="command-lifecycle" />
<span id="response-status" />

## Responses and signals

`status=error` indicates failure. For long-running requests `status=ok` acknowledges acceptance. Subscribe before sending, give each request a new `request_id` and match its `event` values by ID.

- `command_accepted` acknowledges receipt. Wait for a final result before treating a backup or restore as complete.
- `command_started` and `command_progress` track execution.
- On `command_completed` inspect `result` and, for a protected backup, `file` and `important` when present.
- On `command_failed` or `command_error` inspect `reason`, `error` and the task log. If signals are lost or the game fails to rejoin, check history and actual files before retrying a restore.

<span id="create-protected-backups-and-query-importance" />

## Create a protected backup

`BACKUP` accepts `protect=true` to atomically protect a complete, unfiltered single-source version. Unchanged data reuses and protects its existing version. Partial or filtered captures are rejected. `BACKUP_ALL` and `AUTO_BACKUP` do not accept this option.

```text
cmd=BACKUP;config_id=demo;folder=Notes;protect=true;from=panel;request_id=protected-001
```

<span id="related-links" />

## Related guides

[Current world integration](/docs/guides/minecraft/knotlink-mod) · [Plugin integration](/docs/plugins/developing/knotlink-api)
