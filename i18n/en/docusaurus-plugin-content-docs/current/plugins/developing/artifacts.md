---
sidebar_position: 5
title: "Artifact transformation, incrementals and materialization"
description: "Implement immutable artifact transforms, incremental input and isolated materialization, with fixed file views for history and Host-managed dependencies."
reviewed_baseline: "1.11.5-api3.28"
---

# Artifact transformation, incrementals and materialization

<span id="artifact-transformation-materialization-and-version-metadata" />

An Artifact is an immutable payload node managed by the Host. Plugins identify content through an owner-qualified `ArtifactFormatRef` and format version. The Host manages storage protection, dependencies, integrity and lifecycle.

<span id="transform-transactions" />

## Declarations and transformation

Declare formats, transformers, restore strategies and services in the manifest. `IBackupArtifactTransformerCapability` receives Primary, parameters and an expected graph revision. Read inputs through ArtifactRead, create relative files in ArtifactTransformStaging and return an `ArtifactGraphPatch`.

The Host validates formats, dependencies, revision, hashes and staging boundaries before committing. `KeepPrimaryWithWarnings` can retain the core result with diagnostics; `RequireTransform` requires successful transformation.

## Incremental input

With `supportsIncrementalInput`, receive an `ArtifactIncrementalInput` containing the Host-selected capture ID, input kind, boundary fingerprint, baseline version and representation, and added, modified and deleted paths. `Full` and `ChangesOnly` describe physical capture input.

The Host selects a trusted baseline and checkpoint. The plugin builds new reconstruction recipes and dependencies from fixed input while older artifacts remain intact. MineRewind's lossless Full and incremental representations use these capabilities, with world semantic merging declared separately.

<span id="restore-materialization" />

## Materialization and file views

`IRestoreMaterializerCapability` receives a fixed topologically sorted artifact set. Read through ArtifactRead and write relative paths into RestoreMaterializationWorkspace. The Host verifies and applies destination changes, using Overwrite for partial captures.

A materializer can also implement `IArtifactFileViewProvider` to open a read-only `IArtifactFileView` over the fixed dependency closure. File entries contain relative paths, sizes, hashes and recipe references; streams reconstruct through the same decoder. The Host retains read leases until views and streams are disposed, supporting historical comparisons and previews.

<span id="completion-observation" />
<span id="two-metadata-contracts" />

## Completion observation and metadata

`IBackupCompletionObserverCapability` receives committed versions, representations, root Artifacts, graph revision and cloud queue state, and returns observer diagnostics.

`IFolderMetadataCapability` describes the live source. `IVersionMetadataProviderCapability` reads the same stable capture and returns bounded JSON with SchemaId and SchemaVersion, stored with the version.

<span id="verification" />

## Validation

Cover Full and ChangesOnly input, deletion lists, missing dependencies, stale revisions, invalid paths, cancellation and recovery after commit. Load domain-format results in the real application as well. See the [domain merge reference](/docs/plugins/developing/plugin-api#semantic-merge).

## Pair a transform with a restore

Use the [TextRewind 0.3.0 manifest](https://github.com/Leafuke/FolderRewind-Plugin-Text/blob/v0.3.0/TextRewind/manifest.json), an ordinary folder project and a practice directory containing just `options.txt`.

1. Write `level=1`. Record the length and SHA-256. Enable [semantic backup](/docs/guides/semantic-backup) and verify that the `content-bundle` transformer produces a representation owned by `com.folderrewind.textrewind` with format `content-bundle` version `1`.
2. Change the value to `level=2` and back up again. For `ChangesOnly` input, inspect the change list and baseline dependencies. Keep all artifacts required by both versions.
3. Materialize each version with `content-materializer` in isolated workspaces. Check the original hash for the first file and `level=2` for the second. Compare encoding and line endings too.
4. On disposable copies, simulate a missing dependency or incorrect hash. Stop using a representation when its materializer is unavailable or verification fails. On pre-commit cancellation, release temporary files and read leases and check the destination is intact. After commit, follow recovery diagnostics and check what was persisted.
