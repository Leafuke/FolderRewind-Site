---
sidebar_position: 4
title: "Share a recipe or use the official catalog"
description: "Export and import recipes or discovery definitions, look up share codes, resolve version conflicts and contribute through a GitHub Issue or pull request."
reviewed_baseline: "development-1.11-api3.25"
---

# Share a recipe or use the official catalog

This guide covers the development build with recipe support. To send a recipe to a friend, share one `.frrecipe.json` file. Choose a contribution only if you want to publish it for others.

<span id="share-templates-and-use-official-presets" />
<span id="export-a-local-template" />
<span id="import-a-template" />
<span id="export-and-import-locally" />
<span id="local-transfer" />
<span id="sharing-importing-and-official-presets" />

## Transfer one file to another PC

1. Open a recipe or definition in your local library, select **Export** and read the full public preview before saving the file.
2. On the other PC, choose **Backup recipes → Local library → Import file**. A package can be up to 2 MiB. Recreate legacy templates and presets. Missing references, invalid paths or unsupported fields prevent import.
3. Recipes include the exact versions of their custom discovery definitions. Prepare external plugins and the Ludusavi manifest separately. Check actual sources and choose backup locations on the receiving PC. You can enable an imported standalone definition in its details or reference it from a recipe.

If the same ID and version already have different content, the app refuses to overwrite the entry. Ask the author for a new version or save a separate copy with a new ID. Conflicts involving an embedded definition also need a new definition version and updated references.

A package describes discovery rules and backup choices. Saved games, backup history and local authorizations stay on the original PC. For history on a new computer, see [data migration](/docs/guides/data-migration).

<span id="official-templates-and-share-codes" />
<span id="official-presets-and-share-codes" />
<span id="official-index-and-share-codes" />
<span id="mirror-source-and-online-templates" />

## Look up a share code

Search the official catalog by name, author, ID or five-character share code. Starting from a discovery result may limit the list to matching targets. Clear this filter to browse everything. Check requirements and scope before downloading to your library.

A share code identifies the current catalog version of an entry. Keep the original export if you need to reproduce a particular version. Old template codes cannot retrieve new entries. Use local files if the catalog is unavailable or has yet to be published.

A cache notice means the listing may be out of date. The app checks downloaded packages against their digests and catalog metadata. If verification fails, refresh and retry before using the package. Browsing leaves the official discovery source disabled unless you enable it separately. See [discovery and tracking](/docs/guides/game-discovery).

<span id="prepare-a-template-sharing-package" />
<span id="submit-directly-to-github" />
<span id="submit" />
<span id="before-sharing-a-template" />
<span id="prepare-a-public-share" />

## Contribute to the community

**Submissions are public.** Remove usernames, account IDs, machine-specific paths, private notes and credentials. Share only a reviewed package. Try a real target and a folder that should be excluded, then record backup and restore results.

- **Simple submission.** Choose **Contribute** in the details, review the file and save it. After confirmation the app opens the [GitHub Issue form](https://github.com/Leafuke/folderrewind-official-templates/issues/new?template=contribution.yml). In the browser, describe the environment, scope and observed results, paste the entire JSON and submit the Issue yourself.
- **Standard pull request.** For large files or multiple entries, follow the [official repository guide](https://github.com/Leafuke/folderrewind-official-templates/blob/main/README_en.md) to extract versioned sources, run the checks and request review.

A share code appears in the official catalog after review and publication. Contributions require no GitHub token in FolderRewind. To retire an old authorization, clear its local record in discovery tracking and revoke the grant in your GitHub account settings.

<span id="related-links" />

See [managing recipe instances](/docs/guides/templates) to compare scope and policies before applying updates.
