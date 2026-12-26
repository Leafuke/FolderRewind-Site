---
sidebar_position: 4
title: "Share templates and use official presets"
description: "Export reusable backup policies, import local templates, browse official presets or use a share code, and review paths and plugins in the new environment."
reviewed_baseline: "1.11.5-api3.28"
---

# Share templates and use official presets

To give a friend the same backup policy, export a template. It does not include saved versions. To send files, use [folder delivery](/docs/guides/cloud-recovery#delivery).

<span id="export-a-local-template" />
<span id="import-a-template" />
<span id="local-transfer" />
<span id="before-sharing-a-template" />

## Export and import locally

In **Settings → Template data → More template actions**, choose **Export template** and select a saved template. Save the `.frpreset.json` file and review any paths and notes before sharing.

On the second PC, choose **Import template** under **Template data**. Older `.frtemplate.json` files are also recognized. If there is a conflict, keep both until you have compared the settings. Recheck local paths, accounts and required plugins before [creating a project](/docs/guides/templates).

<span id="share-templates-and-use-official-presets" />
<span id="sharing-importing-and-official-presets" />
<span id="official-templates-and-share-codes" />
<span id="official-index-and-share-codes" />
<span id="mirror-source-and-online-templates" />

## Official presets and share codes

Select **Import official template**, or choose **Use a share code** in the menu. A code has five uppercase letters or digits. Check the author, game and scope before importing. If the catalog is offline, request the exported file from its author.

<span id="prepare-a-template-sharing-package" />
<span id="submit-directly-to-github" />
<span id="submit" />
<span id="related-links" />

## Prepare a public share

Remove personal paths, account names, credentials and private notes. Test the template with an included and an excluded directory. Use **Submit a template** to prepare your contribution. Review the public files and the GitHub permissions before approving submission. Keep the local export while the submission is reviewed.

## Development preview

Builds with Backup recipes use [a separate workflow](/docs/preview/sharing). Recipe files (`.frrecipe.json`) and recipe codes are separate from 1.11.5 templates.

- <span id="transfer-one-file-to-another-pc" />[Transfer one file to another PC](/docs/preview/sharing#transfer-one-file-to-another-pc)
- <span id="look-up-a-share-code" />[Look up a share code](/docs/preview/sharing#look-up-a-share-code)
- <span id="contribute-to-the-community" />[Contribute to the community](/docs/preview/sharing#contribute-to-the-community)
