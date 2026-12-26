---
sidebar_position: 3
title: "Command and hotkey API"
description: "Declare plugin commands and default hotkeys, execute typed arguments and handle cancellation, conflicts and persisted overrides."
reviewed_baseline: "1.11.5-api3.28"
---

# Command and hotkey API

Declare plugin commands and default hotkeys, execute typed arguments and handle cancellation, conflicts and persisted overrides.

Supply an ID, name and argument schema through `IPluginCommandCapability`. Only descriptors with a `DefaultHotkey` register a shortcut. The Host persists bindings and dispatches shortcuts with an empty argument dictionary.

<span id="interface" />
<span id="key-fields" />

## Description and execution

[GameRewind](/docs/plugins/developing/tutorial) requires `configId` for `backup`. The in-app shortcut `Ctrl+Shift+F8` invokes a separate `backup-single` command that uses `configQuery` to find projects of its own kind. The manifest also requests `backupRequest` and `logging`.

import CodeBlock from '@theme/CodeBlock';
import GameCommands from '!!raw-loader!@site/examples/plugins/GameRewind/Plugin.Commands.cs';

<CodeBlock language="csharp" title="GameRewind/Plugin.Commands.cs">{GameCommands}</CodeBlock>

Test with zero, two and one GameRewind projects. The first two cases return `Blocked` with `example.no_project` or `example.multiple_projects` before requesting a backup. A single project triggers an actual backup. Check its sources in history. The linked token passes cancellation and plugin shutdown to both services.

<span id="practical-advice" />

## Global versus in-app

IsGlobalHotkey=true registers globally; false dispatches within the app. Users can change defaults. Inspect registration diagnostics for collisions; do not assume later plugins override earlier bindings.

<span id="related-links" />

## MineRewind and verification

MineRewind defaults to Alt+Ctrl+S backup and Alt+Ctrl+Z Quick Restore of the active world, detected via session.lock. Quick Restore resolves the Host active branch, not the newest timestamp archive.

Exercise bindings, missing/multiple targets, cancellation, removed routing after Disable and duplicate invocations. Never block the UI synchronously; respect operation cancellation and plugin lifetime.
