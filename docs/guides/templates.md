---
sidebar_position: 3
title: "模板与备份预设"
description: "把验证过的压缩、过滤、自动化与保留策略保存为模板，结合手选来源或游戏发现创建项目，并管理插件和环境依赖。"
reviewed_baseline: "1.11.5-api3.28"
---

# 模板与备份预设

多个项目需要相同的压缩、过滤或保留设置时，可将一个已验证的项目保存为模板。模板用来复用设置。换电脑需要带走原有文件和历史时，请用[数据迁移](/docs/guides/data-migration)。

<span id="模板适合什么场景" />
<span id="模板与-backup-preset" />
<span id="保存与创建" />
<span id="如何把当前配置保存为模板" />
<span id="为稳定配置创建模板基线" />
<span id="路径规则是怎么发挥作用的" />
<span id="发现定向" />
<span id="从模板创建配置" />
<span id="推荐做法" />
<span id="先模板化再自动化" />

## 保存并使用模板

1. 打开已经试过备份和还原的项目，在项目设置中选「保存为模板」。填写名称、作者和用途，例如“文稿，排除缓存”。
2. 从模板创建新项目，选择这台电脑的实际来源，把备份位置放在来源之外。使用游戏预设时，先核对发现的账号和存档目录。
3. 检查有效文件预览、排除规则、保留数量和自动触发条件。先执行一次备份并[试还原](/docs/getting-started/first-restore)，再启用定时任务。

<span id="minecraft-增强体验预设" />
<span id="模板与插件的关系" />
<span id="管理本地模板" />
<span id="升级后重新检查模板" />
<span id="插件依赖与维护" />
<span id="相关链接" />

## 管理与检查

打开「设置 → 模板数据 → 更多模板操作 → 管理模板」，检查、编辑或复制本地模板。换环境时重新核对路径规则和所需插件。找不到来源时，手动选目录或改用其他模板。

要把设置交给别人，见[模板分享](/docs/guides/template-sharing)。要配置游戏内联动，见 [Minecraft 入门预设](/docs/guides/minecraft/quick-start)。

## 开发版预览

带「备份方案」入口的构建使用[独立流程](/docs/preview/recipes)。方案文件（`.frrecipe.json`）和方案分享码与 1.11.5 的模板分开使用。

- <span id="从一个具体目标开始" />[从一个具体目标开始](/docs/preview/recipes#从一个具体目标开始)
- <span id="组织数据和策略" />[组织数据和策略](/docs/preview/recipes#组织数据和策略)
- <span id="分批创建项目" />[分批创建项目](/docs/preview/recipes#分批创建项目)
- <span id="更新已创建的项目" />[更新已创建的项目](/docs/preview/recipes#更新已创建的项目)
