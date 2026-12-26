---
sidebar_position: 7
title: "Official Catalog and plugin updates"
description: "Publish catalog entries that bind versions, URLs and hashes, and understand trusted updates, compatibility checks and rollback responsibilities."
reviewed_baseline: "1.11.5-api3.28"
---

# Official Catalog and plugin updates

Publish catalog entries that bind versions, URLs and hashes, and understand trusted updates, compatibility checks and rollback responsibilities.

## Update authority

The independent official Catalog supplies fixed versions and artifact declarations. GitHub Releases hosts those assets, and the repository field links to the project.

The Host matches PluginId and compares SemVer 2.0 precedence. Download and installation verify exact URLs, SHA-256, API, architectures and declarations. Follow the publication steps below.

<span id="recommended-workflow" />

## Author workflow

Update product version, build immutable .frplugin/checksum and upload fixed-tag assets. Verify public bytes before submitting a catalog source entry. Catalog CI validates the package and generates public/catalog.v1.json. Document API requirement changes independently of app versions.

<span id="notes" />

## Update transaction

Updates preserve Enabled Intent, drain operations and keep current/previous known-good payloads plus recovery journals. Reject incompatible/static-invalid candidates without executing them. Follow RequiresRestart when reported.

<span id="related-links" />

## Manual distribution

Manual packages undergo the same checks and retain Manual provenance. Equal IDs/names cannot confer Official status. Explain maintenance/compatibility and use local install rather than overwriting assemblies.

## Review a catalog change

Compare the [TextRewind source entry](https://github.com/Leafuke/FolderRewind-Plugin-Catalog/blob/main/source/com.folderrewind.textrewind.json) with the packaged `manifest.json`.

- For a display fix with unchanged declarations, update the product version, fixed asset URL and SHA-256. Download the asset again and validate the catalog.
- If adding `fileComparison` and raising the API requirement from 3.17 to 3.28, review minimum Host support, services, architectures, formats and strategies. Submit the full declaration change so compatibility checks cover the new requirements.

See the [release workflow](/docs/architecture/releasing) and [local installation](/docs/plugins/using-plugins).
