import {useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';

function Directory({path}: {path: string}) {
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(path);
      setStatus(translate({id: 'paths.ok', message: '已复制'}));
    } catch {
      setStatus(translate({id: 'paths.manual', message: '请选中上方路径手动复制'}));
    }
  }
  return (
    <dd>
      <code>{path.split('\\').map((part, i) => (
        <span key={i}>{i > 0 && <>{'\\'}<wbr /></>}{part}</span>
      ))}</code>
      <button type="button" onClick={copy}><Translate id="paths.copy">复制路径</Translate></button>
      <span role="status">{status}</span>
    </dd>
  );
}

export default function InstallationPaths() {
  return (
    <dl className="fr-paths">
      <dt><Translate id="paths.store">Microsoft Store / 旧版 MSIX</Translate></dt>
      <Directory path={'%LOCALAPPDATA%\\Packages\\<PackageFamilyName>\\LocalState\\FolderRewind'} />
      <dt>Setup</dt>
      <Directory path={'%LOCALAPPDATA%\\FolderRewind'} />
    </dl>
  );
}
