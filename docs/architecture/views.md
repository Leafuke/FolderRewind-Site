---
sidebar_position: 7
title: "视图、引导与导航"
description: "了解管理、历史、合并、空间工作区、云连接与恢复页面的职责，维护设置按需加载、通知跳转以及主题和键盘体验。"
reviewed_baseline: "1.11.5-api3.28"
---

# 视图、引导与导航

<span id="导航流程" />
<span id="页面列表" />
<span id="合并与地图页面" />

## 页面职责

管理页组织来源与操作，任务页显示运行进度，历史页按来源和备份批次查看版本。创建向导组合手选、发现、预设和摘要审阅。

| 页面 | 主要职责 |
| --- | --- |
| MergePage | 文件冲突、文本比较、手动结果、应用审阅与会话继续 |
| SpatialPreviewPage | 地图模式、维度、导航、缩放与位置详情 |
| SpatialWorkspacePage | 固定版本输入、地图对比、选区与合并空间位置 |
| CloudConnectionsPage | 共享与专用连接管理 |
| CloudSetupPage | 接入、授权、目录与访问验证、首次上传 |
| CloudRecoveryPage | 云项目发现、历史读取和新目录恢复 |
| SettingsPage | 外观、核心、插件、运行环境与数据迁移 |

ViewModel 保存呈现状态与异步命令，页面代码桥接事件。业务编排通过对应服务执行。

<span id="对话框" />
<span id="特殊窗口" />
<span id="对话框与次级窗口" />

## 次级窗口与通知

配置、模板和确认交互使用 AppDialog；创建、显示与结果读取回到 UI 线程。MiniWindow 绑定一个稳定来源，RecoveryCenter 处理恢复流程。

铃铛打开通知中心。选择结果可跳转到对应任务、日志或历史位置；关闭弹层和跳转后按上下文恢复键盘焦点。

<span id="设置页子控件" />
<span id="设置与主题" />
<span id="验收" />

## 设置与显示

设置分区按需加载，切换页面时释放相应资源。外观支持基础字号、浅色、深色与系统主题；窗口材质和强调色等按许可与当前设置呈现。

验收时检查中英文、窄窗口、高 DPI、键盘焦点、弹层、任务取消和深层通知跳转。合并与地图页面同时检查加载、空结果、诊断和继续会话状态。

## 验证入口和返回路径

- 从设置打开[插件中心](/docs/plugins/using-plugins)（`PluginStorePage`），搜索并启用 TextRewind。从工具页 `PluginToolsPage` 进入 `TextToolsPage`，用[两段文本](/docs/plugins/textrewind#compare-files)检查比较结果。返回工具页，确认焦点可继续操作。
- 从通知中心打开一条有任务链接的通知。核对目标任务与通知一致，再返回原页。检查筛选条件、选中项和滚动位置，按 Tab 确认焦点没有留在关闭的弹层。参见[通知指南](/docs/guides/notifications)。
