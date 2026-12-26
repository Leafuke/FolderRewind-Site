---
title: "Compare two files or folders with TextRewind"
description: "Compare configuration files and folders in Tools, verify file contents, resolve text conflicts, save separate copies and check preview limits for long files."
reviewed_baseline: "1.11.5-api3.28"
---

# Compare two files or folders with TextRewind

[TextRewind 0.3.0](https://github.com/Leafuke/FolderRewind-Plugin-Text/releases/tag/v0.3.0) requires Plugin API 3.28, available in FolderRewind 1.11.5. Under **Settings → Plugin center → Browse**, find and install TextRewind, then select **Enable now**. Open **Tools** without creating a backup project. If the tools are missing, [check the plugin state](/docs/plugins/using-plugins).

## Find changes in a configuration file {/* #compare-files */}

1. Open **Tools → Compare text**. Put the original on the left and the edited version on the right. Open or drop a file, or paste text on either side.
2. Start with all ignore options off. Choose **Compare text**. For a quick test, compare `level=1` with `level=2`. You should see one modified line.
3. To isolate formatting changes, try ignoring whitespace, case or blank lines one at a time. Check again with whitespace visible when indentation matters.

## Verify a folder copy {/* #compare-folders */}

Open **Compare folders** and select the two directories. Turn on **Verify file contents** before choosing **Compare folders** to check a copy. With verification off, the tool only checks size and modification time. **Likely identical** still needs a content check.

Filter by path or extension and show only differences. Check one-sided files, type changes and skipped links separately. Select a regular text file present on both sides to compare its contents. Folder comparison reads files without synchronizing either directory.

## Save a merge or conversion separately {/* #merge */}

- In **Three-way text merge**, supply the common base, your version and the incoming version. Choose **Analyze merge**, resolve each conflict, preview the result and select **Save a copy**. Test the new file before replacing anything.
- In **Inspect and convert text**, review the encoding, line endings and final newline. Choose the output format, select **Inspect and preview** and check both previews. Save a copy to leave the original intact.

## Long files and preview limits {/* #limits */}

Standalone text tools accept UTF-8 or BOM-marked UTF-16 files up to 2 MiB and 100,000 lines. For very long lines, you may see only the area around the first change. Ellipses mark omitted content.

In [history comparisons](/docs/guides/history-timeline) for ordinary folders, the default preview reads the first 512 KiB on each side. Export the full files to verify differences beyond the preview. Finish any [branch merge](/docs/guides/history-branches) drafts before updating the plugin because drafts depend on the original package.

## Read older backups {/* #storage */}

Comparing files does not require [experimental semantic backup](/docs/guides/semantic-backup). If your project already uses TextRewind’s `content-bundle` v1 format, keep its archives and dependencies and check for a compatible reader before disabling the plugin.
