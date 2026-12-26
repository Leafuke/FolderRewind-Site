---
sidebar_position: 2
title: 5 分钟快速开始：从零完成第一次服务器备份
description: 使用 MineBackup CLI 按照 Manifest、备份、历史、校验到还原演练完成服务器首次配置
reviewed_baseline: "minebackup-1.17.0"
---

# 5 分钟快速开始：从零完成第一次服务器备份

用 MineBackup 1.17.0 给一个**已关闭的测试世界**做首次备份。请使用独立配置档、测试存档副本和空备份目录。保持服务器关闭，暂停写入该世界的任务。下面的校验和还原预演都使用同一份归档，练习结束前不会把内容写回世界。

## Step 1：安装 CLI

按[平台表](../platform-support.md)下载并校验 Windows 或 Linux 的 CLI 包。下文使用 Bash。Windows 用户可参照 [PowerShell 示例](./windows-task-scheduler.md)设置变量，输入每条命令时请将续行合并为一行。

在 shell 中设置配置档的绝对路径：

```bash
PROFILE=/var/lib/minebackup/server
```

Windows PowerShell 可以写成：

```powershell
$CLI = 'C:\Program Files\MineBackup CLI\minebackup-cli.exe'
$profileRoot = 'D:\MineBackup\server-profile'
```

下文的 Bash 示例假设 `minebackup-cli` 位于 PATH。使用 PowerShell 时，把命令开头换成 `& $CLI`，把 `"$PROFILE"` 换成 `$profileRoot`。不要将 Bash 的 `read` 或行末反斜杠复制到 PowerShell，文末有对应练习。

## Step 2：选择 Profile

`Profile ≠ Minecraft 世界目录`。Profile 是 MineBackup 自己保存配置、历史、日志和运行时状态的根目录，典型结构是：

```text
config/
data/
logs/
runtime/
tools/
```

`--data-dir` 必须指向完整 Profile 根，而不是 `config/` 子目录。它也不应直接指向 `saveRoot` 或 Minecraft 世界目录。

## Step 3：生成 Manifest

先让 CLI 生成官方模板，再编辑存档根、备份根和世界：

```bash
minebackup-cli --json profile init --output server.json
```

先核对压缩工具。1.17.0 的 Windows CLI 压缩包没有附带 7-Zip 可执行文件。如果 CLI 找不到它，请把 `configs[].archive.tool` 填成本机 7-Zip 可执行文件的绝对路径，重新验证并运行 `doctor`。

可按以下方式编辑清单。

- **手动填写**。参考[单世界示例](./profile-manifest.md#one-world)，保留自己的 UUID。修改 `worlds[].path` 后也要修改引用它的作业中的 `worldPath`。
- **请助手解释字段**。先在本机保留原件，只分享[脱敏片段](./ai-assisted-config.md)。真实路径只在本机填写。

## Step 4：按顺序验证并应用

先验证 Manifest 本身：

```bash
minebackup-cli --json profile validate --file server.json
```

再把它与 Profile 当前状态比较：

```bash
minebackup-cli --data-dir "$PROFILE" --json \
  profile diff --file server.json
```

先做不会写入配置的 dry-run：

```bash
minebackup-cli --data-dir "$PROFILE" --json \
  profile apply --file server.json --dry-run
```

确认差异符合预期后再应用：

```bash
minebackup-cli --data-dir "$PROFILE" --json \
  profile apply --file server.json
```

不要把 `--prune --confirm-prune` 加入首次部署；它是显式删除未声明 Config/Job 的操作。

## Step 5：运行 doctor

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

在 `data.paths` 找到正确的配置和世界。确认 `saveRootReady`、`backupRootWritable` 以及该世界的 `exists` 和 `coldRestoreReady` 都是 `true`，7-Zip 检查通过。即使命令成功，占用也可能只显示为警告。看到 `occupied: true` 或 `coldRestoreReady: false` 时，先保存并退出游戏、正常停服，再运行 `doctor`。条件仍不满足时[停止并排查](./troubleshooting.md)。

## Step 6：查 Config 和 World，再执行第一次 Backup

不要猜 Config ID 或世界显示名称。先查实际 ID 与规范相对路径：

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
read -r -p 'configId: ' CONFIG
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
read -r -p 'world path: ' WORLD
```

按提示输入 `config list` 返回的 `configId` 和 `world list` 中对应世界的 `path`，例如 `world`。后者相对于 `saveRoot`。确认 `exists` 为 `true` 且世界正确后再备份。

```bash
minebackup-cli --data-dir "$PROFILE" --json backup \
  --config "$CONFIG" --world "$WORLD" --comment "first-test"
```

## Step 7：确认 History

```bash
minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
```

在 `data.history` 中按时间和备注 `first-test` 找到本次记录，确认本地文件存在。保存其 `backupFile` 原始文件名，包含扩展名。若只看到旧记录，请先查备份结果。

## Step 8：Verify

输入选定记录的 `backupFile`，此后保持同一终端和变量。

```bash
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
```

每次使用 `--latest` 都会重新选择本地仍有文件的最新记录。新备份或清理都可能改变结果。校验失败时先检查所需归档和元数据，切勿继续还原。

## Step 9：Restore dry-run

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

**首次练习到这里结束。** 不使用 `--confirm`。实际写回前，先读[还原方式与确认步骤](./backup-restore.md)。

## 完成标志

```text
✅ Profile 已应用
✅ doctor 通过
✅ Backup 成功
✅ History 可见
✅ Verify 成功
✅ Restore dry-run 成功
```

如果任意命令返回错误，以 CLI 返回的 JSON、退出码和 `doctor` 输出为准；保留原始输出，不要先凭猜测修改路径或删除 Profile。

## Windows 上的 PowerShell 练习 {/* #powershell */}

这是第 6–9 步的替代写法。先按[计划任务中的 PowerShell 示例](./windows-task-scheduler.md)完成配置比较、应用与检查。保持测试世界关闭，确认 `coldRestoreReady=true`。每条命令单独运行，遇到错误就停下。

```powershell
& $CLI --data-dir $profileRoot --json config list
$configId = Read-Host 'configId'
& $CLI --data-dir $profileRoot --json world list --config $configId
$world = Read-Host 'world path'
```

核对配置和世界路径，备份后输入对应记录的 `backupFile`。

```powershell
& $CLI --data-dir $profileRoot --json backup --config $configId --world $world --comment 'first-test'
& $CLI --data-dir $profileRoot --json history list --config $configId --world $world
$archive = Read-Host 'backupFile'
& $CLI --data-dir $profileRoot --json verify --config $configId --world $world --backup $archive
& $CLI --data-dir $profileRoot --json --no-network doctor
```

确认校验成功且世界仍然空闲，再预演同一份归档。按第 9 步核对目标、文件、依赖和模式。

```powershell
& $CLI --data-dir $profileRoot --json restore --config $configId --world $world --backup $archive --mode clean --dry-run
```
