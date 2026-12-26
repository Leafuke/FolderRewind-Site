import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const baseline = JSON.parse(fs.readFileSync('audit/baseline.json', 'utf8'));
const inventory = JSON.parse(fs.readFileSync('audit/pages.json', 'utf8'));
const errors = [];
const deprecated = /using FolderRewind\.(?:Models|Services)|\bGetSettingsDefinitions\s*\(|\bOnBeforeBackupFolder\s*\(|\bOnAfterBackupFolder\s*\(|\bInitialize\s*\(|IFolderRewindHotkeyProvider|IFolderRewindParameterizedKnotLinkCommandHandler/;
const releaseBaseline = baseline.hostProjectVersion.split('.').slice(0, 3).join('.') + '-api' + baseline.api;
const indexed = new Set(inventory.pages.map(item => item.path));
for (const file of fs.readdirSync('docs', {recursive: true})) {
  const relative = file.split(path.sep).join('/');
  if (!relative.startsWith('superpowers/') && /\.mdx?$/.test(relative) && !indexed.has('docs/' + relative))
    errors.push('Unindexed guide: ' + relative);
}
for (const item of inventory.pages) {
  if (!item.status.startsWith('source-checked') && !item.status.startsWith('historical-')) errors.push(`Unaudited page: ${item.path}`);
  const zh = fs.readFileSync(item.path, 'utf8');
  const en = fs.readFileSync(item.english, 'utf8');
  for (const [file, text] of [[item.path, zh], [item.english, en]]) {
    const {data, content} = matter(text);
    const expectedBaseline = item.reviewedBaseline;
    if (!expectedBaseline) throw new Error('Missing baseline in page inventory: ' + file);
    const preview = item.path.startsWith('docs/preview/');
    if (preview !== expectedBaseline.startsWith('development-'))
      errors.push('Development guide outside its own section: ' + file);
    if (!preview && !item.path.includes('/minebackup-v1/') && item.path !== 'docs/support.md'
        && expectedBaseline !== releaseBaseline) errors.push('Stale release baseline: ' + file);
    if (expectedBaseline === releaseBaseline && item.reviewedHostRef !== baseline.hostRef)
      errors.push('Stale source commit: ' + file);
    if (expectedBaseline.startsWith('development-') && (!item.reviewedHostRef || item.sourceState !== 'working-tree')) errors.push(`Missing development source identity: ${file}`);
    if (data.reviewed_baseline !== expectedBaseline) errors.push(`Missing reviewed baseline: ${file}`);
    if (item.path.includes('minebackup-v1/cli/')) {
      for (const [, shell, block] of content.matchAll(/```(bash|powershell)\r?\n([\s\S]*?)```/g)) {
        if (/<[a-z][a-z0-9._-]*>/i.test(block) || (shell === 'bash' && /\b(Get-ChildItem|Join-Path)\b/.test(block)))
          errors.push('Unusable shell example: ' + file);
        if (/\b(?:restore|verify)\b[^`]*--latest/.test(block) && /--confirm\b/.test(block))
          errors.push('Confirmation must pin its restore target: ' + file);
      }
    }
    for (const match of content.matchAll(/```csharp\r?\n([\s\S]*?)```/g)) {
      if (!item.path.includes('migration-v2-v3') && deprecated.test(match[1])) errors.push(`Legacy plugin C# contract: ${file}`);
    }
  }
  const wire = text => [...text.matchAll(/```text\r?\n([\s\S]*?)```/g)].map(m => m[1]).filter(t => /^cmd=/m.test(t)).map(t => t.trim());
  if (JSON.stringify(wire(zh)) !== JSON.stringify(wire(en))) errors.push(`Translated wire examples differ: ${item.path}`);
}
for (const name of ['MinimalPlugin', 'GameRewind']) {
  const root = path.join('examples/plugins', name);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  const project = fs.readFileSync(path.join(root, `${name}.csproj`), 'utf8');
  if (manifest.manifestVersion !== 3 || `${manifest.pluginApi.major}.${manifest.pluginApi.minor}` !== (baseline.exampleApi ?? baseline.api))
    errors.push(`Example API drift: ${name}`);
  if (!project.includes(`Version="${baseline.exampleSdk ?? baseline.sdk}"`) || /ProjectReference|HintPath|Microsoft.UI.Xaml/.test(project))
    errors.push(`Example SDK boundary drift: ${name}`);
}
const kinds = ['Discovery','ConfigReconciliation','FilePolicy','BackupScope','BackupConsistency','FolderMetadata','RestoreCoordinator','PluginCommand','KnotLinkIntegration','ProviderStateMigration','BackupArtifactTransformer','BackupCompletionObserver','RestoreMaterializer','VersionMetadataProvider','RestoreStagingPreparation','SpatialPreview','SpatialComparison','SpatialScopeSelection','MergeProvider',
  'BackupRunCoordination','StoppedSourceProtection','StandaloneSpatialTransfer','FileComparison'];
const required = ['LIST_VERSIONS', 'version_id', 'file', 'GET_IMPORTANCE', 'MARK_IMPORTANT',
  'command_completed', 'command_failed', 'command_error'];
// CI supplies the exact released source. The site can still be built independently.
if (process.argv[2]) {
  const source = file => fs.readFileSync(path.join(process.argv[2], 'src', file), 'utf8');
  const contract = source('FolderRewind.Plugin.Abstractions/KnotLinkCoreCommands.cs');
  const signals = source('FolderRewind/Services/KnotLink/KnotLinkFuncListService.cs');
  const manifest = source('FolderRewind.Plugin.Abstractions/Manifest.cs');
  const capabilityBody = manifest.match(/enum PluginCapabilityKind\s*\{([^}]+)\}/)?.[1];
  if (!capabilityBody) throw new Error('Could not read the pinned capability enum');
  const actualKinds = [...capabilityBody.matchAll(/(\w+)\s*=\s*\d+/g)].map(match => match[1]);
  for (const kind of actualKinds) if (!kinds.includes(kind)) errors.push('Undocumented capability: ' + kind);
  for (const kind of kinds) if (!actualKinds.includes(kind)) errors.push('Obsolete capability: ' + kind);
  const names = [...contract.matchAll(/\b(?:Add|Input|Choice)\("([\w]+)"/g)].map(m => m[1]);
  if (!names.includes('LIST_VERSIONS') || !names.includes('version_id') || !signals.includes('"command_completed"'))
    throw new Error('Could not read pinned commands, arguments or lifecycle signals');
  required.push(...names, ...[...signals.matchAll(/"(command_\w+)"/g)].map(m => m[1]));
}
for (const base of ['docs', 'i18n/en/docusaurus-plugin-content-docs/current']) {
  const api = fs.readFileSync(path.join(base, 'plugins/developing/plugin-api.md'), 'utf8');
  const commands = fs.readFileSync(path.join(base, 'plugins/knotlink-commands.md'), 'utf8');
  for (const kind of kinds) if (!api.includes('`' + kind + '`'))
    errors.push('Undocumented capability in ' + base + ': ' + kind);
  for (const key of new Set(required)) if (!new RegExp('\\b' + key + '\\b').test(commands))
    errors.push('Undocumented KnotLink term in ' + base + ': ' + key);
}
for (const file of fs.readdirSync('blog').filter(file => file.endsWith('.md'))) {
  if (!inventory.blogs.some(entry => entry.path === 'blog/' + file)) errors.push('Unindexed post: ' + file);
}
if (!inventory.blogs.some(entry => entry.path.endsWith('-' + baseline.latestHostRelease + '-release.md')))
  errors.push('No post for ' + baseline.latestHostRelease);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Contracts OK: ${inventory.pages.length} bilingual pages, ${kinds.length} capabilities.`);
