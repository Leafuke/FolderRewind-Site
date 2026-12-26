---
sidebar_position: 5
title: "KnotLink integration and target resolution API"
description: "Declare KnotLink commands, arguments, signals and target resolution, routing remote requests through the same Host operations."
reviewed_baseline: "1.10-api3.17"
---

# KnotLink integration and target resolution API

Declare KnotLink commands, arguments, signals and target resolution, routing remote requests through the same Host operations.

API 3.17 uses IKnotLinkIntegrationCapability with Commands, Signals and ExecuteAsync. Wire protocol v2, Server v3, Plugin API 3.17, funcList manifestVersion3.0.0 and specVersion1.0 are separate version axes.

<span id="declare-runtime-capabilities" />
<span id="handler-result" />
<span id="knotlinkcommandrequest" />
<span id="minimal-handler-example" />
<span id="parameterized-command-handler" />

## Custom commands

KnotLinkCommandDescriptor includes Command, FunctionName, Arguments, Returns and RequiredArguments. Argument descriptors include input/default/options; signal descriptors expose fields. Metadata must match execution so the Host can generate capabilities.

GameRewind EXAMPLE_ECHO returns data in PluginCommandResult; the Host encodes the v2 response. Do not duplicate raw parsing or accept legacy space-separated commands.

<span id="how-minerewind-extends-v2" />

## Semantic selectors

IKnotLinkTargetResolver extends the integration capability and resolves stable ConfigId/FolderId or diagnostics. Do not register it separately. The Host executes the same core command and validation after resolution, without a second operation implementation.

MineRewind matches current_save=true for seven variants: BACKUP, LIST_BACKUPS, RESTORE, AUTO_BACKUP, STOP_AUTO_BACKUP, MARK_IMPORTANT and GET_IMPORTANCE. Discovery names are unique, wire cmd stays unchanged, and operation arguments come from KnotLinkCoreCommands.

<span id="design-checklist" />
<span id="related-links" />

## Services and verification

Declare KnotLink for events and BackupRequest or RestoreRequest for operations. Preserve an explicit player-preservation false value. Return Blocked with diagnostics when a service lacks the requested restore option.

Query GET_CAPABILITIES first. status=ok may mean a long task was accepted; completion requires correlated signals. Runtime capabilities are authoritative for available commands, arguments and signals.
