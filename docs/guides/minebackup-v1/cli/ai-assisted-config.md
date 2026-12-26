---
sidebar_position: 3
title: 使用 AI 生成配置
description: "用脱敏片段检查 MineBackup 1.17.0 清单或分析报错，保留本机路径和凭据，再用 CLI 校验配置和预演还原。"
reviewed_baseline: "minebackup-1.17.0"
---

# 使用 AI 生成配置

用 MineBackup 1.17.0 的 `profile init` 生成模板。AI 可以帮助解释字段、草拟修改或分析错误。所有改动都在本机验证。

:::caution[发送前先制作脱敏副本]

将原始清单、命令和诊断输出留在本机。只复制与问题直接相关的字段，删除密码、令牌、私钥、远端地址、账号、命令参数和个人信息。`doctor` 会输出完整路径，即使没有密码也不要直接粘贴。需要帮助时先看[如何整理诊断信息](../logging-and-diagnostics.md)。

例如，将存档父目录替换为 `/example/saves`，世界替换为 `world`，备份根替换为 `/example/backups`。同一对象始终使用同一代号，保留父子关系和相对路径。真实值的对照表只留在本机。
:::

## 三种使用方案

已有模板用第一段。想先了解单世界配置用第二段。已有报错用第三段。下面所有路径和名称都是示例。
## Prompt 1：推荐——修改官方模板

在本机运行下面的命令。若文件已存在，请换一个文件名。

```bash
minebackup-cli --json profile init --output server.json
```

只摘出要调整的字段。假设想保留 14 个版本，可以这样问。

```text
请帮我调整 MineBackup 1.17.0 清单（schemaVersion 1）的保留数量。
我只提供脱敏字段。沿用代号，不要索取真实路径、凭据、完整清单或原始日志。
这是一个配置的片段：{"retention":{"keepCount":7}}
我想保留 14 个版本。只返回需要替换的 JSON 片段，说明如何在本机预览差异。
保留其他字段和 ID，不要建议删除、prune 或执行还原。
```
## Prompt 2：从零生成 Manifest

先看[单世界清单](./profile-manifest.md#one-world)。让助手说明示例的改动，再把需要的字段合并到本机模板。

```text
请为 MineBackup 1.17.0 设计一份 schemaVersion 1 的单世界示例。
只用脱敏代号，不要询问真实路径、密码、完整清单或原始输出。
示例存档父目录 /example/saves，世界相对路径 world，备份目录 /example/backups。
用 Full 备份，保留 14 个版本，开启还原前备份。关闭云同步，保留 session.lock。
说明配置与世界的对应关系。新对象用不同的示例 UUID v4，缺少信息时先问字段含义。
不要生成外部命令步骤、删除操作或真实还原。定时计划交给系统调度器。
请标明需要在本机回填的字段，并给出只读检查步骤。
```
## Prompt 3：审计和修复已有 Manifest

例如，`doctor` 报告目录可用却无法预演时，只摘出该世界的状态。

```text
帮我解释 MineBackup 1.17.0 的还原预演为什么受阻。
我只分享脱敏字段，沿用代号，不要索取真实路径、完整清单、凭据或原始输出。
操作：doctor。目标：测试世界 world。
世界片段：{"relativePath":"world","exists":true,"occupied":true,"coldRestoreReady":false}
区分已有证据和推测，列出需要在本机检查的项目及停止条件。
不要绕过占用检查、删除文件、启用网络或运行真实还原。
```

## 使用 AI 后的最低检查

1. 在本机复制原清单，按对照表还原路径、名称和引用。保留原有 ID，检查新增 UUID 是否唯一。检查有无意外的外部命令、云端上传或删除操作。
2. 按[清单步骤](./profile-manifest.md)执行 `profile validate`、`profile diff`、`profile apply --dry-run`。逐项查看差异，超出预期就停止。首次部署不使用 `--prune`。
3. 确认后再执行 `profile apply` 和 `doctor`。按[首次备份](./quick-start.md)使用已关闭的测试世界，选择同一个归档做校验和预演。不要使用 `--confirm`。
4. 若仍报错，先在本机核对退出码和日志。需要再询问时，重新摘取并脱敏必要字段。
