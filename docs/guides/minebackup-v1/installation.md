---
sidebar_position: 3
title: 安装与运行前准备
description: MineBackup 桌面 GUI 与无界面 CLI 的安装步骤、平台依赖、权限要求和首次检查指南
reviewed_baseline: "minebackup-1.17.0"
---

# 安装与运行前准备

本页适用于 MineBackup 1.17.0。先在独立的测试世界验证一次本地备份和还原，再启用热备份、云归档或自动化。旧配置档请先读[升级顺序](./data-and-migration.md#upgrade)。

## 选择你的安装方式

<span id="gui-下载与运行" />

### A. Desktop GUI

按[平台表](./platform-support.md)选择桌面安装包。如果使用图形界面，备份和还原无需另装 CLI。

### B. Headless CLI / Server

VPS、NAS 或无图形桌面的服务器请从同一份[平台表](./platform-support.md)选择 CLI 包。解压或安装后，在终端运行 `minebackup-cli --version`，确认显示 1.17.0。然后按[服务器首次备份](./cli/quick-start.md)完成一次校验与还原预演。

## 选择桌面安装包

从 [1.17.0 发布页](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0)取回对应文件和 `SHA256SUMS`，核对同名条目。Windows 用户可在下载目录运行下列命令。校验值不一致时不要打开文件。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\MineBackup-windows-x64.exe
```

## 压缩工具

MineBackup 把 7-Zip 作为备份引擎使用。当前版本通常会按以下优先级解析：

1. 程序资源中的内置 `7za.exe` 或平台对应资源。
2. 设置中已经保存的用户指定路径。
3. 系统中可探测到的 7-Zip 安装。

如果设置页显示的路径不可用，请重新选择压缩程序并保存。不要只根据“设置可以打开”判断备份一定能成功；至少应执行一次测试备份。

云归档还需要单独配置 rclone。rclone 不随 MineBackup 分发，可在用户确认后由程序下载、校验并安装受管理版本，详见[云归档](/docs/guides/minebackup-v1/cloud-archive)。

<span id="首次启动会做什么" />

## 首次启动

向导会查找 Java、基岩版和支持的启动器实例。勾选要备份的实例，或点击“手动添加”选择目录，然后选择存档目录以外的备份位置。确认后，每个实例都有自己的备份配置和子目录。如果已有旧格式的数据，应先完成[配置档升级](./data-and-migration.md#upgrade)。

## 安装前的目录规划

至少准备两个可写位置：

- **存档根目录**：只放要管理的世界或目标文件夹的父目录。
- **备份根目录**：用于保存归档和 MineBackup 元数据，最好与源目录分盘。

热备份可以额外指定 `snapshotPath` 作为快照临时目录。它需要有足够空间和稳定的写权限；不要把它放在会被自动清理的短生命周期目录中，除非你确认每次任务都能在同一会话内完成。

## 首次运行检查清单

在创建配置前确认：

1. 当前用户可以读取存档根目录。
2. 备份根目录和快照目录（如果使用）可写。
3. 目标磁盘有足够空间。
4. 安全软件不会拦截 MineBackup 或 7-Zip 子进程。
5. 若使用 Minecraft 热流程，已准备兼容的联动模组和 KnotLinkService。
6. 若使用 macOS/Linux，已经确认当前桌面会话允许需要的通知、托盘或快捷键能力。

## 安装后最小自检

1. 打开设置并确认当前配置档模式。
2. 创建一套只包含一个世界的普通配置。
3. 确认压缩工具探测成功。
4. 使用 Full 模式完成一次手动备份。
5. 在测试目录或测试世界中执行一次还原。

接下来按[创建配置](./first-config.md)、[首次备份](./first-backup.md)和[首次还原](./first-restore.md)做一次练习。无人值守备份见 [Windows 任务计划](./cli/windows-task-scheduler.md)。
