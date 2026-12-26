import type {ComponentProps} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import type {MDXComponentsObject} from '@theme/MDXComponents';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {useLocation} from '@docusaurus/router';
import DocScreenshot from '@site/src/components/DocScreenshot';
import DocTable from '@site/src/components/DocTable';
import useRelease from '../useRelease';

// A search result may skip the article introduction and open the download
// heading directly. Keep the original release text and anchor intact.
function releaseHeading(level: 'h2' | 'h3' | 'h4') {
  const Heading = MDXComponents[level];
  return function HeadingWithVersion(props: ComponentProps<'h2'>) {
    const {pathname} = useLocation();
    const {tag} = useRelease();
    const version = pathname.match(/\/blog\/(v[\d.]+)-release\/?$/)?.[1];
    const historical = version && version !== tag &&
      /下载|获取更新|download|get-the-update/i.test(props.id ?? '');
    return (
      <>
        <Heading {...props} />
        {historical && (
          <aside className="fr-version">
            <Translate id="changelog.historical" values={{version}}>{'这是 {version} 的发布记录。'}</Translate>{' '}
            <Link to="/download"><Translate id="changelog.latest">获取当前版本</Translate> →</Link>
          </aside>
        )}
      </>
    );
  };
}

export default {
  ...MDXComponents,
  h2: releaseHeading('h2'),
  h3: releaseHeading('h3'),
  h4: releaseHeading('h4'),
  img: DocScreenshot,
  table: DocTable,
} satisfies MDXComponentsObject;
