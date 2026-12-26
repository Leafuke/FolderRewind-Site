export type SearchResult = {
  url: string;
  title: string;
  section?: string;
  excerpt?: string;
  tokens?: string[];
};

// Only exact task names get a shortcut. Product-specific and versioned searches
// keep access to the original guides and release notes.
const tasks = [
  [/^((?:folderrewind)?(?:下载|downloads?)|下载地址|下载安装|(?:下载|download)folderrewind)$/, 'download/', '下载 Windows 版', 'Download for Windows'],
  [/^(安装|安装指南|安装包|install|installation|setup)$/, 'docs/getting-started/installation/', '安装指南', 'Installation'],
  [/^(备份|首次备份|backup|firstbackup)$/, 'docs/getting-started/first-backup/', '首次备份', 'Your first backup'],
  [/^(还原|恢复|首次还原|找回|找回文件|restore|firstrestore)$/, 'docs/getting-started/first-restore/', '首次还原', 'Your first restore'],
  [/^(定时备份|自动备份|自动化|automaticbackups?|autobackup|scheduled?backups?|automation)$/, 'docs/guides/automation/', '自动化备份任务', 'Automatic backups'],
  [/^(smart|full|rolling|增量备份|备份模式|backupmodes?)$/, 'docs/guides/backup-modes/', '备份模式与保留数量', 'Backup modes and retention'],
  [/^(云端?恢复|云端?还原|cloudrecovery|cloudrestore)$/, 'docs/guides/cloud-recovery/', '从云端恢复到新目录', 'Cloud recovery to a new folder'],
  [/^(还原失败|恢复失败|需要恢复|restorefailed|restoreerrors?|recoveryrequired)$/, 'docs/faq/#restore-help', '排查还原问题', 'Troubleshoot a restore'],
  [/^(恢复单个文件|还原单个文件|只找回一个文件|找回一个文件|restore(a)?(single|one)file|recover(a)?(single|one)file)$/, 'docs/guides/history-timeline/#one-file', '只找回一个文件', 'Recover a single file'],
  [/^(迁移|换电脑|迁移包|frhistory|\.frhistory|migration|movetoanewpc)$/, 'docs/guides/data-migration/#package', '选择迁移包类型', 'Choose a migration package'],
  [/^(备份盘|本机旧数据或备份盘|backupdrive)$/, 'docs/guides/data-migration/#backup-drive', '只剩备份盘怎么办？', 'Recover from a backup drive'],
  [/^(启动失败|无法启动|打不开|恢复中心|recoverycent(er|re)|startupfailure)$/, 'docs/guides/troubleshooting/#startup', '启动与配置排查', 'Troubleshoot startup'],
  [/^(自动备份停止|自动备份停了|自动备份不执行|automaticbackups?stopped)$/, 'docs/guides/automation/#stopped', '检查自动停止与触发条件', 'Check why automatic backups stopped'],
  [/^(textrewind|文本比较|比较文件夹|comparefiles|comparefolders)$/, 'docs/plugins/textrewind/', 'TextRewind 比较与合并', 'Compare and merge with TextRewind'],
  [/^(模板|备份模板|templates?|presets?)$/, 'docs/guides/templates/', '模板与备份预设', 'Templates and backup presets'],
  [/^(备份方案|backuprecipes?|frrecipe)$/, 'docs/preview/recipes/', '开发版预览 · 备份方案', 'Development preview · Backup recipes'],
  [/^(一代|一代时光机|minebackup)$/, 'docs/guides/minebackup-v1/overview/', '一代时光机入门', 'Getting started'],
  [/^(cli|minebackupcli)$/, 'docs/guides/minebackup-v1/cli/overview/', '命令行与服务器', 'Command line and servers'],
] as const;

export function rankResults(query: string, hits: SearchResult[], base: string, english: boolean) {
  const text = query.toLowerCase().replace(/\s+/g, '');
  const legacy = /minebackup(?!-?mod|plugin)|一代|\bcli\b/i.test(query);
  const release = text.match(/v?(\d+\.\d+(?:\.\d+)?)/)?.[1];
  const results: SearchResult[] = [];
  const task = tasks.find(([pattern]) => pattern.test(text));
  if (task) results.push({url: base + task[1], title: english ? task[3] : task[2]});

  function weight({url}: SearchResult) {
    if (release && url.includes('/blog/v' + release + '-release/')) return -2;
    if (url.includes('/minebackup-v1/')) return legacy ? -1 : 1;
    if (url.includes('/preview/') && !/预览|方案|recipes?|preview/i.test(text)) return 1;
    if (url.includes('/blog/')) return 2;
    return 0;
  }
  const seen = new Set(results.map(r => r.url));
  for (const hit of hits.slice().sort((a, b) => weight(a) - weight(b))) {
    if (!hit.title || seen.has(hit.url)) continue;
    seen.add(hit.url);
    results.push(hit);
  }
  return results;
}

export function product(url: string) {
  const version = url.match(/\/blog\/(v[0-9.]+)-release/)?.[1];
  if (version) return 'FolderRewind ' + version;
  if (url.includes('/minebackup-v1/')) return url.includes('/cli/') ? 'MineBackup CLI' : 'MineBackup';
  return url.includes('/minecraft/') ? 'Minecraft' : 'FolderRewind';
}

export function destination({url, tokens}: SearchResult) {
  if (!tokens?.length) return url;
  const [path, hash] = url.split('#');
  const params = new URLSearchParams();
  for (const token of tokens) params.append('_highlight', token);
  return path + '?' + params + (hash ? '#' + hash : '');
}
