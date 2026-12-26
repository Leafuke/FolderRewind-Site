---
sidebar_position: 5
title: "KnotLink integration and target resolution API"
description: "Declare KnotLink commands, arguments, signals and target resolution, routing remote requests through the same Host operations."
reviewed_baseline: "1.11.5-api3.28"
---

# KnotLink integration and target resolution API

Declare KnotLink commands, arguments, signals and target resolution, routing remote requests through the same Host operations.

FolderRewind 1.11.5 exposes `Commands`, `Signals` and `ExecuteAsync` through `IKnotLinkIntegrationCapability` in Plugin API 3.28. KnotLink Server v3, parameterized protocol v2, runtime `manifestVersion=3.1.0`, `specVersion=1.0` and Minecraft integration v3 have independent versions.

<span id="declare-runtime-capabilities" />
<span id="handler-result" />
<span id="knotlinkcommandrequest" />
<span id="minimal-handler-example" />
<span id="parameterized-command-handler" />

## Custom commands

KnotLinkCommandDescriptor includes Command, FunctionName, Arguments, Returns and RequiredArguments. Argument descriptors include input/default/options; signal descriptors expose fields. Metadata must match execution so the Host can generate capabilities.

GameRewind EXAMPLE_ECHO returns `message` in `PluginCommandResult`; the Host encodes the v2 response. Do not duplicate raw parsing or accept legacy space-separated commands.

<span id="how-minerewind-extends-v2" />

## Semantic selectors

IKnotLinkTargetResolver extends the integration capability and resolves stable ConfigId/FolderId or diagnostics. Do not register it separately. The Host executes the same core command and validation after resolution, without a second operation implementation.

MineRewind declares `current_save=true` for [eight commands](/docs/plugins/knotlink-commands). Test a read-only query with `LIST_VERSIONS`. Before resolving targets, 1.11.5 [rejects](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind/Services/KnotLink/KnotLinkService.Commands.cs#L57-L65) Minecraft-related v2 `BACKUP`, `BACKUP_ALL`, `RESTORE`, `AUTO_BACKUP` and `MARK_IMPORTANT` requests. Use [Minecraft integration v3](/docs/guides/minecraft/knotlink-mod).

<span id="design-checklist" />
<span id="related-links" />

## Services and verification

Declare KnotLink for events and BackupRequest or RestoreRequest for operations. Preserve an explicit player-preservation false value. Return Blocked with diagnostics when a service lacks the requested restore option.

Discover commands with `GET_CAPABILITIES`. For ordinary projects prefer `version_id` from `LIST_VERSIONS` over `file`. Never send both. Omit both only for Quick Restore. After a long operation returns `status=ok`, match `command_completed` or `command_failed` using the same `request_id`.
