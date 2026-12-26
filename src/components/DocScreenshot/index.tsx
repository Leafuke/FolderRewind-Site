import type {ComponentProps} from 'react';
import CaptureLink from '../CaptureLink';
import {translate} from '@docusaurus/Translate';
import MDXComponents from '@theme-original/MDXComponents';
import legacyCaptureSizes from '@site/static/img/docs/v1-9-6/sizes.json';
import releaseCaptureSizes from '@site/static/img/docs/v1-11-5/sizes.json';
import currentCaptureSizes from '@site/static/img/docs/v1-10-0/sizes.json';
import styles from './styles.module.css';

const Image = MDXComponents.img;
const captureSizes = {...legacyCaptureSizes, ...currentCaptureSizes, ...releaseCaptureSizes};

export default function DocScreenshot(props: ComponentProps<'img'>) {
  const compiledSource = typeof props.src === 'string' ? props.src : '';
  // Docusaurus rewrites Markdown image URLs into hashed assets at build time.
  // Resolve only known captures back to their public, themed responsive pair.
  const capturePath = Object.keys(captureSizes).sort((a, b) => Number(b.includes('/docs/')) - Number(a.includes('/docs/'))).find(path => {
    const filename = path.split('/').pop()!.replace(/\.webp$/, '');
    return compiledSource.endsWith(`/${filename}.webp`) ||
      new RegExp(`/${filename}-[a-f0-9]+\\.webp$`).test(compiledSource);
  });
  const source = capturePath ? `/${capturePath}` : compiledSource;
  const isCapture = /\/img\/(?:homepage|docs\/v1-(?:9-6|10-0|11-5))\//.test(source);
  const themed = isCapture && source.includes('-light-');
  const metadata = (captureSizes as Record<string, {width: number; height: number; small: string; smallWidth: number}>)[source.replace(/^\//, '')];
  const width = metadata?.width ?? 1604;
  const height = metadata?.height ?? 1112;
  const variants = themed ? [source, source.replace('-light-', '-dark-')] : [source];
  const openLabel = translate({id: 'docScreenshot.open', message: '放大查看截图'});
  if (!isCapture) return <Image {...props} loading={props.loading ?? 'lazy'} decoding="async" />;

  const version = source.includes('/v1-11-5/') ? '1.11.5' : source.includes('/v1-10-0/') ? '1.10.0' : '1.9.6';
  const caption = translate({id: 'capture.version', message: '截图 {version}'}, {version});

  return (
    <span className={styles.capture}>
      {variants.map((src, index) => (
        <CaptureLink key={src} src={src} label={openLabel} alt={props.alt ?? openLabel} version={caption}
          className={themed ? (index === 0 ? styles.light : styles.dark) : undefined}>
          <Image {...props} src={src}
            srcSet={`${src.replace(/-\d+\.webp$/, `-${metadata?.smallWidth ?? 800}.webp`)} ${metadata?.smallWidth ?? 800}w, ${src} ${width}w`}
            sizes="(max-width: 996px) 92vw, 760px"
            width={width} height={height} loading={props.loading ?? 'lazy'} decoding="async" />
          <span className={styles.hint} aria-hidden="true">{caption}　↗ {openLabel}</span>
        </CaptureLink>
      ))}
    </span>
  );
}
