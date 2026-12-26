---
sidebar_position: 3
title: "备份文件与历史存储"
description: "了解归档、不可变历史数据包、本机索引与工作区的存放方式，按版本依赖准备备份，并正确迁移和维护历史资料。"
reviewed_baseline: "1.11.5-api3.28"
---

# 备份文件与历史存储

<span id="备份载荷与原生历史存储规范" />

| 你要找什么 | 从哪里开始 |
| --- | --- |
| 备份文件 | 查看项目设置中的备份位置。要取回某个旧文件，先[导出该版本](/docs/guides/history-timeline#one-file)，单独打开增量包可能找不到它。 |
| 换机所需的全部资料 | 先[选择迁移包类型](/docs/guides/data-migration#package)，另备密码与所需插件。 |
| 历史中有记录却不能还原的版本 | 查看归档位置与缺失依赖。只有云副本时，先[准备离线副本](/docs/guides/cloud-recovery#offline)。 |

历史记录说明各个版本之间的关系。要找回文件，还需要当时保存的内容。

<span id="备份文件存储结构" />

## 本机仓库

```text
<应用数据目录>/history/<编码 ConfigId>/
├─ repository.json
├─ packs/<前两位>/<PackId>.frpack
├─ index/
├─ local-state/
├─ transactions/
└─ quarantine/
```

应用数据目录取决于[安装渠道](/docs/getting-started/installation#数据目录与安装渠道)。`packs` 保存可在设备间共享的历史记录，`index` 方便检索，`local-state` 记录本机工作目录状态与副本位置。重建索引会重新读取已有记录，无法找回丢失的归档。

<span id="metadatajson-版本说明" />
<span id="命名格式规范" />
<span id="命名注意事项" />
<span id="字段说明" />
<span id="源码解析正则" />
<span id="远程命令knotlink补充" />
<span id="默认目标路径规则" />
<span id="历史模型" />

## 从一次备份到一个版本

一次任务可以备份多个来源，每个来源有自己的检查点。例如，照片文件夹没有变化，可以沿用上次的版本，同时文稿文件夹生成了新版本。开发者可进一步了解[共享历史与本机状态](/docs/architecture/data-models)。

<span id="与重建历史记录的关系" />
<span id="相关链接" />
<span id="维护与迁移" />

## 移动与维护

引用包记录查找归档的线索，迁移时要另带完整备份目录。选择「将备份文件一并打包」后，所选历史需要的归档和依赖会随包带走。两者都可使用 `.frhistory` 扩展名。以导出选项和实际试还原结果为准。详见[数据迁移](/docs/guides/data-migration#package)。

<span id="自动清理与安全删除" />
<span id="重要标记与自动清理" />
<span id="保留保护" />

## 保留依赖

保护标记、分支尖端、工作区与安全恢复点参与依赖保留。清理前查看影响与空间报告，通过应用维护本地和云副本，可保持版本关系和归档状态一致。
