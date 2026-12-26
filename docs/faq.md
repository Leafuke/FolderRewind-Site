---
sidebar_position: 99
title: "常见问题"
description: "解答安装包选择、自动任务通知、备份保留、云端恢复、Minecraft 地图与世界合并等常见问题，并找到对应操作指南。"
reviewed_baseline: "1.10-api3.17"
---

# 常见问题

<span id="反馈与社区" />
<span id="如何报告-bug-或提交功能建议" />
<span id="有中文社区吗" />

需要帮助？先查看下方问题，或到 [GitHub Discussions](https://github.com/Leafuke/FolderRewind/discussions) 提问。请勿公开私人路径、密码和个人文件。

<span id="folderrewind-支持哪些操作系统" />
<span id="microsoft-storemsi-和-msix-有什么区别" />
<span id="安装后无法启动怎么办" />
<span id="安装相关" />

## 应该下载哪个安装包？

优先使用 Microsoft Store。GitHub 提供 x64 和 ARM64 Setup EXE 及同名校验文件：Intel／AMD 电脑选择 x64，Windows on ARM 选择 ARM64。见[安装指南](/docs/getting-started/installation)。

<span id="从旧版本升级要注意什么" />
<span id="当前文档适用哪个版本" />

## 如何查看当前版本和更新内容？

在应用“关于”中查看已安装版本，[下载页](/download)介绍当前发行包，[更新日志](/blog)记录各次发布。

<span id="为什么自动备份突然停止了" />

## 自动备份完成后，为什么没有弹出提醒？

自动备份和自动云同步正常完成或没有变化时保持安静。点击铃铛查看结果；重要警告和错误按提醒设置通知。见[通知中心](/docs/guides/notifications)。

## 重启后去哪里找之前的任务结果？

通知中心保留本次运行最近 200 条结果。更早的操作可查日志文件，已创建版本可查历史记录。

<span id="fullsmart-和-rolling-怎么选" />

<span id="备份会占用太多磁盘空间吗" />
<span id="备份相关" />
<span id="备份过程中可以继续使用电脑吗" />
<span id="为什么没有覆写备份" />

## Full 和 Smart 怎么选？升级后 Rolling 项目会怎样？

需要独立归档时选 Full，经常备份且每次只改少量文件时选 Smart。1.10 也提供 Rolling。升级到 1.11 开发版后，原先选择 Rolling 的项目使用 Full，已有 Rolling 版本仍可还原。见[备份模式](/docs/guides/backup-modes)。

## 保留数量设为 N，为什么还有更多版本？

数量按每个来源最近 N 个可恢复版本计算，受保护版本额外保留，0 表示无限。打开手动清理报告，可查看依赖重建和空间变化。

<span id="可以只还原部分文件吗" />
<span id="还原操作会覆盖当前文件吗" />
<span id="还原相关" />
<span id="快速还原为什么没回到上一条" />

## 快速还原会选哪个版本？

使用活动分支的唯一尖端版本；尚无活动分支时，可以选择最近可恢复的旧备份。恢复更早的状态，请在历史中指定版本。

<span id="为什么删除历史记录时会比较慢" />
<span id="删除旧版本会影响后续-smart-备份吗" />

## 怎样删除旧备份并保留后续版本？

从应用历史页操作，先查看删除影响。应用会按需要重建增量依赖，保留后续版本的恢复能力。

<span id="为什么历史里有记录但查看找不到备份文件" />
<span id="支持把备份同步到云端吗" />
<span id="云端有历史记录为什么不能还原" />

## 云端有历史，恢复还需要准备什么？

选定版本还需要实际归档及其完整依赖。使用[从云端恢复](/docs/guides/cloud-recovery)读取历史、下载和校验数据，再恢复到新的本地目录。

## 怎样过滤整个缓存文件夹？

添加文件夹规则，例如 `cache`。规则会作用于匹配目录及全部子项；保存前在有效文件预览中检查。见[过滤规则](/docs/guides/filters)。

<span id="支持备份正在运行的游戏存档吗" />
<span id="为什么找不到地图预览" />
<span id="区域备份和玩家保留有什么限制" />

## Minecraft 地图可以查看旧备份吗？

可以。启用 MineRewind，选择可在本地准备的 Java 世界版本，即可浏览历史地图并比较两个版本。见[地图预览](/docs/guides/minecraft/world-preview)。

## 如何合并两个 Minecraft 分支？

在合并工作页为本次会话选择 Minecraft 语义合并，再选保守策略或地形优先，处理区块冲突并审阅结果。见[世界合并](/docs/guides/minecraft/world-merge)。

<span id="加密配置跨设备迁移要注意什么" />
<span id="备份文件存放在哪里" />
<span id="导入历史时合并和替换有什么区别" />
<span id="数据迁移相关" />
<span id="配置和历史可以迁移到新电脑吗" />
<span id="导出历史为什么没有归档" />

## 换电脑时要复制哪些资料？

分别准备配置、`.frhistory` 历史和实际归档或云副本，并记录加密密码。按[数据迁移](/docs/guides/data-migration)确认路径和还原结果。

<span id="minerewind-插件是免费的吗" />
<span id="如何安装插件" />
<span id="如何开发自己的插件" />
<span id="插件相关" />
<span id="插件已启用为什么功能不可用" />

## 插件已启用，如何检查功能状态？

在插件管理中查看实际运行状态、设置和诊断。需要重启时按提示完成；再检查对应来源的项目类型。见[插件管理](/docs/plugins/using-plugins)。

<span id="restore-help" />

<span id="为什么点击恢复后提示输入密码" />
<span id="提示必须恢复时怎么办" />

## 遇到“需要恢复”提示怎么办？

还原失败时，先在[通知中心](/docs/guides/notifications)查看失败阶段，核对目标、归档和依赖。出现「需要恢复」时先停止重试。

保留日志和原始文件，打开应用的受控恢复入口，按诊断完成剩余步骤。恢复完成后再继续相关备份或还原。
