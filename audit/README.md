# 文档维护数据

正式版基准为 FolderRewind 1.11.5（API 3.28）、MineRewind 1.11.5（API 3.25）和可选的 TextRewind 0.3.0（API 3.28）。公开 SDK 为 3.28.0，两个兼容性示例使用 3.17.0。一代 MineBackup 单独按 1.17.0 维护。

- [baseline.json](baseline.json) 记录正式发布标签、源码提交、插件包哈希与旧书签。
- [pages.json](pages.json) 列出中英文页面与证据。`docs/preview/` 的备份方案、分享和发现跟踪单列开发提交，不计入正式版功能。
- [acceptance.json](acceptance.json) 按日期记录网站、公开资产及桌面场景的验证范围。旧条目保留各次验收的原始版本。
- [1.11.5 截图清单](../static/img/docs/v1-11-5/manifest.json) 记录五组双语明暗主题截图的来源与哈希。其他截图沿用采集时的版本标注。

本轮原始 PNG 和验证日志保存在忽略的 `artifacts/content-refresh-1115/`，发布文案模板位于 `scripts/templates/`。

`npm run check:all` 检查网站。`npm run check:release` 核对公开发布资产。`npm run check:acceptance` 读取已有的实机验收记录，未做完的场景保留 pending。固定提交的示例验证见[仓库说明](../README.md)。
