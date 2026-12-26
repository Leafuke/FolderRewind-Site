import {useEffect, useId, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useHistory, useLocation} from '@docusaurus/router';
import {FaMagnifyingGlass} from 'react-icons/fa6';
import {destination, product} from '../../search/rank';
import useSearch, {preload} from '../../search/useSearch';
import HelpLinks from '../../search/Links';
import styles from './styles.module.css';

export default function SearchBar() {
  const {siteConfig: {baseUrl}} = useDocusaurusContext();
  const location = useLocation();
  const history = useHistory();
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(false);
  const [active, setActive] = useState(0);
  const {results, loading, error} = useSearch(open ? query : '');
  const items = results.slice(0, 8);
  const expanded = open && !!query.trim();
  const all = baseUrl + 'search/?q=' + encodeURIComponent(query.trim());
  const label = translate({id: 'fr.search.label', message: '搜索'});

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' &&
          !document.querySelector('dialog[open], .navbar-sidebar--show')) {
        event.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    };
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);

  useEffect(() => {
    setOpen(false);
    setQuery('');
    setActive(0);
    input.current?.blur();
    const terms = new URLSearchParams(location.search).getAll('_highlight');
    if (!terms.length) return;
    let cancelled = false;
    let clear: (() => void) | undefined;
    void import('@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGenerated').then(({Mark}) => {
      const root = document.querySelector<HTMLElement>('main');
      if (!root || cancelled || !Mark) return;
      const marker = new Mark(root);
      marker.mark(terms, {exclude: ['button', 'pre', 'dialog', 'input']});
      clear = () => marker.unmark();
    });
    return () => { cancelled = true; clear?.(); };
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (expanded) document.getElementById(id + '-' + active)?.scrollIntoView({block: 'nearest'});
  }, [active, expanded, id]);

  return (
    <div className={'navbar__search ' + styles.root}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setOpen(false);
          input.current?.blur();
        }
      }}>
      <form action={baseUrl + 'search/'} role="search" aria-label={label} onSubmit={e => {
        e.preventDefault();
        if (!query.trim()) return;
        history.push(items[active] ? destination(items[active]) : all);
        setOpen(false);
      }}>
        <FaMagnifyingGlass className={styles.icon} aria-hidden="true" />
        <input ref={input} name="q" role="combobox" autoComplete="off"
          aria-label={label} placeholder={label} className="navbar__search-input"
          aria-expanded={expanded} aria-controls={expanded ? id : undefined}
          aria-activedescendant={expanded && items[active] ? id + '-' + active : undefined}
          aria-autocomplete="list" value={query}
          onFocus={() => { setOpen(true); void preload(baseUrl); }}
          onChange={e => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onKeyDown={e => {
            if (e.nativeEvent.isComposing) return;
            if (items.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
              e.preventDefault();
              setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length);
            }
          }} />
        {!query && <kbd className={styles.hint}>{mac ? '⌘ K' : 'Ctrl K'}</kbd>}
      </form>
      {expanded && (
        <div className={styles.dropdown}>
          <div role="listbox" aria-label={label} id={id}>
            {items.map((item, index) => (
              <Link id={id + '-' + index} key={item.url} role="option" tabIndex={-1}
                aria-selected={index === active} to={destination(item)}
                onMouseDown={e => e.preventDefault()} onClick={() => setOpen(false)}>
                <small>{product(item.url)}</small>
                <span>{item.title}</span>
                {item.section && <small>{item.section}</small>}
              </Link>
            ))}
          </div>
          {!items.length && <p role="status">{loading
            ? <Translate id="fr.search.loading">正在搜索…</Translate>
            : error ? <Translate id="fr.search.error">暂时无法加载索引，请尝试以下入口。</Translate>
            : <Translate id="fr.search.none">没有找到匹配内容，试试这些入口。</Translate>}</p>}
          {items.length ? <Link className={styles.more} to={all}><Translate id="fr.search.all">查看全部结果</Translate></Link>
            : !loading && <HelpLinks />}
        </div>
      )}
    </div>
  );
}
