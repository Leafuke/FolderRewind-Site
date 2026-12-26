---
sidebar_position: 6
title: "Plugin packaging and publishing"
description: "Package .frplugin with a static manifest, validate assemblies, capabilities and settings schemas, and publish verifiable artifacts."
reviewed_baseline: "1.11.5-api3.28"
---

# Plugin packaging and publishing

Package .frplugin with a static manifest, validate assemblies, capabilities and settings schemas, and publish verifiable artifacts.

<span id="recommended-zip-layout" />
<span id="required-artifacts" />

## Package layout

```text
MyPlugin-1.0.0.frplugin
├─ manifest.json
├─ settings.schema.json
├─ MyPlugin.dll
└─ private-dependency.dll
```

Put `manifest.json` at the ZIP root. Include private dependencies. The Host supplies assembly identity `3.0.0.0`. Exclude `FolderRewind.Plugin.Abstractions.dll`.

First [create the example project](/docs/plugins/developing/quick-start#custom-project) or substitute your project and package paths. Run from the website root. The packer builds the specified project, names the package after the project file and manifest version and collects only DLL and JSON files.

```powershell
node scripts/pack-plugin.mjs ./artifacts/MyFirstPlugin/MyFirstPlugin.csproj
if ($LASTEXITCODE) { throw 'Packaging failed' }
$package = './artifacts/examples/MyFirstPlugin-1.0.1.frplugin'
$expected = (Get-Content "$package.sha256" -Raw).Split(' ')[0]
if ((Get-FileHash $package -Algorithm SHA256).Hash -ine $expected) { throw 'Checksum mismatch' }
python -m zipfile -l $package
python -m zipfile -t $package
```

Look for `MyFirstPlugin.dll`, the manifest and settings schema. Exclude Host, Runtime and SDK assemblies. For missing JSON files check `CopyToOutputDirectory` in the project. Test installation on your target Host after the hash and ZIP checks.

## Manifest

- Set `manifestVersion` to `3`. Use a stable reverse-domain `pluginId` and a SemVer `version`. Set `major` and `minor` separately in `pluginApi`.
- Use canonical relative paths for `entryAssembly` and `settingsSchema` and a fully qualified `entryType`. Check `configKinds`, [services and capabilities](/docs/plugins/developing/plugin-api), artifacts and observer declarations against the code.
- Localize `name` and `description`. The catalog verifies official provenance independently of `author`, `homepage` and `repository`. Use camelCase keys and remove legacy `Id`, `EntryAssembly` and `MinHostVersion`.

<span id="pre-release-checklist" />

## Static validation

The Host checks hashes, safe Windows paths, case collisions, links, declared files, schema, API, architecture and PE entry metadata without running candidate assemblies. See the [default limits](https://github.com/Leafuke/FolderRewind/blob/v1.11.5/src/FolderRewind.Plugin.Runtime/Packaging/PluginPackageValidator.cs).

| Limit | Default |
| --- | --- |
| Entries | 10,000 |
| Total expanded size | 1 GiB |
| Expanded size per entry | 256 MiB |
| Expanded to compressed size ratio per entry | 100 |
| Manifest size | 1 MiB |

<span id="related-links" />
<span id="versioning-recommendations" />

## Publish

Build versioned `.frplugin` and matching SHA-256; publish immutable Release assets and preserve previous versions for review/recovery. Official updates require Catalog bindings to exact URL/hash/API/architecture/manifest; manifests cannot self-declare Official.

Validate disabled-on-install, explicit Enable, settings, cancellation, Disable, update/rollback and interrupted recovery before release. SDK, plugin SemVer and Host versions are independent.
