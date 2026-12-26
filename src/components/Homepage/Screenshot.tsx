import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {screenshotAsset, type ScreenshotScene} from './screenshots';
import {useHomepageCopy} from './copy';
import CaptureLink from '../CaptureLink';
import styles from './styles.module.css';

export default function Screenshot({scene, hero = false}: {scene: ScreenshotScene; hero?: boolean}) {
  const {i18n} = useDocusaurusContext();
  const copy = useHomepageCopy();
  const locale = i18n.currentLocale === 'en' ? 'en' : 'zh';
  const alt = copy[`${scene}Alt`];
  const version = scene === 'restore' ? copy.restoreImageVersion : scene === 'merge' || scene === 'map' ? copy.newImageVersion : copy.imageVersion;
  // Native lazy loading skips the display:none variant. CSS already knows the
  // persisted theme before hydration, including overrides of the OS preference.
  return (['light', 'dark'] as const).map(theme => {
    const capture = screenshotAsset(scene, locale, theme);
    return (
      <CaptureLink key={theme} src={capture.original} alt={alt} label={copy.viewOriginal}
        version={version}
        className={`${styles.screenshotLink} ${theme === 'light' ? styles.lightCapture : styles.darkCapture}`}>
        <img src={capture.src} srcSet={capture.srcSet}
          sizes={hero ? '(max-width: 996px) 92vw, 60vw' : '(max-width: 996px) 92vw, 1120px'}
          width={capture.width} height={capture.height} alt={alt}
          loading="lazy" fetchPriority={hero ? 'high' : 'auto'} decoding="async" />
        <span className={styles.expandHint} aria-hidden="true">↗ {copy.viewOriginal}</span>
      </CaptureLink>
    );
  });
}
