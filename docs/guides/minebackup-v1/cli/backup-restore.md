---
sidebar_position: 5
title: 备份、历史、校验与还原
description: "用 MineBackup CLI 备份世界、查询历史、校验归档链，预演冷还原和本地备份整理，并按来源查看最近的回收报告。"
reviewed_baseline: "minebackup-1.17.0"
---

# 备份、历史、校验与还原

下文沿用[首次备份](./quick-start.md)中的 Bash 变量 `PROFILE`，指向 MineBackup 1.17.0 的配置档绝对路径。恢复旧备份时，直接在第 4 步选择已有记录，可跳过第 3 步的新备份。

```text
选定配置和世界 → 备份（可跳过）→ 从历史中选择归档
→ 关闭世界并检查占用 → 校验所选归档 → 预演还原
→ 另行确认后才执行真实还原
```

## 1. 查 Config

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
read -r -p 'configId: ' CONFIG
```

记录要使用的 `configId`。不要从 Manifest 的名称、数组顺序或网页截图猜 ID；以 CLI 返回的规范 UUID 为准。

## 2. 查 World

```bash
minebackup-cli --data-dir "$PROFILE" --json world list \
  --config "$CONFIG"
read -r -p 'world path: ' WORLD
```

记录 CLI 返回的相对路径。`--world` 接受 Config 中的规范相对路径，例如 `world` 或 `world_nether`，不接受显示名称、数字索引或绝对路径。

## 3. 执行 Backup

```bash
minebackup-cli --data-dir "$PROFILE" --json backup \
  --config "$CONFIG" --world "$WORLD" \
  --comment "before upgrade"
```

直接运行 `backup` 和执行作业中的备份步骤都会检查文件变化、应用保留策略并记录历史。`--no-network` 会禁用 KnotLink 和后续云操作。遇到在线存档，请检查是否有降级警告，必要时正常停服后重做备份。

## 4. 查看 History

```bash
minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
```

按时间、世界和备注核对 `data.history` 中的记录。选择本机可用的完整版本或具备全部依赖的 Smart 版本，记下 `backupFile`。跨机恢复时要带齐 Full、所需增量归档和 `_metadata`。[迁移指南](../data-and-migration.md)

## 5. 校验选定的归档 {/* #5-verify-最新归档 */}

如果接下来要做还原预演，先正常停服，运行 `minebackup-cli --data-dir "$PROFILE" --json --no-network doctor`，确认对应世界 `coldRestoreReady=true`。

输入选定记录的 `backupFile`，此后保持同一终端和变量。

```bash
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
```

每次使用 `--latest` 都会重新选择本地仍有文件的最新记录。新备份或清理都可能改变结果。校验失败时先检查所需归档和元数据，切勿继续还原。

## 6. Restore dry-run

**预演也要求世界空闲。** 保存并退出游戏、停止服务器和占用世界的程序，重新检查状态。

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

只有目标世界的 `coldRestoreReady` 为 `true` 才继续。预演检查还原计划和归档，不替换世界目录。

```bash
minebackup-cli --data-dir "$PROFILE" --json restore \
  --config "$CONFIG" --world "$WORLD" \
  --backup "$ARCHIVE" --mode clean --dry-run
```

核对 `data.selectedBackup` 的文件名、`targetWorld` 的完整路径、`archiveChain` 的依赖文件和 `mode`。本例模式为 `clean`。如果归档被替换、整理改名或清单发生变化，请重新选取并校验。

首次练习到此结束。

### `clean` 和 `overwrite`

- **`clean`** 从空树准备归档链并应用保留规则。结果校验完成、世界空闲后才替换目录。
- **`overwrite`** 先复制当前世界，再在副本上应用归档链，校验后替换目录。归档范围外的当前文件可以保留。

两种方式都不能绕过世界占用保护。普通 CLI restore 是冷还原：先停止 Minecraft Server 和其他会打开世界文件的进程，再运行 `doctor` 并确认 `coldRestoreReady=true`。

## 7. 真实 Restore：单独的高风险操作

:::warning[真实恢复会写入世界]

以下操作将替换目标世界。`clean` 会移除归档以外且未被保留的当前文件。先保留一份独立副本，暂停定时任务，正常停服，确认 `coldRestoreReady=true`，再对选定文件校验和预演。确认 `backupBefore` 设置、目标目录和依赖链。选择 `overwrite` 时先用相同模式重新预演。

:::

管理员确认上一步的文件、路径、依赖和模式都未改变后，沿用同一个 `ARCHIVE`。以下是 `clean` 模式的真实还原。

```bash
minebackup-cli --data-dir "$PROFILE" --json restore \
  --config "$CONFIG" --world "$WORLD" \
  --backup "$ARCHIVE" --mode clean --confirm
```

如果 Config 开启 `restore.backupBefore`，实际还原前会先执行安全备份。不要把 `--confirm` 写进首次安装脚本，也不要用它绕过 `coldRestoreReady=false`。

成功后，打开测试世界核对建筑与玩家位置。如果失败，保留诊断和恢复目录，检查 `rollbackAttempted` 和 `rollbackSucceeded`。回滚结果不明时保持停服，避免继续覆盖。

## `coldRestoreReady` 与 `serve`

`doctor` 显示世界是否存在、是否正在使用。`coldRestoreReady=true` 只能说明检查当时世界可用于冷还原。仍需核对历史记录和目标世界，此后若世界重新打开，须再次停服并检查。

`serve` 可在启用 KnotLink 时配合游戏组件协调[游戏内还原](../knotlink-integration.md)。这条路径与普通 CLI 的冷还原操作分别处理。先完成本页的备份与还原预演，再部署[常驻进程](./serve.md)。

## 出现错误时保留什么？

保留以下信息，不要先删除 Profile、History 或归档：

- 原始 JSON envelope 和进程退出码；
- `doctor` 输出，尤其是 `coldRestoreReady`、7-Zip 和路径诊断；
- `history list` 返回的归档路径和链信息；
- Profile `logs/` 中对应时间段的日志。

随后按[CLI 故障排查](/docs/guides/minebackup-v1/cli/troubleshooting)从 scheduler → CLI → Job → Config → World → archive 逐层定位。

## 预览本地备份整理 {/* #retention */}

用 `config list` 返回的配置标识设置 `CONFIG`，用 `world list` 返回的相对路径设置 `WORLD`。以下示例使用同一个绝对配置档路径。

```bash
minebackup-cli --data-dir "$PROFILE" --json retention run --config "$CONFIG" --world "$WORLD" --dry-run
minebackup-cli --data-dir "$PROFILE" --json retention status --config "$CONFIG"
```

第一条命令预览本次可整理的归档。第二条读取最近的报告；其中 `data.sources` 按来源列出已保留的还原点和实际回收结果。若依赖关系阻止回收，可以在预览命令中加入 `--compact` 查看重写备份链的空间开销。确认要执行后，将 `--dry-run` 换成 `--confirm`。整理后的历史会反映新的归档文件名。
