import {useEffect, useRef, useState, type ComponentProps} from 'react';
import {translate} from '@docusaurus/Translate';

export default function DocTable(props: ComponentProps<'table'>) {
  const frame = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const hint = translate({id: 'docs.scrollTable', message: '左右滚动查看完整表格'});
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => setWide(el.scrollWidth > el.clientWidth + 1);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    resize.observe(el.querySelector('table')!);
    return () => resize.disconnect();
  }, []);
  return (
    <div className="fr-table">
      {wide && <small aria-hidden="true">↔ {hint}</small>}
      <div ref={frame} tabIndex={wide ? 0 : undefined} role={wide ? 'region' : undefined}
        aria-label={wide ? hint : undefined}>
        <table {...props} />
      </div>
    </div>
  );
}
