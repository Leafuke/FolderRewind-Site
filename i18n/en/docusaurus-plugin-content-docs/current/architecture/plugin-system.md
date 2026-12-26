---
sidebar_position: 6
title: "Plugin System v3 architecture"
description: "Trace plugins from static validation through activation, committed capabilities, invocation, draining and recovery, including maps, merging and artifacts."
reviewed_baseline: "1.11.5-api3.28"
---

# Plugin System v3 architecture

<span id="layout-and-isolation" />
<span id="static-packages-and-sessions" />

## Installation and activation

The public SDK supplies BCL-only Abstractions, with API 3.x sharing assembly identity `3.0.0.0`. The manifest declares kinds, API, capabilities, services, settings, artifacts and merge policies.

Installation checks paths, limits, settings and PE metadata. Enabling reads activation snapshots and registers capabilities. The Host validates and atomically commits state before exposing an Active session.

<span id="backup-and-restore-extensions" />
<span id="interface-map" />
<span id="knotlink-subsystem" />
<span id="ownership" />

## Routing and ownership

Kind owners supply runtime domain capabilities. Discovery returns drafts; Reconciliation returns revision-bound proposals. The Host owns configuration commits, history, retention, cloud, encryption, integrity and destination changes.

Artifact transforms propose new graph nodes; materializers write isolated workspaces. SpatialPreview, SpatialComparison and SpatialScopeSelection handle read-only inputs and scope parameters. MergeProvider analyzes and builds; the Host persists plans and decisions and applies the result.

<span id="lifecycle" />
<span id="related-links" />
<span id="trust-and-cancellation" />

## Lifecycle and recovery

Invocations hold capability leases and observe operation and lifetime cancellation. Disabling revokes routes, cancels and drains work, then runs bounded Deactivate. Resources retained for restart are reported as RequiresRestart.

Versioned installations keep known-good payloads and transaction journals for interrupted-operation recovery. Safe Mode retains enabled choices while pausing execution.

Plugins run with current-user process permissions. AssemblyLoadContext isolates dependencies. The Catalog binds official artifacts and declarations, while manifest requests and Host gates control formal services.

See all 23 capabilities in the [API reference](/docs/plugins/developing/plugin-api) and package details in [packaging](/docs/plugins/developing/packaging).

## Check the lifecycle in Plugin center

| Visible stage | Owner and checkpoint |
| --- | --- |
| Installed, disabled | `PluginStorePageViewModel` calls the installation service. Runtime checks manifest, settings and entry metadata statically. No capabilities are callable yet. |
| Enable switch on | `PluginV3PackageService.SetEnabledAsync` requests activation. Runtime checks registrations, declarations and state changes. Calls require `Active`. |
| Failed to load | Check API, architecture, package identity and logs under **Technical details**. The switch records intent only. |
| Disable or restart prompt | Runtime drains calls and the Host refreshes the UI. Restart if prompted and recheck state. Leave loaded DLLs in place. |

Use [TextRewind tools](/docs/plugins/textrewind) to verify enable and disable behavior in [Plugin center](/docs/plugins/using-plugins).
