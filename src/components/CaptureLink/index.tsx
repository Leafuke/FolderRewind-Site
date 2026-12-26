import {useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

type Props = {
  src: string;
  label: string;
  alt: string;
  version: string;
  className?: string;
  children: ReactNode;
};

export default function CaptureLink({src, label, alt, version, className, children}: Props) {
  const trigger = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState<{x: number; y: number} | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const link = trigger.current;
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLButtonElement>('button:last-child')?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      link?.focus({preventScroll: true});
    };
  }, [open]);

  function centerImage() {
    const frame = viewport.current;
    if (!frame || !zoom) return;
    frame.scrollLeft = frame.scrollWidth * zoom.x - frame.clientWidth / 2;
    frame.scrollTop = frame.scrollHeight * zoom.y - frame.clientHeight / 2;
  }
  useEffect(centerImage, [zoom]);

  function preview(e: MouseEvent<HTMLAnchorElement>) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
        typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
    e.preventDefault();
    setZoom(null);
    setOpen(true);
  }

  return (
    <>
      <a ref={trigger} href={src} onClick={preview} className={className}
        aria-haspopup="dialog" aria-label={label + ' — ' + alt}>
        {children}
      </a>
      {open && createPortal(
        <dialog ref={dialog} className={styles.dialog} aria-label={alt}
          onClose={() => setOpen(false)}
          onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
          <div className={styles.tools}>
            <span>{version}</span>
            <button type="button" onClick={() => setZoom(zoom ? null : {x: .5, y: .5})}>
              {zoom ? <Translate id="capture.fit">适应窗口</Translate> : <Translate id="capture.size">实际大小</Translate>}
            </button>
            <a href={src} target="_blank" rel="noopener noreferrer">
              <Translate id="capture.open">新标签页打开</Translate> ↗
            </a>
            <button type="button" autoFocus onClick={() => dialog.current?.close()}>
              <Translate id="capture.close">关闭</Translate> ×
            </button>
          </div>
          <div className={styles.viewport} ref={viewport} data-zoom={!!zoom}
            role="region" aria-label={alt} tabIndex={0}>
            <img src={src} alt={alt} onLoad={centerImage} onClick={e => {
              const rect = e.currentTarget.getBoundingClientRect();
              setZoom(zoom ? null : {x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height});
            }} />
          </div>
        </dialog>, document.body)}
    </>
  );
}
