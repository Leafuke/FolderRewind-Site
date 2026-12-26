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
  const dev = baseline.startsWith('development-');
  return (
    <>
      {dev ? (
        <aside className="fr-version">
          <Translate id="docs.preview">
            开发版预览。请先确认应用中有「备份方案」入口。
          </Translate>{' '}
          <Link to="/download"><Translate id="docs.stable" values={{version}}>{'正式版 {version}'}</Translate></Link>
        </aside>
      ) : metadata.id.startsWith('guides/minebackup-v1/') ? (
        <aside className="fr-version">
          <Translate id="docs.legacy">一代 MineBackup 1.17.0 指南</Translate> · <Link to="/docs/intro">FolderRewind →</Link>
        </aside>
      ) : /^\d+\.\d+(?:\.\d+)?-api/.test(baseline) ? (
        <small className="fr-doc-release">FolderRewind {baseline.split('-')[0]}</small>
      ) : null}
      <Content {...props} />
    </>
  );
}
