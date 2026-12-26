---
sidebar_position: 6
title: "静态设置模式与类型化读取"
description: "定义插件静态设置模式，声明字段类型、默认值和本地化文案，读取 JsonElement 快照，并处理设置更新与重新激活。"
reviewed_baseline: "1.11.5-api3.28"
---

# 静态设置模式与类型化读取

定义插件静态设置模式，读取类型化快照，并在更新失败时保留已知良好的运行状态。

API 3.17 和 3.28 均从 manifest 的 `settingsSchema` 读取静态设置文件。安装时无需执行插件就能校验，保存后由 Host 校验并重新激活插件。

<span id="boolean--布尔开关" />
<span id="integer--整数" />
<span id="minerewind-示例" />
<span id="multilinestring--多行文本" />
<span id="path--目录路径" />
<span id="pluginsettingdefinition-字段" />
<span id="pluginsettingtype-枚举" />
<span id="string--单行文本" />
<span id="每种类型的示例" />
<span id="设计原则" />

## 模式格式

```json
{"schemaVersion":1,"settings":[{"key":"EnabledFeature","type":"boolean","default":true,"required":false,"displayName":"启用示例功能","localizedDisplayName":{"en-US":"Enable example feature"}}]}
```

`schemaVersion` 当前为 `1`。每个 `key` 长 1–128 个字符，仅限 ASCII 字母、数字、点、下划线和连字符，按大小写区分且不能重复。`default` 必须匹配声明类型，`required` 是布尔值，`settings` 为空时写 `[]`。

| type | JSON 值 | 用途 |
|---|---|---|
| `string` | string | 单行文本 |
| `boolean` | true/false | 布尔开关 |
| `integer` | Int64 整数 | 数值 |
| `multiline` | string | 多行文本 |
| `folderPath` | string | 文件夹路径 |
| `filePath` | string | 文件路径 |
| `enum` | string | 必须匹配非空且不重复的 enumValues |

支持 displayName、description、localizedDisplayName、localizedDescription。显示文案可修改，key 应保持稳定。

<span id="设置值读取" />

## 读取

以下为激活方法内的片段，settings 是 context.Settings.Values：

```csharp
bool enabled = settings.TryGetValue("EnabledFeature", out var value)
    && value.GetBoolean();
```

设置值使用 JsonElement，按声明类型读取。未知键以警告保留，缺失项使用合法默认值；必填项缺失且没有默认值时返回诊断。设置和 Provider State 分别管理。

<span id="相关链接" />

## 更新验收

在 [GameRewind 实战](/docs/plugins/developing/tutorial)中，`DiscoverSaves` 是布尔值。先保存 `false`，确认发现停止。在隔离测试中把候选值改成字符串 `"true"`，校验应失败。重新读取后应仍为 `false`，再提交布尔值 `true` 并复测。若新设置激活失败，先核对诊断和原值，按 `RequiresRestart` 提示重启。
