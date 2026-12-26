---
sidebar_position: 18
title: 故障排查
description: "按实际故障检查 MineBackup 的配置档、压缩工具、世界绑定和云连接，并找出智能备份链缺少的归档或元数据。"
reviewed_baseline: "minebackup-1.17.0"
---

# 故障排查

先确定问题发生在哪一层，再一次只改变一个变量。排查过程中优先保留配置档、备份包和日志，不要为了“重置”直接删除正在使用的目录。CLI/headless 的命令失败、`profile_busy`、JSON 输出、退出码、serve IPC 和系统调度问题请先看 [CLI 故障排查](/docs/guides/minebackup-v1/cli/troubleshooting)；本页保留 GUI、迁移、云归档和旧运行模式的排查边界。

## 最短排查路径

1. 打开 [日志与诊断](/docs/guides/minebackup-v1/logging-and-diagnostics)，确认版本、平台、当前 profile root 和错误时间点。
2. 检查配置的世界路径、`backupPath`、`snapshotPath`、权限和磁盘空间。
3. 用一个世界执行普通 Full 备份，再在测试副本上执行还原。
4. 最后才叠加 Smart、过滤、自动任务、KnotLink 或云归档。

如果最小配置能完成“Full 备份 → 历史可见 → 还原”闭环，问题通常在原配置的路径、链、过滤或外部联动；如果最小配置也失败，再重点检查平台、工具和权限。

## 1. 启动到了错误的配置档

此配置档中的配置和历史不一定在 EXE 旁边。先确认：

- 是否带有 `--data-dir <absolute path>`；
- Windows/AppImage 旁是否存在 `portable.flag`；
- 运行日志显示的 profile root 是否是期望目录；
- 是否有另一个 MineBackup 实例持有同一配置档的锁。

需要隔离实验时，使用一个新的绝对路径启动 `--data-dir`，不要先删除现有 profile。目录布局和默认位置见[配置档与迁移](/docs/guides/minebackup-v1/data-and-migration)。

## 2. 找不到 7-Zip 或备份立即失败

检查安装页中的压缩工具探测结果：内置工具、系统 PATH 中的 `7z`/`7z.exe` 和手动选择路径都可能成为来源。确认选中的文件存在、当前用户可执行，并且备份目录可写。

先用默认压缩格式完成 Full 备份，再单独改变 LZMA2、Deflate、BZip2、zstd 或压缩级别。移动程序或配置档后，重新检查外部工具路径；配置档位置变化不会自动搬迁你手动指定的工具。

## 3. 游戏运行中备份失败

先保存并退出测试世界，在桌面端备份一次。若离线备份成功，使用“检查游戏联动”和游戏内 `/mb status` 查看绑定的后端与项目。检查归档目录冲突、权限以及保存步骤是否完成。服务端插件若提示无法冻结写入，应停服后备份。

<span id="4-smart-无法创建或提示链异常" />

## 4. Smart 链不完整

从历史中确认归档位置，查找所需 Full、增量归档和 `_metadata` 记录。如果历史显示“仅云端”，先下载缺失的链，再执行校验。从其他机器复制的历史需要绑定到本机世界。[导入历史](./history-and-restore.md)

## 5. 还原后状态不符合预期

先确认选择的归档、世界和还原方式：

- **Clean** 从空目录准备所选版本，应用保留规则。当前独有且没有保留的文件会消失。
- **Overwrite** 从当前世界的副本开始，应用归档链，同名文件仍可能被替换，归档范围外的内容可以保留。
- **Reverse** 用于撤销指定归档带来的变化，依赖链关系和归档仍然存在。
- **Custom** 只应用选定文件，不能自动保证世界整体一致。

Clean 和 Overwrite 都会先在世界目录旁准备并校验文件，确认世界空闲后才替换目录。正常退出游戏，启用 `backupBefore`，记下目标目录和还原前备份。还原外部或局部归档时，先在测试世界核对[保留规则](./filters.md)和[还原方式](./first-restore.md)。

<span id="6-自动任务或-special-config-没有执行" />

## 6. 定时备份没有执行

检查定时器使用的账户、配置档绝对路径和 JobId。用同一账户手动执行一次该作业并查看退出码。以前的 Special Config 需要[改建为作业](./special-mode.md)。

<span id="7-knotlink-联动失败" />

## 7. 游戏联动失败

用 `serve status` 或桌面的“检查游戏联动”确认监听状态，然后在世界中用 `/mb status` 检查来源目录与目标是否匹配。只支持 v2 的组件无法绑定到当前主程序。还原结果待核对时，保留操作 ID 和日志，确认世界状态后再重开。[游戏联动](./knotlink-integration.md)

## 8. 云归档或 rclone 失败

- rclone 不随 MineBackup 程序包分发；使用设置页的受管理安装时，确认用户已授权、版本和 SHA-256 校验通过。
- 检查远端名称、远端路径和本机 `backupPath`，但不要分享凭据文件或命令中的秘密。
- 区分“仅历史记录”和“历史记录 + 备份包”两种云模式；历史记录上传成功不等于备份包已经上传。
- 云端导入的新配置会保持待绑定，必须重新绑定本机世界和备份路径。
- 若单条历史显示云端副本不完整，先恢复元数据或重新上传对应备份包，再尝试从云端恢复。

详细步骤见[云归档](/docs/guides/minebackup-v1/cloud-archive)。

<span id="9-115-迁移显示-pendingdegraded-或-failed" />

## 9. 原有配置档或历史无法读取

先确认打开的是原来的配置档，并保留原件。旧格式需要在过渡版本完成转换，包括已使用的云端仓库。请按[旧格式升级步骤](./data-and-migration.md#upgrade)处理，再导入历史。

<span id="10-旧-windows-服务问题" />

## 10. Windows 留有旧服务

先查看服务属性中的程序和参数，确认服务的归属。新部署使用任务计划程序运行 CLI；旧服务的确认和处理见[旧 Windows 服务](./service-mode.md)。

## 提交诊断信息前

临时启用 Debug，复现一次，导出 **Export Diagnostics**，打开文件确认已脱敏，然后提供：MineBackup 版本、平台、profile mode、相关配置/世界、操作时间、最短复现步骤和 操作 ID。不要上传本地轮转日志中的凭据、远端认证信息或未经检查的路径。
