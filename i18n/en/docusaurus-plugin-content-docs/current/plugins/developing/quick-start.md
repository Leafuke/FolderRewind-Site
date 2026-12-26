---
sidebar_position: 1
title: "Plugin development quick start"
description: "Create an independent plugin with public SDK 3.17.0, implement its lifecycle and manifest, build a .frplugin and verify installation and activation."
reviewed_baseline: "1.11.5-api3.28"
---

# Plugin development quick start

Start with a minimal lifecycle plugin. Build, package and install it first, then add the capabilities you need.

<span id="create-the-project" />
<span id="prerequisites" />
<span id="create-an-independent-library" />

<span id="prepare-the-environment-and-project" />

## Option 1 — Run the sample unchanged

Install .NET 10 SDK, Node.js 24, Python 3.10+ and PowerShell 7. Get the [full website repository](https://github.com/Leafuke/FolderRewind-Site). Run both options from its root. The examples use SDK 3.17.0 to demonstrate compatibility with FolderRewind 1.11.5 and its API 3.28 Host.

```powershell
node scripts/pack-plugin.mjs MinimalPlugin
Get-FileHash .\artifacts\examples\MinimalPlugin-1.0.0.frplugin -Algorithm SHA256
```

Open **Settings → Plugin center → Install from file…**, choose `MinimalPlugin-1.0.0.frplugin`, enable it and check its state. This example has no tool entry. Stop here if you only want to run the sample.

<span id="choose-interfaces" />
<span id="implement-the-core-lifecycle" />

## Implement the lifecycle

This code is loaded directly from the buildable example:

import CodeBlock from '@theme/CodeBlock';
import MinimalSource from '!!raw-loader!@site/examples/plugins/MinimalPlugin/Plugin.cs';

<CodeBlock language="csharp" title="MinimalPlugin/Plugin.cs">{MinimalSource}</CodeBlock>

This sample tests activation and deactivation without registering capabilities. The project references public Abstractions with `Private="false"` so the Host supplies the shared assembly. `CopyToOutputDirectory` includes the manifest and settings schema in the build output.

import MinimalProject from '!!raw-loader!@site/examples/plugins/MinimalPlugin/MinimalPlugin.csproj';

<CodeBlock language="xml" title="MinimalPlugin.csproj">{MinimalProject}</CodeBlock>

<span id="add-manifestjson" />
<span id="knotlink-and-region-examples" />
<span id="static-manifest-and-settings" />

## Manifest and settings

import MinimalManifest from '!!raw-loader!@site/examples/plugins/MinimalPlugin/manifest.json?raw';
import MinimalSettings from '!!raw-loader!@site/examples/plugins/MinimalPlugin/settings.schema.json?raw';

<CodeBlock language="json" title="manifest.json">{MinimalManifest}</CodeBlock>
<CodeBlock language="json" title="settings.schema.json">{MinimalSettings}</CodeBlock>

Use `manifestVersion=3`, an API major/minor and a stable plugin ID. The entry type is fully qualified. Supply a valid empty settings array when the plugin has no settings.

<span id="next-steps" />
<span id="package-and-test" />
<span id="build-package-and-install" />
<span id="verify-and-troubleshoot" />

<span id="build-and-install" />

## Option 2 — Build your own copy {/* #custom-project */}

Copy the four source files and change the project name, namespace, entry DLL, qualified type, display name, ID and version. Choose your own stable ID before publishing. For an existing project, go to [packaging checks](/docs/plugins/developing/packaging).

```powershell
$src = 'examples/plugins/MinimalPlugin'
$dst = 'artifacts/MyFirstPlugin'
if (Test-Path $dst) { throw "Choose a new folder before continuing" }
New-Item -ItemType Directory -Path $dst | Out-Null
Copy-Item "$src/MinimalPlugin.csproj" "$dst/MyFirstPlugin.csproj"
Copy-Item "$src/settings.schema.json" $dst
(Get-Content "$src/Plugin.cs" -Raw).Replace('namespace MinimalPlugin;', 'namespace MyFirstPlugin;') |
    Set-Content "$dst/Plugin.cs" -Encoding utf8NoBOM
$manifest = Get-Content "$src/manifest.json" -Raw | ConvertFrom-Json
$manifest.pluginId = 'com.example.myfirstplugin'
$manifest.name = 'My first plugin (local)'
$manifest.description = 'My local activation test'
$manifest.author = 'Local developer'
$manifest.version = '1.0.1'
$manifest.entryAssembly = 'MyFirstPlugin.dll'
$manifest.entryType = 'MyFirstPlugin.Plugin'
$manifest | ConvertTo-Json -Depth 10 | Set-Content "$dst/manifest.json" -Encoding utf8NoBOM
node scripts/pack-plugin.mjs "$dst/MyFirstPlugin.csproj"
if ($LASTEXITCODE) { throw 'Packaging failed' }
Get-FileHash .\artifacts\examples\MyFirstPlugin-1.0.1.frplugin -Algorithm SHA256
```

Install `MyFirstPlugin-1.0.1.frplugin` in Plugin center. Under **Installed**, look for **My first plugin (local)**. Check **Technical details** for version `1.0.1` and ID `com.example.myfirstplugin`. If you see MinimalPlugin, check both the installed filename and the project argument.

Check runtime state and activation diagnostics. For loading issues, review API compatibility, entry type, settings and capability registration. Complete any restart requested by the interface.

Continue with [GameRewind](/docs/plugins/developing/tutorial), the [API reference](/docs/plugins/developing/plugin-api) and [packaging](/docs/plugins/developing/packaging).
