---
sidebar_position: 20
title: "Discover game saves and application data"
description: "Locate data using manifests, plugins and discovery definitions. Test rules with markers and relative paths, check accounts and decide how to track new instances."
reviewed_baseline: "development-1.11-api3.25"
---

# Discover game saves and application data

This guide covers the development build with recipe support. Check that the accounts and data are yours before choosing what to back up. Start with the default **Discover and notify** mode to review the first few scans.

<span id="game-save-discovery-beta" />
<span id="automatic-game-save-discovery-beta" />
<span id="what-discovery-means" />
<span id="prepare-and-scan" />

## Select discovery sources

- **Ludusavi.** Download or update the manifest, or use a valid local manifest and overrides. Select Steam, GOG or Epic locations and check store accounts and scan roots. Review diagnostics for each location and resource support, especially registry entries.
- **Plugins.** Enable the appropriate plugin. Minecraft discovery can combine known launchers and manually selected locations. See [Minecraft quick start](/docs/guides/minecraft/quick-start).
- **Official discovery definitions.** Open **Backup recipes → Discovery and tracking** and explicitly enable or refresh this source. The app checks the full set before switching local copies. Later scans use local data. Browsing the official catalog or downloading a recipe leaves this setting unchanged.
- **Local definitions.** Enable a definition from its details in the local library. Only one local version of an ID can be enabled at a time. If local and official versions of the same ID differ, disable one source or use a new ID for an independent rule, then rescan.

<span id="minecraft-and-custom-locations" />

## Try a custom rule

Suppose each account has a folder under `Profiles/account-name/Saves` within a directory you choose, and valid save folders contain `.sav` files.

1. Create a definition in the local library. Select **Manually selected folder** as the starting location. You can also infer a rule from an existing project and then edit it.
2. Enter `Profiles/*/Saves` as the relative folder. A whole `*` component matches one directory level. Give the rule a role such as `save` and use the same role in the data group referencing it.
3. Set `*.sav` as the required marker. When several markers are specified, each must match. Markers identify folders. To include only saves, also enter `*.sav` on a line under relative includes. A blank field passes the whole matching folder to subsequent filters.
4. Pick the test folder containing `Profiles` and start **Live test**. Matches refresh as you edit this rule. Check active accounts, accounts with no saves and neighboring folders. The test folder stays on this PC.
5. Save the definition. In a recipe's data group, select **Custom discovery definition** and the desired ID and version. Supply the actual location on each new PC when the rule takes a manual root.

If nothing matches, check the starting location. A running program root needs the specified `.exe` to be running. Store installation roots require the matching game ID. Broad paths, linked folders and inaccessible locations may be skipped. Try narrowing the path and adding specific markers.

<span id="review-and-create" />
<span id="source-scope" />
<span id="acceptance" />
<span id="staged-confirmation-in-193" />

## Check the results and create a project

Select a game and backup set, then inspect accounts, full paths and relative includes. Use **Find matching recipes** to view recipes for this target. When sources point to identical or nested folders, check which files each one covers.

A source can cover a directory or a subset of files. Project filters and plugin policies further narrow the scope. Check the preview and destination before creating the project. Run a backup and test a restore before setting up [automation](/docs/guides/automation).

<span id="discover-again" />
<span id="rediscovery" />

## Decide what happens to new data

In **Backup recipes → Discovery and tracking**, set **New resources in existing instances** and **New instances** separately. For example, get alerts for new worlds but keep a fixed scope for another launcher instance. You can also override tracking for individual projects. These settings cover projects that support discovery, including those created without a recipe.

| Mode | When a scan finds new data |
| --- | --- |
| Fixed scope | Keeps the existing selection. Rescan manually as needed. |
| Discover and notify | Prompts you to review and decide what to add. |
| Track automatically | Adds sources or creates projects when eligible. Ambiguous matches and conflicts still require review. |

When migrating old Minecraft startup discovery settings, disabled options stay off and enabled options switch to notifications. Review and save both settings if you want automatic handling again.

If a scan is incomplete, check its diagnostics first. Previously excluded or deleted sources need individual confirmation. For sets managed by a recipe instance, go to **Instances** and continue setup. Review the sources and scope before [syncing existing projects](/docs/guides/templates). Refreshing official definitions leaves the instance's pinned version intact.
