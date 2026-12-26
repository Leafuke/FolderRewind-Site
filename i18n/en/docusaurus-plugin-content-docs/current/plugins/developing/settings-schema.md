---
sidebar_position: 5
title: "Static settings schema and typed values"
description: "Define static plugin settings schemas, read typed snapshots and retain the known-good runtime state when updates fail."
reviewed_baseline: "1.11.5-api3.28"
---

# Static settings schema and typed values

Define static plugin settings schemas, read typed snapshots and retain the known-good runtime state when updates fail.

In API 3.17 and 3.28 the manifest’s `settingsSchema` points to a static file. The Host validates it without running the plugin. Saving settings triggers validation and reactivation.

<span id="design-principles" />
<span id="example" />

## Schema format

```json
{"schemaVersion":1,"settings":[{"key":"EnabledFeature","type":"boolean","default":true,"required":false,"displayName":"Enable example feature","localizedDisplayName":{"zh-CN":"启用示例功能"}}]}
```

Set `schemaVersion` to `1`. Each `key` must be unique under case-sensitive comparison and contain 1–128 ASCII letters, digits, periods, underscores or hyphens. Match each `default` to its type, use a JSON boolean for `required` and supply `[]` for empty `settings`.

| type | JSON value | Purpose |
|---|---|---|
| `string` | string | Single-line text |
| `boolean` | true/false | Switch |
| `integer` | Int64 integer | Numeric value |
| `multiline` | string | Multiple lines |
| `folderPath` | string | Folder path |
| `filePath` | string | File path |
| `enum` | string | Match nonempty, unique enumValues |

displayName, description and their localized dictionaries are supported. Keep keys stable as display text changes.

## Reading

This activation-method fragment assumes settings is context.Settings.Values:

```csharp
bool enabled = settings.TryGetValue("EnabledFeature", out var value)
    && value.GetBoolean();
```

Read JsonElement values according to their declared types. Unknown keys remain with a warning, missing values use valid defaults and required values without defaults produce diagnostics. Manage settings and Provider State separately.

<span id="practical-recommendations" />
<span id="related-links" />

## Acceptance

In [GameRewind](/docs/plugins/developing/tutorial), save `DiscoverSaves` as `false` and check that discovery stops. In an isolated test submit the string `"true"`. Validation should fail and the saved value should still be `false`. Submit the boolean `true` and retest. If activation fails, check the diagnostics and previous value. Restart when `RequiresRestart` appears.
