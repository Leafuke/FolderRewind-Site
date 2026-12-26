---
sidebar_position: 2
title: "Install and manage plugins"
description: "Install an official or local plugin through Plugin center, enable TextRewind, check its tools and troubleshoot updates or missing support for older backups."
reviewed_baseline: "1.11.5-api3.28"
---

# Install and manage plugins

<span id="installing-and-managing-plugins" />

Open **Settings → Plugins → Open plugin center** and check **Installed**. FolderRewind 1.11.5 includes MineRewind. The steps below use TextRewind 0.3.0, which you install separately.

<span id="1-install-from-plugin-marketplace" />
<span id="installation-methods" />
<span id="official-catalog" />

## Install from the official catalog

![Find TextRewind in the official catalog in Plugin center.](/img/docs/v1-11-5/plugins-1115-en-light-1604.webp)

1. Search **Browse** for `TextRewind`. Open its details and check the author, version and source. Under **Technical details**, check the architecture and Plugin API 3.28. When offline, you may see a saved catalog.
2. Choose **Install**. New plugins start disabled. If you trust this plugin, choose **Enable now** or turn it on later under **Installed**.
3. Check the plugin state. If prompted, finish pending work and restart the app. Open **Tools → Compare text** and check for two input areas. See [Compare two files or folders](/docs/plugins/textrewind).

<span id="2-local-zip-install" />
<span id="local-install" />

## Install a local package

Download the `.frplugin` and corresponding `.sha256` from a trusted author. In the download folder run `Get-FileHash .\MyPlugin-1.0.0.frplugin -Algorithm SHA256` using the actual filename. Stop if the digest differs. Choose **Install from file…**. FolderRewind checks the package structure, declarations, settings and entry assembly.

Current packages place `manifest.json`, the settings schema and entry DLL at the root. Authors of older v2 plugins provide compatible packages; see [plugin migration](/docs/plugins/developing/migration-v2-v3).

<span id="enable-and-disable" />
<span id="faq" />
<span id="installation-failed" />
<span id="plugin-installed-but-feature-is-missing" />
<span id="related-links" />
<span id="settings-and-transitions" />
<span id="troubleshooting" />

## Settings and runtime state

Under **Installed**, select the plugin, edit its settings and save. If a tool is missing despite the switch being on, check the version, architecture, source and diagnostics under **Technical details** and look for loading errors in the log. Safe mode retains your choice but suspends plugins until a normal restart.

Plugin code runs with current-user permissions. Consider its source and service declarations when choosing extensions.

<span id="upgrade-and-rollback" />
<span id="updates-and-rollback" />

## Update and roll back

Check versions under **Updates**. Finish tasks and merge drafts that depend on the plugin before updating. If loading fails, record the version and error and follow recovery prompts. **Advanced management → Reinstall this version** reinstalls that same version. It cannot downgrade a plugin.

Get updates for a local package from its author. Before rolling back, check that the older version reads the new settings and backup formats. Keep copies of your configuration and archives. Avoid replacing DLLs by hand.

## Uninstall

Open **Advanced management** in the plugin details. Review how settings and private data will be handled before uninstalling. Deleting private data is a separate action. Existing backups and history remain. To restore a plugin-specific format, install and enable a plugin that can read it.

Restart to finish recovery after an interrupted uninstall. If a feature is missing, check runtime state, API, architecture, settings, services and source kind, then read plugin diagnostics and logs.
