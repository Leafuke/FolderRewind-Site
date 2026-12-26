# Plugin API 3.17 examples / 插件示例

MinimalPlugin demonstrates activation and deactivation. GameRewind adds discovery,
file policy, an explicit backup command, a separate in-app shortcut and a KnotLink echo. Both reference the public
`FolderRewind.Plugin.Abstractions 3.17.0` NuGet package and target .NET 10.
The Host supplies assembly identity `3.0.0.0` at runtime.

中文：两个示例只引用公开 Abstractions 包。MinimalPlugin 展示生命周期，GameRewind
展示发现、过滤、命令和快捷键。两个示例保留 API 3.17，兼容支持 API 3.28 的 FolderRewind 1.11.5。文档中的代码块直接读取这些源文件。

From the website repository root, with .NET 10, Node.js 24 and Python 3.10+ installed:

```powershell
dotnet restore examples/plugins/MinimalPlugin --source https://api.nuget.org/v3/index.json
dotnet restore examples/plugins/GameRewind --source https://api.nuget.org/v3/index.json
node scripts/pack-plugin.mjs MinimalPlugin
node scripts/pack-plugin.mjs GameRewind
```

Packages and checksums are written to `artifacts/examples/`. Install through plugin
management, review declarations and enable the example in a Host supporting API 3.17.
Use a small directory containing `save.dat` to exercise GameRewind. Its in-app
`Ctrl+Shift+F8` command backs up the sole GameRewind project and blocks when
no project or multiple projects match. Use the practice project only.

After following [Build your own copy](https://folderrewind.top/en/docs/plugins/developing/quick-start/#custom-project),
pass the actual project path to package it. The package filename uses the project
name and manifest version. The sample packer collects DLL and JSON files only.

完成[自建插件练习](https://folderrewind.top/docs/plugins/developing/quick-start/#custom-project)后，
用项目路径打包自己的代码。脚本只收集 DLL 和 JSON，包名取自项目文件和清单版本。
`Ctrl+Shift+F8` 会备份唯一的 GameRewind 项目，请仅在练习环境中尝试。

```powershell
node scripts/pack-plugin.mjs ./artifacts/MyFirstPlugin/MyFirstPlugin.csproj
```

The QA harness references Runtime from the exact Host checkout selected in
`audit/baseline.json`; the examples retain their independent package references.
See the bilingual [plugin quick start](https://folderrewind.top/docs/plugins/developing/quick-start).
