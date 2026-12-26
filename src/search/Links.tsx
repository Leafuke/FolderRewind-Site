import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';

export default function HelpLinks() {
  return (
    <div className="fr-search-links">
      <Link to="/docs/intro"><Translate id="fr.search.start">快速开始</Translate></Link>
      <Link to="/docs/faq"><Translate id="fr.search.faq">常见问题</Translate></Link>
      <Link to="/download"><Translate id="download.title">下载</Translate></Link>
    </div>
  );
}
