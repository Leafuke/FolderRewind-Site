---
sidebar_position: 2
title: "Tutorial: the GameRewind plugin"
description: "Use the independent GameRewind example to implement discovery, file policies and commands, and learn identities, Host services and coordination extensions."
reviewed_baseline: "1.11.5-api3.28"
---

# Tutorial: the GameRewind plugin

<span id="tutorial-gamerewind-v3-plugin" />

GameRewind uses public API 3.17 to identify user-provided directories containing `save.dat`, propose configuration drafts, exclude caches and request backups through the Host. It also provides an `EXAMPLE_ECHO` command for integration exercises.

<span id="0-project-initialization" />
<span id="4-plugin-settings" />
<span id="complete-source-code" />
<span id="create-the-main-class-skeleton" />
<span id="create-the-project" />
<span id="write-manifestjson" />

## Complete source

import CodeBlock from '@theme/CodeBlock';
import GameSource from '!!raw-loader!@site/examples/plugins/GameRewind/Plugin.cs';
import GameManifest from '!!raw-loader!@site/examples/plugins/GameRewind/manifest.json?raw';

<CodeBlock language="csharp" title="GameRewind/Plugin.cs">{GameSource}</CodeBlock>
<CodeBlock language="json" title="manifest.json">{GameManifest}</CodeBlock>

import GameSettings from '!!raw-loader!@site/examples/plugins/GameRewind/settings.schema.json?raw';
import GameCommands from '!!raw-loader!@site/examples/plugins/GameRewind/Plugin.Commands.cs';

<CodeBlock language="csharp" title="GameRewind/Plugin.Commands.cs">{GameCommands}</CodeBlock>
<CodeBlock language="json" title="settings.schema.json">{GameSettings}</CodeBlock>

<span id="1-config-type-registration--auto-discovery" />
<span id="auto-discover-save-directories" />
<span id="batch-create-configs" />
<span id="register-config-types" />
<span id="discovery-and-ownership" />
<span id="known-locations-and-selected-roots" />

## Turn directories into drafts

Discovery checks `UserRoots` and returns `ConfigDraft` and `FolderDraft`. The Host assigns source identities and saves projects after confirmation. The attached `IDiscoveryDefinitionCatalog` maps candidates to `example-game`. Aliases and external IDs are empty in this example.

Use `DiscoveryRequest.IncludeKnownLocations` when deciding whether to include machine-known locations. User-selected scans stay within supplied roots. Stable candidate identities support later reconciliation.

<span id="2-backup-hooks-snapshots--filtering" />
<span id="5-hotkeys" />
<span id="6-parameterized-knotlink-commands" />
<span id="filter-unwanted-files" />

## File policy and commands

FilePolicy returns required exclusions, combined with project filters within source scope. The backup command reads an explicit configId and requests the operation through Backups. `EXAMPLE_ECHO` declares its own command and parameters.

Use `IConfigReconciliationCapability` for revision-bound configuration proposals reviewed and committed by the Host.

<span id="3-restore-hooks-preserving-user-data" />
<span id="after-backup-clean-up-the-snapshot" />
<span id="before-backup-create-a-snapshot" />
<span id="hot-backup-and-restore-boundaries" />

<span id="add-game-coordination" />

## Optional extension — add game coordination

To back up a game while it is writing files, implement `IBackupConsistencyCapability` and coordinate a stable source for the lease. For external restore coordination, implement `IRestoreCoordinatorCapability`, prepare the game environment and call the Host continuation once.

Preserve current data such as player state with relative proposals from `IRestoreStagingPreparationCapability`, validated and staged by the Host. Branch switching and merging use their own target semantics. See the [API reference](/docs/plugins/developing/plugin-api) for map and domain merge extensions.

<span id="7-packaging--publishing" />
<span id="next-steps" />
<span id="build-and-test" />

## Build and practice

From the [quick start](/docs/plugins/developing/quick-start) repository root, create a fresh test directory.

```powershell
node scripts/pack-plugin.mjs GameRewind
$demo = Join-Path $env:TEMP ("GameRewind-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path "$demo/cache" -Force | Out-Null
Set-Content "$demo/save.dat" 'level=1'
Set-Content "$demo/scratch.tmp" 'temporary'
Set-Content "$demo/cache/index.txt" 'cached'
Write-Output $demo
```

1. Install `artifacts/examples/GameRewind-1.0.0.frplugin` in Plugin center and enable it. Select the printed path itself. This plugin checks only supplied roots.
2. With `DiscoverSaves` on by default, expect one candidate with one draft from this provider. Turn it off, save and rescan for zero candidates. Turn it on again to create the project. See [settings schemas](/docs/plugins/developing/settings-schema).
3. Back up and inspect the contents. Expect `save.dat` but neither `scratch.tmp` nor `cache/index.txt`. Edit and restore only the practice folder. Check for `level=1`.
4. The `backup` command needs `configId`. The separate [shortcut command](/docs/plugins/developing/hotkey-api) requests backup only when exactly one example project exists.
5. With KnotLink enabled, check `GET_CAPABILITIES` for the example command, then send this read-only request.

```text
cmd=EXAMPLE_ECHO;text=a%3Bb%3Dtest
```

Decode the `message` value once to get `a;b=test`. For more extensions see [capability design](/docs/plugins/developing/capabilities).
