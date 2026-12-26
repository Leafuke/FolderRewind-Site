import {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useHistory, useLocation} from '@docusaurus/router';
import Translate, {translate} from '@docusaurus/Translate';
import {destination, product} from '../../search/rank';
import useSearch from '../../search/useSearch';
import HelpLinks from '../../search/Links';

export default function SearchPage() {
  const history = useHistory();
  const {pathname, search} = useLocation();
  const param = new URLSearchParams(search).get('q') ?? '';
  // Static HTML has no query string. Read it only after the first client render.
  const [query, setQuery] = useState('');
  const {results, loading, error} = useSearch(query);
  const title = translate({id: 'fr.search.title', message: '站内搜索'});
  useEffect(() => { setQuery(param); }, [param]);

  return (
    <Layout title={title}>
      <Head><meta name="robots" content="noindex, follow" /></Head>
      <main className="container fr-search-page">
        <h1>{title}</h1>
        <form role="search" aria-label={title} onSubmit={e => { e.preventDefault(); history.replace(pathname + '?q=' + encodeURIComponent(query)); }}>
          <input name="q" type="search" autoFocus aria-label={title} value={query}
            onChange={e => {
              setQuery(e.target.value);
              history.replace(pathname + '?q=' + encodeURIComponent(e.target.value));
            }} />
        </form>
        <p role="status">
          {loading ? <Translate id="fr.search.loading">正在搜索…</Translate>
            : error ? <Translate id="fr.search.error">暂时无法加载索引，请尝试以下入口。</Translate>
            : !results.length && query.trim() ? <Translate id="fr.search.none">没有找到匹配内容，试试这些入口。</Translate>
            : !!results.length && <Translate id="fr.search.count" values={{count: results.length}}>{'显示 {count} 条结果'}</Translate>}
        </p>
        {!results.length && !loading && <HelpLinks />}
        {results.map(item => (
          <article key={item.url}>
            <small>{product(item.url)} {item.section && ' / ' + item.section}</small>
            <h2><Link to={destination(item)}>{item.title}</Link></h2>
            {item.excerpt && <p>{item.excerpt}</p>}
          </article>
        ))}
      </main>
    </Layout>
  );
}
