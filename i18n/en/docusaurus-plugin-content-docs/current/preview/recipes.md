---
sidebar_position: 3
title: "Create and manage projects with backup recipes"
description: "Group worlds, mods or other data into independent projects. Mix version history and folder copies, apply a recipe in stages and choose which updates to sync."
reviewed_baseline: "development-recipes"
---

# Create and manage projects with backup recipes

Using the 1.11.5 release? See the [stable guide](/docs/guides/templates).

This guide covers the development build with recipe support. Legacy templates and presets cannot be imported directly. An existing project can serve as the starting point for a new recipe.

A **game instance** is a separate game installation or profile. A **recipe instance** records one application of a recipe, including linked projects and items you have yet to finish.

## Start with a concrete goal

Suppose you have two game instances with three worlds each and one shared mods folder. You want separate world histories for each instance plus a plain copy of mods. Add two outputs to one recipe and choose how each groups and stores data.

| Goal | Group projects by | Result |
| --- | --- | --- |
| World history per instance | One project per instance | 2 projects with 3 worlds each |
| If each world needs its own history | One project per resource | 6 projects with 1 world each |
| A single copy of shared mods | One combined project | 1 project, with the shared folder selected once |

Combining the first and third rows gives you three projects. **Version history** lets you return to an earlier point in time. A **folder copy** stores plain files without archive encryption or version history. Files removed at the source can remain in the copy. Copies have no automatic cloud upload.

## Organize data and policies

1. Start a new recipe or extract one from an existing project. Infer discovery rules or leave folders for manual selection. If the project uses regular expressions, first check whether relative filters can express the same scope.
2. In the editor, add each intended output. Set its grouping, storage mode and policy. A suggested interval leaves scheduled tasks off. A retention count of `0` removes the count limit.
3. Use separate data groups for worlds, settings, mods and other resources. Mark a group as required if the project needs its data to be complete. Leave other groups optional. Choose a folder manually or use a plugin, Ludusavi or a [custom discovery definition](/docs/preview/discovery). Install and enable any required plugin.
4. Save locally and check the outputs and groups in the details. Bump the version when editing a saved recipe. After editing embedded rules, bump both the definition and recipe versions. To maintain a separate variant, make a copy and check its new ID.

## Create projects in stages

Apply the recipe and check accounts, source paths and relative includes. Select folders or supply a root and rescan. If several sources appear to overlap, compare the actual files before deciding whether to keep them.

Select the projects to create in the preview. Leave unfinished items pending if a launcher, plugin or drive is unavailable. Resume under **Instances → Continue setup** later. Use **Skip** for projects you have decided to leave out. You can save just the instance if nothing is ready yet.

Check each destination and file scope in the setup wizard before confirming. Run a backup and test a restore in a separate location before setting up [automation](/docs/guides/automation).

## Update existing projects

A recipe instance records the version used, links to projects and pending work. After importing another recipe or definition version, open **Instances → Recipe and definition versions → Compare and select**. Review new, missing or changed folders. You can create additional outputs in stages.

For existing projects, select **Sync existing projects** and review the previous settings, local changes and proposed values. Select the policies you want. Confirm changes to source scope separately, especially new accounts and narrower scopes. Before splitting or merging projects or changing storage mode, check your backups and plan those changes separately.

Detaching a project leaves it available independently. Removing the instance discards its links and pending state. Check whether you need to resume work first.

See [sharing and the official catalog](/docs/preview/sharing) to reuse a recipe on another PC and [discovery and tracking](/docs/preview/discovery) to check for new worlds and instances.
