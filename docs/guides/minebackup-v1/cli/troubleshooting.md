---
sidebar_position: 11
title: CLI 故障排查
description: 按症状、命令、错误含义和下一步操作定位 MineBackup CLI 故障，附常见错误码对照与处理建议
reviewed_baseline: "minebackup-1.17.0"
---

# CLI 故障排查

按下面的顺序定位，不要一开始删除 Profile、History 或归档：

```text
调度器
→ CLI
→ Job
→ Config
→ World
→ archive
```

将原始 JSON、标准错误、退出码、`doctor` 输出和日志保留在本机。对外只发[脱敏样本](../logging-and-diagnostics.md)。下面的 Bash 示例沿用同一终端。先输入配置档的绝对路径，列表中有相应对象时，按需要设置变量。

```bash
read -r -p 'Profile path: ' PROFILE
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json job list
```

```bash
read -r -p 'configId: ' CONFIG
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
read -r -p 'world path: ' WORLD
read -r -p 'jobId: ' JOB_ID
```

无作业时可跳过 `JOB_ID`。命令片段中的 `ARCHIVE` 来自目标世界的 `history list`。以下 JSON 只摘录排错所需字段。

## `profile_busy`

**症状**：命令返回 `profile_busy`，退出码为 `3`。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json serve status
minebackup-cli --data-dir "$PROFILE" --json doctor
```

**输出节选** `{"code":"profile_busy"}`。桌面端或另一个一次性命令可能正在占用配置档。正常运行的 `serve` 可以接受同一账户转发的请求。

等待当前任务结束，核对服务账户和配置档路径。请勿直接删除锁文件或停止仍在还原的服务。[判断命令由谁执行](./serve.md)

## `invalid_profile` / `migration_required`

**症状**：`profile validate`、`profile diff` 或 `apply` 返回 `invalid_profile` 或 `migration_required`，通常退出码为 `5`。

**检查命令**：

```bash
minebackup-cli --json profile validate --file server.json
minebackup-cli --data-dir "$PROFILE" --json \
  profile diff --file server.json
```

**含义**：检查诊断指出的格式字段、UUID、引用和路径。云端导入的备份配置可能仍需绑定本机路径。

**下一步**：以 CLI diagnostics 指出的字段为准，保留已有 ID 和未知字段，做最小修改后重新执行 validate → diff → apply dry-run → apply → doctor。不要用 prune 解决普通 schema 错误，也不要把旧 GUI Task/Special Config 字段混进 CLI Job。

## `target_not_found`

**症状**：命令返回 `target_not_found`，退出码为 `4`；常见于 Config、World、Job 或归档不存在。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
minebackup-cli --data-dir "$PROFILE" --json job list
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

**含义**：参数不是当前 Profile 中的规范 ID/相对路径，或本地归档链中的文件已经缺失。

**下一步**：复制 `config list`、`world list` 和 `job list` 的实际值，不要猜显示名称、数组索引或绝对世界路径；检查 `saveRoot`、`backupRoot` 和 History 记录。

## `tool_unavailable`

**症状**：Backup、Verify 或 Restore 返回 `tool_unavailable`，退出码为 `8`。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

**含义**：7-Zip 能力不可用，或启用云后处理时 rclone 不可用/配置不完整。

**下一步**：先看 `doctor` 报告的是内置工具、用户工具、格式能力还是 rclone。确认运行 CLI 的账户能执行工具；`archive.tool` 为空时让 MineBackup 自动发现随包工具。不要把密码或 rclone secret 写入 Manifest。

## `backup_failed`

**症状**：Backup 返回 `backup_failed`，退出码为 `6`。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor

```

**含义**：目标、权限、世界占用、归档工具、磁盘空间或备份链阶段失败；具体原因在 diagnostics/logs。

**下一步**：检查来源权限、备份目录写入、7-Zip 和历史。若需要重试，先确认原任务已结束。用关闭的测试世界进行一次[手动备份](./backup-restore.md)，加全局参数 `--no-network` 可单独检查本地写入。保留旧链，不要切换模式掩盖错误。

## `verification_failed`

**症状**：Verify 返回 `verification_failed`，退出码为 `6`。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

**含义**：选定归档的依赖、元数据或压缩包校验失败。

**下一步**：保存失败归档及日志，找回缺失的 Full、增量归档或元数据。重新校验同一个文件。若无法补齐，改选已验证的其他版本。新建备份无法修复旧链，请勿手改 `state.json` 或历史。

## `restore_failed`

**症状**：Restore 返回 `restore_failed`，退出码为 `7`，或 dry-run 被拒绝。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
minebackup-cli --data-dir "$PROFILE" --json history list --config "$CONFIG" --world "$WORLD"
read -r -p 'backupFile: ' ARCHIVE
minebackup-cli --data-dir "$PROFILE" --json verify \
  --config "$CONFIG" --world "$WORLD" --backup "$ARCHIVE"
```

如果该世界显示 `{"occupied":true,"coldRestoreReady":false}`，先正常停服再检查。只有 `coldRestoreReady` 为 `true` 且选定归档校验通过后才预演。

```bash
minebackup-cli --data-dir "$PROFILE" --json restore \
  --config "$CONFIG" --world "$WORLD" \
  --backup "$ARCHIVE" --mode clean --dry-run
```

**含义**：预演会检查归档链、元数据、目录权限和世界占用。实际还原还可能在替换或回滚阶段失败。

**下一步**：如果实际还原失败，先保持停服，保留目录及日志，核对 `rollbackAttempted` 和 `rollbackSucceeded`。结果不明时不要再次写入。单纯预演失败则修复路径、依赖或占用问题，重新校验和预演。请勿使用 `--confirm` 处理预演失败。

## `partial_success`

**症状**：Job 或网络模式 Backup 返回 `partial_success`，退出码为 `10`。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json job show --job "$JOB_ID"

minebackup-cli --data-dir "$PROFILE" --json history list \
  --config "$CONFIG" --world "$WORLD"
```

**输出节选** `{"code":"partial_success"}`。例如，本机备份成功，云端上传失败。先校验本地归档，再查上传日志。不要为了检查结果重复运行整份作业。

**下一步**：逐个查看 diagnostics，确认每个世界是否都有 History 和 Verify。不要把部分成功当作完整服务器备份，也不要重复启用并行 Job 直到失败层明确。

## `cancelled`

**症状**：返回 `cancelled`，退出码为 `9`。

**检查命令**：

```bash
minebackup-cli --data-dir "$PROFILE" --json serve status
ls -lt -- "$PROFILE/logs"
```

使用 [PowerShell 变量](./windows-task-scheduler.md)时，改用以下命令。

```powershell
& $CLI --data-dir $profileRoot --json serve status
Get-ChildItem -LiteralPath (Join-Path $profileRoot 'logs')
```

**含义**：Ctrl+C、SIGTERM、Ctrl+Break 或 `serve stop` 请求了取消；CLI 会尽量等待已启动备份、子进程树和 IPC/KnotLink 操作收尾。

**下一步**：查看最终 envelope 和日志，确认世界/归档是否处于可继续状态；再次运行前先检查 Profile 是否仍被 Serve 持有。不要用删除临时文件的方式判断取消是否成功。

## World 找不到

始终使用这三步：

```bash
minebackup-cli --data-dir "$PROFILE" --json config list
minebackup-cli --data-dir "$PROFILE" --json world list --config "$CONFIG"
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

按 `saveRoot` → `worlds[].path` → 实际目录权限检查。`worlds[].path` 是相对路径，不是世界显示名称。

## 7-Zip 不可用

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

确认 CLI 实际运行账户、内置工具、归档格式和可执行权限。不要只看 GUI 设置页，也不要因为一次 `profile apply` 成功就假设工具可用。

## Serve 无法启动

```bash
minebackup-cli --data-dir "$PROFILE" --json serve status
minebackup-cli --data-dir "$PROFILE" --json doctor
```

检查：

- 同一个 Profile 是否已有 GUI；
- 是否已有普通 CLI 或另一个 Serve；
- 用户账户是否一致；
- runtime socket/pipe 的本机权限；
- systemd service 或 Task Scheduler 的实际命令和 `--data-dir`。

`serve` 不开放 TCP/UDP 管理端口，不要从网络端口扫描推断它是否启动。

## systemd timer 没有备份

```bash
systemctl status minebackup-serve@server.service
systemctl status minebackup-backup@server.timer
systemctl list-timers 'minebackup-backup@*'
journalctl -u minebackup-backup@server.service
minebackup-cli --data-dir "$PROFILE" --json job show --job "$JOB_ID"
```

按 scheduler → CLI → Job → Config → World → archive 定位。手动 `job run` 失败时先修复 CLI；不要通过修改 timer 频率掩盖 Job 错误。

## Restore 被拒绝

检查：

```bash
minebackup-cli --data-dir "$PROFILE" --json --no-network doctor
```

重点查看 `coldRestoreReady`、世界占用和归档链。停止服务器并重新执行 Restore dry-run；不要建议绕过世界占用保护或直接使用 `--confirm`。

如果症状不在本页，保留原始 JSON、退出码、stderr、Profile logs 和 `doctor` 输出，再回到[命令、JSON 与退出码](/docs/guides/minebackup-v1/cli/reference)核对契约。

## 某个来源整理失败

用 `retention status --config "$CONFIG"` 查看报告。核对 `data.sources` 中该来源的保护原因、空间和恢复路径。等待新的 Full 有时是正常结果。显式整理失败返回 6，部分来源失败返回 10，取消返回 9。[预览整理](./backup-restore.md#retention)
