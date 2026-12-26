import assert from 'node:assert/strict';
import test from 'node:test';
import {rankResults, destination, product} from '../src/search/rank.ts';

const hits = [
  {title: 'Download', url: '/blog/v1.4.0-release/#download'},
  {title: '自动备份', url: '/docs/guides/minebackup-v1/automation/'},
  {title: '下载 FolderRewind', url: '/download/'},
  {title: '自动化备份任务', url: '/docs/guides/automation/'},
];

test('task shortcuts outrank historical downloads and avoid duplicate links', () => {
  const results = rankResults('下载', hits, '/', false);
  assert.equal(results[0].url, '/download/');
  assert.equal(results.filter(item => item.url === '/download/').length, 1);
  assert.equal(rankResults('  DownLoad ', [], '/en/', true)[0].url, '/en/download/');
  assert.equal(rankResults('自动备份', hits, '/', false)[0].url, '/docs/guides/automation/');
  assert.equal(rankResults('Smart', hits, '/', false)[0].url, '/docs/guides/backup-modes/');
  assert.equal(rankResults('cloud recovery', [], '/en/', true)[0].url, '/en/docs/guides/cloud-recovery/');
  assert.equal(rankResults('还原失败', [], '/', false)[0].url, '/docs/faq/#restore-help');
});

test('specific product and version searches still reach the requested material', () => {
  assert.equal(rankResults('MineBackup 自动备份', hits, '/', false)[0].url, hits[1].url);
  assert.equal(rankResults('CLI', [], '/en/', true)[0].url, '/en/docs/guides/minebackup-v1/cli/overview/');
  assert.equal(rankResults('v1.4.0 download', hits, '/', true)[0].url, hits[0].url);
  assert.equal(product(hits[0].url), 'FolderRewind v1.4.0');
  assert.equal(product(hits[1].url), 'MineBackup');
  assert.deepEqual(rankResults('unmatched', [], '/', false), []);
});

test('results keep the section fragment after highlighted query terms', () => {
  const link = destination({...hits[0], tokens: ['save', 'A&B']});
  assert.equal(link, '/blog/v1.4.0-release/?_highlight=save&_highlight=A%26B#download');
});
