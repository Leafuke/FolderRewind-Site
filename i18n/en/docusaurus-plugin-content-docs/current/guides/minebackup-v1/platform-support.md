---
sidebar_position: 2
title: Platform Support and Installation Boundaries
description: MineBackup desktop and CLI support ranges, distribution forms, and installation boundaries
reviewed_baseline: "minebackup-1.17.0"
---

# Platform Support and Installation Boundaries

These packages are available for [MineBackup 1.17.0](https://github.com/Leafuke/MineBackup/releases/tag/v1.17.0). Use the desktop app to manage worlds in a window or the CLI for a terminal or scheduler.

## Support matrix

| System requirements | Desktop | CLI |
| --- | --- | --- |
| Windows 10 22H2 or Windows 11, x64 | `MineBackup-windows-x64.exe` | `MineBackup-CLI-1.17.0-windows-x64.zip` |
| Ubuntu 24.04+ or Debian 13+, x86_64 | `minebackup_1.17.0_amd64.deb` or `MineBackup-1.17.0-x86_64.AppImage` | `minebackup-cli_1.17.0_amd64.deb` or `MineBackup-CLI-1.17.0-linux-x64.tar.gz` |
| macOS 15+, Apple silicon | `MineBackup-1.17.0-macos-arm64.dmg` | No official CLI package in this release |

Linux builds require glibc 2.39 as a baseline. Ubuntu 22.04 and Debian 12 are outside the supported range. Download `SHA256SUMS` from the same release and compare the SHA-256 hash for the exact filename. Stop on a mismatch. Continue to [installation and first launch](./installation.md).

## Core capability is separate from desktop integration

Linux desktop services report states such as `Available`, `Unavailable`, `PermissionRequired`, or `Failed`, together with a diagnostic. If a tray host, portal, or shortcut permission is missing:

1. Check that the main window opens. Back up a test world locally, find it in history and try restoring it.
2. Check the tray, notifications and shortcuts individually. For `PermissionRequired`, review desktop permissions. For `Unavailable` or `Failed`, record the feature and reason and check the [diagnostic log](./logging-and-diagnostics.md).

## First launch on macOS

The current DMG is arm64, ad-hoc signed, and not Apple-notarized. If macOS blocks the first launch, use **System Settings → Privacy & Security → Open Anyway**.

Do not disable Gatekeeper or remove quarantine metadata with `xattr` to bypass the system security check.

## KnotLink platform differences

KnotLink’s core protocol is cross-platform, but service discovery and installation differ:

- Windows checks App Paths and both 32-bit and 64-bit uninstall registry views, and requires KnotLinkService 3.2.0.0 or newer.
- Linux discovers the service through dpkg information; the service is managed by systemd.
- macOS discovers the service through the Installer receipt; the service is managed by launchd.

MineBackup can download and verify the official service package from the wizard or Settings, then open the platform installer. The user completes the remaining installation steps. See [game integration](/en/docs/guides/minebackup-v1/knotlink-integration) for the mod minimum version and hot workflows.

## Windows Service Mode and CLI boundary

Use [CLI jobs](./cli/jobs.md) for unattended backups and [serve](./cli/serve.md) for a persistent profile runtime. See [legacy Windows services](./service-mode.md) for old installations.

## Minimum post-install verification

1. Start the application and confirm that the profile location is writable.
2. Create a normal configuration containing one world.
3. Confirm that the bundled or selected 7-Zip executable can run.
4. Complete one Full backup.
5. Restore once in a test directory or test world.
6. Only then enable hotkeys, tray integration, cloud synchronization, or KnotLink.
