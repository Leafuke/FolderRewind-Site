import {useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {fetchIndexesByWorker, searchByWorker} from '@easyops-cn/docusaurus-search-local/dist/client/client/theme/searchByWorker';
import {rankResults, type SearchResult} from './rank';

export const preload = (baseUrl: string) => fetchIndexesByWorker(baseUrl, '').catch(() => {});

export default function useSearch(query: string) {
  const {siteConfig: {baseUrl}, i18n: {currentLocale}} = useDocusaurusContext();
  const english = currentLocale === 'en';
  const text = query.trim();
  const [state, setState] = useState<{text: string; results: SearchResult[]; error?: boolean}>();
  useEffect(() => {
    if (!text) return;
    let current = true;
    const timer = window.setTimeout(async () => {
      try {
        const hits = await searchByWorker(baseUrl, '', text, 100);
        if (!current) return;
        const results = hits.map(({document: doc, type, page, tokens}) => {
          const content = type === 2 || type === 4;
          const title = doc.s || page?.t || doc.t;
          return {
            url: doc.u + (doc.h || ''),
            title: type === 0 || type === 1 ? doc.t : title,
            section: page?.t && page.t !== (type === 1 ? doc.t : title) ? page.t : undefined,
            excerpt: content ? doc.t : undefined,
            tokens,
          };
        });
        setState({text, results: rankResults(text, results, baseUrl, english)});
      } catch {
        if (current) setState({text, results: rankResults(text, [], baseUrl, english), error: true});
      }
    }, 100);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [text, baseUrl, english]);
  if (!text) return {results: [], loading: false, error: false};
  if (state?.text === text) return {...state, loading: false};
  return {results: rankResults(text, [], baseUrl, english), loading: true, error: false};
}
