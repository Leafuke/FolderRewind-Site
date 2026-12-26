---
sidebar_position: 3
title: "Templates and backup presets"
description: "Save tested compression, filtering, automation and retention as a preset, combine it with folders or discovery and check plugin dependencies."
reviewed_baseline: "1.11.5-api3.28"
---

# Templates and backup presets

Use a template when several projects need the same compression, filters or retention rules. A template carries settings. To bring your actual files and history to another PC, use [data migration](/docs/guides/data-migration).

<span id="when-templates-are-useful" />
<span id="templates-and-backup-presets" />
<span id="save-and-create" />
<span id="save-the-current-config-as-a-template" />
<span id="build-templates-from-proven-configs" />
<span id="how-path-rules-help" />
<span id="provider-targeting" />
<span id="create-a-config-from-a-template" />
<span id="recommended-workflow" />
<span id="template-first-automate-later" />

## Save and use a preset

1. Open a project that you have tested. In project settings, choose **Save as template**. Give it a name, an author and a short description of what to include.
2. Create a project using that template. Choose the actual source folders and a backup destination outside them. For a game, check the detected account and save folders before accepting a preset.
3. Check the file preview, exclusions, retention count and automatic triggers. Make a backup and [test a restore](/docs/getting-started/first-restore) before leaving it to run on a schedule.

<span id="minecraft-enhanced-experience-preset" />
<span id="templates-and-plugins" />
<span id="manage-local-templates" />
<span id="re-check-templates-after-major-upgrades" />
<span id="dependencies-and-maintenance" />
<span id="related-links" />

## Manage and check

Open **Settings → Template data → More template actions → Manage templates** to review, edit or copy local templates. Check path rules and required plugins on each computer. If the template cannot locate a folder, select the source yourself or choose another template.

For reusable files and codes see [sharing templates](/docs/guides/template-sharing). To set up game integration, see the [Minecraft starter preset](/docs/guides/minecraft/quick-start).

## Development preview

Builds with Backup recipes use [a separate workflow](/docs/preview/recipes). Recipe files (`.frrecipe.json`) and recipe codes are separate from 1.11.5 templates.

- <span id="start-with-a-concrete-goal" />[Start with a concrete goal](/docs/preview/recipes#start-with-a-concrete-goal)
- <span id="organize-data-and-policies" />[Organize data and policies](/docs/preview/recipes#organize-data-and-policies)
- <span id="create-projects-in-stages" />[Create projects in stages](/docs/preview/recipes#create-projects-in-stages)
- <span id="update-existing-projects" />[Update existing projects](/docs/preview/recipes#update-existing-projects)
