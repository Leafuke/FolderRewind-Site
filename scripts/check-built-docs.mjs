import fs from 'node:fs';
import path from 'node:path';
import {parse as parseHtml} from 'node-html-parser';

// The minifier emits e.g. <a href=/blog/v1.11.5-release/>. In HTML the final
// slash belongs to href, but node-html-parser treats the anchor as self-closing.
const parse = html => parseHtml(html.replace(/\bhref=(\/[^"'\s<>]*\/)>/g, 'href="$1">'));
const baseline = JSON.parse(fs.readFileSync('audit/baseline.json', 'utf8'));
const errors=[];
let checked=0;
for (const [key, ids] of Object.entries(baseline.anchors)) {
  const [locale,...parts]=key.split('/');
  if(parts.at(-1)==='index') parts.pop(); // Docusaurus index docs keep directory URLs.
  const file=path.join('build',locale==='en'?'en':'','docs',...parts,'index.html');
  if (!fs.existsSync(file)) {errors.push(`Missing original route: ${key}`);continue;}
  const root=parse(fs.readFileSync(file,'utf8'));
  const present=new Set(root.querySelectorAll('[id]').map(el=>el.getAttribute('id')));
  for (const id of ids) if (!present.has(id)) errors.push(`Lost original anchor: ${key}#${id}`);
  checked++;
}
for (const locale of ['','en']) {
  const sitemap=path.join('build',locale,'sitemap.xml');
  if (!fs.existsSync(sitemap)) {errors.push(`Missing locale sitemap: ${locale||'zh'}`);continue;}
  const urls=[...fs.readFileSync(sitemap,'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  for(const url of urls) {
    const pageFile=path.join('build',decodeURIComponent(new URL(url).pathname),'index.html');
    if(!fs.existsSync(pageFile)) continue;
    const root=parse(fs.readFileSync(pageFile,'utf8'));
    for (const image of root.querySelectorAll('img[src]')) {
      const src = image.getAttribute('src');
      if (!/^\/img\/(?:homepage|docs\/v1-(?:9-6|10-0|11-5))\//.test(src)) continue;
      if (!image.getAttribute('srcset') || !image.closest('a')) errors.push(`Capture lost responsive preview: ${url} → ${src}`);
    }
    for (const image of root.querySelectorAll('article img[src]')) {
      const src = image.getAttribute('src');
      if (/\/assets\/images\/(?:map|restore-detail|retention-detail|migration-detail|(?:merge|map-compare|cloud-recovery|notifications|filters)-110)-(?:zh|en)-light-/.test(src)) errors.push(`Capture remained an unthemed compiled image: ${url} → ${src}`);
    }
    for(const link of root.querySelectorAll('a[href]')) {
      const href=link.getAttribute('href');
      if(!href.startsWith('/')||!href.includes('#'))continue;
      const target=new URL(href,'https://folderrewind.top');
      const targetFile=path.join('build',decodeURIComponent(target.pathname),'index.html');
      if(!fs.existsSync(targetFile)) {errors.push(`Broken route: ${url} → ${href}`);continue;}
      const ids=new Set(parse(fs.readFileSync(targetFile,'utf8')).querySelectorAll('[id]').map(el=>el.getAttribute('id')));
      if(target.hash&&!ids.has(decodeURIComponent(target.hash.slice(1))))errors.push(`Broken anchor: ${url} → ${href}`);
    }
  }
}

// Existence alone is insufficient: an alias after the article scrolls to the footer.
const bookmarks = [
  ['docs/faq', '安装后无法启动怎么办', 'startup-help'],
  ['en/docs/faq', 'what-should-i-do-if-the-app-wont-launch-after-installation', 'startup-help'],
  ['docs/faq', '为什么自动备份突然停止了', 'auto-stopped'],
  ['en/docs/faq', 'why-did-auto-backup-stop-unexpectedly', 'auto-stopped'],
  ['docs/faq', '可以只还原部分文件吗', 'one-file'],
  ['en/docs/faq', 'can-i-restore-only-selected-files', 'one-file'],
  ['docs/plugins/knotlink-commands', 'backup', '备份参数'],
  ['en/docs/plugins/knotlink-commands', 'backup_all', 'backup-options'],
  ['docs/plugins/knotlink-commands', 'mark_important', 'mark_important-与当前世界'],
  ['en/docs/plugins/knotlink-commands', 'mark_important', 'importance-and-current-world-selectors'],
  ['docs/plugins/knotlink-commands', '信号', '响应与信号'],
  ['en/docs/plugins/knotlink-commands', 'signals', 'responses-and-signals'],
  ['docs/intro', '三步开始使用', '从一个文件夹开始'],
  ['en/docs/intro', 'start-in-3-steps', 'start-with-one-folder'],
  ['docs/getting-started/installation', 'setup-exe', 'verify-setup'],
  ['en/docs/getting-started/installation', 'setup-exe', 'verify-setup'],
  ['docs/getting-started/first-restore', '2-核对目标与保护选项', '2-检查目录与保护选项'],
  ['en/docs/getting-started/first-restore', '2-review-the-destination-and-protection', '2-check-the-destination-and-protection'],
];
for (const [route, oldId, target] of bookmarks) {
  const page = parse(fs.readFileSync(path.join('build', route, 'index.html'), 'utf8'));
  let section = page.getElementById(oldId)?.nextElementSibling;
  while (section?.tagName === 'SPAN' && section.id) section = section.nextElementSibling;
  if (section?.id !== target || section.tagName !== 'H2') {
    errors.push(`Misplaced bookmark: /${route}/#${oldId} should open #${target}`);
  }
}

for (const prefix of ['', 'en/']) {
  const root = path.join('build', prefix);
  const download = parse(fs.readFileSync(path.join(root, 'download/index.html'), 'utf8'));
  const tagUrl = 'https://github.com/Leafuke/FolderRewind/releases/tag/' + baseline.latestHostRelease;
  if (!download.querySelectorAll('a').some(link => link.getAttribute('href') === tagUrl)) {
    errors.push(`/${prefix}download/ must link to the reviewed release ${baseline.latestHostRelease}`);
  }
  for (const [repo, tag] of [
    ['FolderRewind-Plugin-Minecraft', baseline.latestPluginRelease],
    ['FolderRewind-Plugin-Text', baseline.textPlugin.tag],
  ]) {
    const url = 'https://github.com/Leafuke/' + repo + '/releases/tag/' + tag;
    if (!download.querySelectorAll('a').some(link => link.getAttribute('href') === url))
      errors.push('Missing plugin release link: ' + prefix + url);
  }
  const blog = parse(fs.readFileSync(path.join(root, 'blog/index.html'), 'utf8'));
  const current = blog.querySelector('main strong')?.closest('a')?.getAttribute('href');
  if (current !== '/' + prefix + 'blog/' + baseline.latestHostRelease + '-release/')
    errors.push('Wrong current release on /' + prefix + 'blog/');
  const modes = parse(fs.readFileSync(path.join(root, 'docs/guides/backup-modes/index.html'), 'utf8'));
  if (!modes.querySelectorAll('img[srcset]').some(img => img.getAttribute('src')?.includes('/retention-detail-') && img.closest('a')))
    errors.push('Missing responsive retention preview in ' + (prefix || 'zh'));
  const indexName = fs.readdirSync(root).find(name => /^search-index-\w+\.json$/.test(name));
  const titles = indexName && JSON.parse(fs.readFileSync(path.join(root, indexName), 'utf8'))[0].documents;
  if (!titles?.some(doc => doc.u === '/' + prefix + 'download/' && doc.t)) {
    errors.push(`Missing download page in search index: /${prefix}download/`);
  }
}
if(errors.length){console.error([...new Set(errors)].join('\n'));process.exitCode=1;}
else console.log(`Built routes/anchors OK: ${checked} original bilingual routes plus both locale sitemaps.`);
