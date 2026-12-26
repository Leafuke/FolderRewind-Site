import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Content from '@theme-original/DocItem/Content';
import type {Props} from '@theme/DocItem/Content';
import Translate from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import useRelease from '../../../useRelease';

export default function DocContent(props: Props) {
  const {frontMatter, metadata} = useDoc();
  const {version} = useRelease();
  const baseline = 'reviewed_baseline' in frontMatter ? String(frontMatter.reviewed_baseline) : '';
  const dev = baseline.match(/^development-([\d.]+)/)?.[1];
  return (
    <>
      {dev ? (
        <aside className="fr-version">
          <Translate id="docs.preview" values={{dev}}>
            {'本文包含 {dev} 开发版的操作，部分选项可能与已安装版本不同。'}
          </Translate>{' '}
          <Link to="/download"><Translate id="docs.stable" values={{version}}>{'正式版 {version}'}</Translate></Link>
        </aside>
      ) : metadata.id.startsWith('guides/minebackup-v1/') ? (
        <aside className="fr-version">
          <Translate id="docs.legacy">一代 MineBackup 指南</Translate> · <Link to="/docs/intro">FolderRewind →</Link>
        </aside>
      ) : metadata.id.startsWith('getting-started/') && /^\d+\.\d+-api/.test(baseline) ? (
        <small className="fr-doc-release">FolderRewind {baseline.split('-')[0]}</small>
      ) : null}
      <Content {...props} />
    </>
  );
}
