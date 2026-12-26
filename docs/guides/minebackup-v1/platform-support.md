---
sidebar_position: 2
title: 平台支持与安装边界
description: MineBackup 的 Windows、Linux、macOS 桌面与命令行支持范围、发行包形式、安装前置条件及运行边界说明
reviewed_baseline: "minebackup-1.17.0"
---

# 平台支持与安装边界

下面列出 [MineBackup 1.17.0 正式发布](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0)的安装包。用窗口管理世界选桌面版，通过终端或系统任务运行选 CLI。

## 支持矩阵

| 系统要求 | 桌面端 | CLI |
| --- | --- | --- |
| Windows 10 22H2 或 Windows 11，x64 | `MineBackup-windows-x64.exe` | `MineBackup-CLI-1.17.0-windows-x64.zip` |
| Ubuntu 24.04+ 或 Debian 13+，x86_64 | `minebackup_1.17.0_amd64.deb` 或 `MineBackup-1.17.0-x86_64.AppImage` | `minebackup-cli_1.17.0_amd64.deb` 或 `MineBackup-CLI-1.17.0-linux-x64.tar.gz` |
| macOS 15+，Apple 芯片 | `MineBackup-1.17.0-macos-arm64.dmg` | 此版本未提供正式 CLI 包 |

Linux 构建基于 glibc 2.39。Ubuntu 22.04 和 Debian 12 不在支持范围内。下载同一版本的 `SHA256SUMS`，比对同名文件的 SHA-256。不一致时停止安装。继续[安装与首次运行](./installation.md)。

## 核心能力与桌面能力是两回事

Linux 桌面服务会报告 `Available`、`Unavailable`、`PermissionRequired` 或 `Failed` 等状态，并给出原因。缺少托盘宿主、门户或快捷键权限时：

1. 确认主窗口可以打开，在测试世界完成一次本地备份，核对历史并试还原。
2. 分别检查托盘、通知和快捷键。遇到 `PermissionRequired` 时查看桌面会话的授权设置。遇到 `Unavailable` 或 `Failed` 时记录功能名和原因，再查[诊断日志](./logging-and-diagnostics.md)。

## macOS 首次启动

当前 DMG 为 arm64、ad-hoc 签名且未进行 Apple 公证。首次打开如果被系统拦截，请在 **系统设置 → 隐私与安全性** 中选择“仍要打开”。

不要关闭 Gatekeeper，也不要使用 `xattr` 删除隔离标记来绕过系统安全检查。

## KnotLink 的平台差异

KnotLink 联动的核心协议跨平台一致，但服务发现和安装方式不同：

- Windows 检查 App Paths 和 32/64 位卸载注册表视图，并要求 KnotLinkService 3.2.0.0 或更高版本。
- Linux 通过 dpkg 信息发现服务，服务由 systemd 管理。
- macOS 通过 Installer receipt 发现服务，服务由 launchd 管理。

MineBackup 可以在向导或设置页下载并校验官方服务包，然后交给系统安装器；剩余安装步骤仍由用户完成。联动模组最低版本和热流程见 [游戏联动](/docs/guides/minebackup-v1/knotlink-integration)。

## Windows Service Mode 与 CLI 的边界

无人值守备份可以使用 [CLI 作业](./cli/jobs.md)；长期监听游戏联动可以运行 [serve](./cli/serve.md)。旧安装留下的 Windows 服务见[处理指南](./service-mode.md)。

## 安装后的最小验证

1. 启动程序并确认配置档位置可写。
2. 创建一个只含一个世界的普通配置。
3. 确认内置或手动指定的 7-Zip 可执行文件可以运行。
4. 完成一次 Full 备份。
5. 在测试目录或测试世界执行一次还原。
6. 最后再启用热键、托盘、云同步或联动服务。
