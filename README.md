# FolderRewind website

The bilingual documentation and release log use Docusaurus. The stable guides target
**FolderRewind 1.11.5** (Host API 3.28), bundled **MineRewind 1.11.5** (API 3.25)
and optional **TextRewind 0.3.0** (API 3.28). The public SDK is 3.28.0. Both
compatibility examples still target SDK 3.17.0. MineBackup guides target 1.17.0.
Keep unreleased backup recipes under `docs/preview/` and its English mirror.
Historical posts retain their original release details.

## Develop and check

Use Node.js 24. Plugin examples also require .NET 10 and Python 3.10+.

```powershell
npm ci
npm run start
# English development preview:
npm run start:en
```

Keep Chinese files in `docs/` and English counterparts in
`i18n/en/docusaurus-plugin-content-docs/current/` aligned. Preserve existing routes
and anchors or supply a redirect when consolidating a guide.

```powershell
npm run check:all
```

This runs translation, release and search tests, bilingual parity, types, contracts, images, SEO,
both production locale builds and built route/anchor checks. `npm run serve`
previews the result in `build/`. CI also runs `pwsh -File scripts/check-doc-snippets.ps1`
with PowerShell 7 and Bash to check shell and JSON examples without executing them.
On Windows the script detects Git for Windows, or you can pass `-Bash` with its path.

## Public SDK examples

Examples reference the public Abstractions package. Tutorial code blocks read
their actual source files.

```powershell
$env:NUGET_PACKAGES = Join-Path (Get-Location) 'artifacts/public-sdk-packages'
dotnet restore examples/plugins/MinimalPlugin --source https://api.nuget.org/v3/index.json --no-http-cache
dotnet restore examples/plugins/GameRewind --source https://api.nuget.org/v3/index.json --no-http-cache
node scripts/pack-plugin.mjs MinimalPlugin
node scripts/pack-plugin.mjs GameRewind
# To package your own class library, pass its .csproj path instead of an example name.
$hostRef = (Get-Content audit/baseline.json -Raw | ConvertFrom-Json).hostRef
$hostSource = Join-Path (Get-Location) "artifacts/host-$hostRef"
New-Item -ItemType Directory -Force -Path $hostSource | Out-Null
git -C .. archive --format=tar --output="$hostSource/host.tar" $hostRef
tar -xf "$hostSource/host.tar" -C "$hostSource"
node scripts/check-doc-contracts.mjs "$hostSource"
dotnet run --project tools/ExampleValidation "-p:HostRoot=$hostSource" -- artifacts/examples
```

The archive commands assume the parent directory is the Host repository. With a
standalone checkout, set `$hostSource` to an existing Host checkout instead.
Use the exact Host commit in `audit/baseline.json` for Runtime validation. CI
checks out that commit. `HostRoot` points to the checkout containing `src/`.

## Release and screenshots

`audit/baseline.json` stores reviewed Host/API/SDK versions, separate public and
bundled plugin hashes, exact release tags and original anchors. `audit/pages.json`
indexes the documentation. Local reports and raw captures go in ignored
`artifacts/`.

```powershell
npm run check:release
python scripts/prepare-screenshots.py --input artifacts/content-refresh-1115/captures
```

The release check restores the public SDK and the example SDK, verifies both Setup
packages against their checksums and checks the published MineRewind and TextRewind
packages against the catalog. Use WinApp CLI with synthetic data for screenshots.
Review both themes and languages and retain the original PNGs and release identity.
The homepage uses the current restore screenshot from the document manifest.
Older homepage scenes retain their original version labels and separate manifest.

`npm run prepare:release` reads reviewed templates and the official publication
date in Asia/Shanghai. Existing posts require an explicit edit. Desktop/game
scenarios are tracked separately with `npm run check:acceptance`.
