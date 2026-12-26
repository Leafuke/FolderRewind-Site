---
sidebar_position: 1
title: "Installation"
description: "Install FolderRewind from Microsoft Store or GitHub, choose x64 or ARM64, verify the package and find the data directory for your channel."
reviewed_baseline: "1.11.5-api3.28"
---

import InstallationPaths from '@site/src/components/InstallationPaths';

# Installation

<span id="system-requirements" />
<span id="installation-guide" />

FolderRewind supports Windows 10 version 1809 or later and Windows 11. Install through Microsoft Store or download a Setup package from GitHub.

<span id="choose-a-channel" />
<span id="option-1-microsoft-store" />

## Microsoft Store

Open [Microsoft Store](https://apps.microsoft.com/detail/9nwsdgxdqws4) and install the app. The Store manages later updates. Store and GitHub releases have their own publication schedules; check About in the app for your installed version.

<span id="github-setup-package" />

<span id="option-2-msi" />
<span id="option-3-msix-sideload-package" />
<span id="setup-exe" />
<span id="historical-packages" />

## GitHub Setup package {/* #verify-setup */}

1. Open the [1.11.5 release](https://github.com/Leafuke/FolderRewind/releases/tag/v1.11.5). Under **Assets**, choose `FolderRewind_1.11.5.0_Setup_x64.exe` for an Intel or AMD PC, or `FolderRewind_1.11.5.0_Setup_arm64.exe` for Windows on ARM.
2. Download the matching file ending in `.exe.sha256` into the same folder. Keep both names unchanged.
3. Open PowerShell in that folder and run the following block. At the prompt, type the exact name of the downloaded EXE without quotes. Continue only if it prints **OK**. If either file is missing or the values differ, stop and download both files again from the same release.

```powershell
& {
    $ErrorActionPreference = 'Stop'
    $setup = Read-Host 'Setup file name'
    $expected = ((Get-Content -LiteralPath "$setup.sha256" -Raw).Trim() -split '\s+')[0]
    $actual = (Get-FileHash -LiteralPath $setup -Algorithm SHA256).Hash
    if ($actual -ne $expected) { throw 'SHA-256 mismatch' }
    'OK'
}
```

4. Run the installer and choose the installation path and scope in the English or Chinese wizard. The default is `%LOCALAPPDATA%\Programs\FolderRewind` for the current user. Installation for all users requires administrator access.

Setup includes the .NET and Windows App SDK runtimes. The installer currently has no production code signature, so Windows may show an unknown-publisher or SmartScreen prompt. Download from the official project Release and verify its checksum. You can download an upgrade directly if an older client's updater has yet to find Setup packages.

<span id="data-directories-and-channel-switching" />
<span id="next-steps" />
<span id="upgrading-from-an-older-release" />
<span id="validate-immediately-after-installation" />
<span id="requirements-and-data-paths" />

## Data directories and channels

For the Store path, replace `<PackageFamilyName>` with the value printed by this PowerShell command. If there is no result, check the Windows account and the installation channel first.

```powershell
(Get-AppxPackage -Name Leafuke.FolderRewind).PackageFamilyName
```

<InstallationPaths />

Project settings, plugins, history repositories, logs and local state live in the app data directory. Backup files use the storage location selected for each project. Allow additional disk space for backups and restore staging.

When switching channels, exit the original app, keep its data directory and archives, then migrate configuration, history and source paths into the new installation. Choose one channel for everyday protection of the same sources. See [data migration](/docs/guides/data-migration). Uninstalling keeps settings by default, with an option to clear current-user settings.

Continue with [your first backup](/docs/getting-started/first-backup).
