import {test} from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {checkPublicRelease, checkManualAcceptance} from './check-release-readiness.mjs';

const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function fixture({api = '3.6', sdk = '3.6.0', hostVersion = '1.9.3.0', hostTag = 'v1.9.3', pluginVersion = '1.9.5', pluginTag = 'v1.9.5'} = {}) {
  const bytes = Buffer.from('reviewed payload');
  const baseline = {api, sdk, plugin: pluginVersion, pluginSha256: sha(bytes),
    hostProjectVersion: hostVersion, latestHostRelease: hostTag, latestPluginRelease: pluginTag};
  const evidence = {officialHostTag: hostTag, officialHostPublishedAt: '2026-10-03T09:19:17Z',
    finalScreenshotsVerified: false, manualScenarios: Array.from({length: 8}, (_, i) => ({name: `scenario-${i}`, status: 'pending'}))};
  const pluginUrl = `https://github.com/Leafuke/FolderRewind-Plugin-Minecraft/releases/download/${pluginTag}/MineRewind-${pluginVersion}.frplugin`;
  const data = new Map();
  const host = {tag_name: hostTag, published_at: evidence.officialHostPublishedAt, draft: false, prerelease: false, assets: []};
  for (const arch of ['x64', 'arm64']) {
    const name = `FolderRewind_${hostVersion}_Setup_${arch}.exe`;
    const url = `https://example.test/${name}`;
    host.assets.push({name, browser_download_url: url}, {name: `${name}.sha256`, browser_download_url: `${url}.sha256`});
    data.set(url, bytes);
    data.set(`${url}.sha256`, `${sha(bytes)}  ${name}\n`);
  }
  const plugin = {tag_name: pluginTag, published_at: '2026-10-03T08:36:11Z', draft: false, prerelease: false,
    assets: [{name: `MineRewind-${pluginVersion}.frplugin`, browser_download_url: pluginUrl}]};
  const catalog = {schemaVersion: 1, entries: [{pluginId: 'com.folderrewind.minerewind', version: pluginVersion,
    channel: 'stable', pluginApi: {major: Number(api.split('.')[0]), minor: Number(api.split('.')[1])}, artifact: {url: pluginUrl, sha256: sha(bytes)}}]};
  data.set('https://api.nuget.org/v3-flatcontainer/folderrewind.plugin.abstractions/index.json', {versions: ['3.0.0', sdk]});
  data.set(`https://api.github.com/repos/Leafuke/FolderRewind/releases/tags/${hostTag}`, host);
  data.set(`https://api.github.com/repos/Leafuke/FolderRewind-Plugin-Minecraft/releases/tags/${pluginTag}`, plugin);
  data.set('https://leafuke.github.io/FolderRewind-Plugin-Catalog/catalog.v1.json', catalog);
  data.set(pluginUrl, bytes);
  return {baseline, evidence, data, host, plugin, catalog, pluginUrl,
    restoreSdk: async sdk => { assert.equal(sdk, baseline.sdk); return true; },
    fetchImpl: async url => {
      if (!data.has(url)) return new Response('missing', {status: 404});
      const value = data.get(url);
      return new Response(typeof value === 'object' && !Buffer.isBuffer(value) ? JSON.stringify(value) : value);
    }};
}

test('verified public release is ready while all manual scenarios remain pending', async () => {
  const result = await checkPublicRelease(fixture());
  assert.equal(result.ready, true);
  assert.equal(result.manualAcceptance.ready, false);
  assert.equal(result.downloads.length, 3);
});

for (const [name, mutate, expected] of [
  ['Host date mismatch', f => { f.host.published_at = '2026-10-02T00:00:00Z'; }, /publication date/],
  ['Host prerelease', f => { f.host.prerelease = true; }, /stable release/],
  ['wrong Host asset version', f => { f.host.assets[0].name = 'FolderRewind_1.9.2.0_Setup_x64.exe'; }, /four reviewed/],
  ['unexpected MSI asset', f => { f.host.assets.push({name: 'installer.msi'}); }, /four reviewed/],
  ['corrupt Setup bytes', f => { f.data.set(f.host.assets[0].browser_download_url, 'corrupt'); }, /checksum mismatch/],
  ['wrong checksum filename', f => { f.data.set(f.host.assets[1].browser_download_url, `${f.baseline.pluginSha256}  wrong.exe`); }, /Invalid checksum/],
  ['corrupt plugin bytes', f => { f.data.set(f.pluginUrl, 'corrupt'); }, /checksum mismatch/],
  ['Catalog version mismatch', f => { f.catalog.entries[0].version = '1.9.3'; }, /Catalog/],
  ['Catalog API mismatch', f => { f.catalog.entries[0].pluginApi.minor = 5; }, /Catalog/],
  ['Catalog hash mismatch', f => { f.catalog.entries[0].artifact.sha256 = '0'.repeat(64); }, /Catalog/],
  ['Catalog URL mismatch', f => { f.catalog.entries[0].artifact.url = 'https://example.test/plugin'; }, /Catalog/],
  ['missing public SDK', f => { f.data.set('https://api.nuget.org/v3-flatcontainer/folderrewind.plugin.abstractions/index.json', {versions: ['3.0.0']}); }, /not listed/],
  ['failed clean SDK restore', f => { f.restoreSdk = async () => false; }, /restore failed/],
]) {
  test(name + ' closes the public gate', async () => {
    const f = fixture(); mutate(f);
    const result = await checkPublicRelease(f);
    assert.equal(result.ready, false);
    assert.match(result.failures.join('\n'), expected);
  });
}

test('unavailable public data cannot silently pass', async () => {
  const f = fixture(); f.data.delete('https://leafuke.github.io/FolderRewind-Plugin-Catalog/catalog.v1.json');
  await assert.rejects(checkPublicRelease(f), /HTTP 404/);
});

test('manual acceptance requires all eight scenarios and final screenshots', () => {
  const {evidence} = fixture();
  assert.equal(checkManualAcceptance(evidence).length, 2);
  evidence.manualScenarios.forEach(s => { s.status = 'passed'; });
  assert.equal(checkManualAcceptance(evidence).length, 1);
  evidence.finalScreenshotsVerified = true;
  assert.deepEqual(checkManualAcceptance(evidence), []);
  evidence.manualScenarios.pop();
  assert.equal(checkManualAcceptance(evidence).length, 1);
});

test('newer Host API supports older public plugin and SDK without claiming a new public package', async () => {
  const f = fixture();
  Object.assign(f.baseline, {api: '3.9', publicPluginApi: '3.6', exampleApi: '3.6', bundledPlugin: '1.9.8'});
  assert.equal((await checkPublicRelease(f)).ready, true);
});

for (const [name, change] of [
  ['newer plugin minor', {publicPluginApi: '3.10'}],
  ['different plugin major', {publicPluginApi: '4.0'}],
  ['SDK/example mismatch', {exampleApi: '3.5'}],
]) {
  test(name + ' cannot pass compatibility checks', async () => {
    const f = fixture();
    Object.assign(f.baseline, {api: '3.9', publicPluginApi: '3.6', exampleApi: '3.6'}, change);
    assert.equal((await checkPublicRelease(f)).ready, false);
  });
}


test('1.10.0 preserves the patch zero and uses the published plugin tag without a v prefix', async () => {
  const f = fixture({api: '3.17', sdk: '3.17.0', hostVersion: '1.10.0.0', hostTag: 'v1.10.0', pluginVersion: '1.10.0', pluginTag: '1.10.0'});
  const result = await checkPublicRelease(f);
  assert.equal(result.ready, true, result.failures.join('\n'));
  assert.equal(result.pluginTag, '1.10.0');
  assert.equal(result.hostTag, 'v1.10.0');
});

test('an explicitly reviewed plugin tag must match its product version', async () => {
  const f = fixture();
  f.baseline.latestPluginRelease = '1.10.0';
  await assert.rejects(checkPublicRelease(f), /plugin tag/);
});

test('network failure identifies the public endpoint', async () => {
  const f = fixture();
  f.fetchImpl = async () => { throw new TypeError('network unavailable'); };
  await assert.rejects(checkPublicRelease(f), /https:\/\/api\.nuget\.org\/.*network unavailable/);
});

function splitReleaseFixture() {
  const f = fixture({api: '3.28', sdk: '3.28.0', hostVersion: '1.11.5.0', hostTag: 'v1.11.5',
    pluginVersion: '1.11.5', pluginTag: 'v1.11.5'});
  const content = Buffer.from('standalone text plugin');
  const name = 'TextRewind-0.3.0.frplugin';
  const url = 'https://github.com/Leafuke/FolderRewind-Plugin-Text/releases/download/v0.3.0/' + name;
  f.baseline.exampleApi = '3.17';
  f.baseline.exampleSdk = '3.17.0';
  f.baseline.publicPluginApi = '3.25';
  f.baseline.textPlugin = {tag: 'v0.3.0', version: '0.3.0', api: '3.28', sha256: sha(content)};
  f.data.get('https://api.nuget.org/v3-flatcontainer/folderrewind.plugin.abstractions/index.json').versions.push('3.17.0');
  f.catalog.entries[0].pluginApi.minor = 25;
  f.catalog.entries.push({pluginId: 'com.folderrewind.textrewind', version: '0.3.0', channel: 'stable',
    pluginApi: {major: 3, minor: 28}, artifact: {url, sha256: sha(content)}});
  f.data.set('https://api.github.com/repos/Leafuke/FolderRewind-Plugin-Text/releases/tags/v0.3.0',
    {tag_name: 'v0.3.0', published_at: '2026-12-24T12:48:00Z', assets: [{name, browser_download_url: url}]});
  f.data.set(url, content);
  f.restoreSdk = async () => true;
  return f;
}

test('the current SDK and the examples can target different published API versions', async () => {
  const f = splitReleaseFixture();
  const restored = [];
  f.restoreSdk = async version => { restored.push(version); return true; };
  const result = await checkPublicRelease(f);
  assert.equal(result.ready, true, result.failures.join('\n'));
  assert.deepEqual(restored, ['3.28.0', '3.17.0']);
  assert.equal(result.downloads.length, 4);
});

test('unavailable example SDK, incompatible TextRewind or changed bytes close the release gate', async () => {
  const f = splitReleaseFixture();
  f.restoreSdk = async version => version !== '3.17.0';
  f.catalog.entries[1].pluginApi.minor = 29;
  f.data.set(f.catalog.entries[1].artifact.url, 'changed');
  const result = await checkPublicRelease(f);
  assert.equal(result.ready, false);
  assert.match(result.failures.join(' '), /Example SDK/);
  assert.match(result.failures.join(' '), /Catalog.*TextRewind/);
  assert.match(result.failures.join(' '), /checksum mismatch: TextRewind/);
});
