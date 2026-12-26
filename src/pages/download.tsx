import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import {FaWindows, FaGamepad, FaArrowRight, FaDesktop, FaMicrochip, FaCode, FaHardDrive, FaBoxOpen} from 'react-icons/fa6';

import styles from './download.module.css';
import SiteSurface from '@site/src/components/SiteSurface';
import useRelease, {STORE_URL} from '../useRelease';

export default function Download(): ReactNode {
  const release = useRelease();
  return (
    <Layout title={translate({id: 'download.title', message: '下载'})}
      description={translate({id: 'download.description', message: '下载 FolderRewind Windows 版，选择 Microsoft Store 或 x64、ARM64 Setup EXE，了解安装渠道、系统要求和内置 MineRewind 插件。'})}>
      <SiteSurface>
        <main className={styles.page}>
          <header className={styles.hero}>
            <Heading as="h1" className={styles.title}>
              <Translate id="download.heading">下载 FolderRewind</Translate>
            </Heading>
            <div className={styles.versionLine}>
              <span>Windows 10 1809+ / 11</span>
              <span><Translate id="homepage.v2.free">免费 · 开源</Translate></span>
            </div>
          </header>
          <section className={styles.channelGrid}>
            <article className={styles.downloadCard}>
              <h2><FaWindows aria-hidden="true" /> Microsoft Store
                <small><Translate id="download.badge.recommended">推荐</Translate></small>
              </h2>
              <p><Translate id="download.store.desc">商店负责安装和自动更新，适合日常使用。</Translate></p>
              <Link className="button button--primary" href={STORE_URL}>
                <Translate id="download.store.btn">打开 Microsoft Store</Translate> <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/docs/getting-started/first-backup">
                <Translate id="download.firstBackup">安装后如何开始备份？</Translate>
              </Link>
            </article>
            <article className={styles.downloadCard}>
              <h2><FaBoxOpen aria-hidden="true" /> <Translate id="download.setup">Setup 安装包</Translate>
                <small>{release.version}</small>
              </h2>
              <p><Translate id="download.archHint">无法使用商店时，Intel / AMD 电脑选 x64，Windows on ARM 设备选 ARM64。</Translate></p>
              <Link className="button button--outline button--primary" href={release.url}>
                <Translate id="download.setup.btn">前往 GitHub 选择安装包</Translate> <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/docs/getting-started/installation#verify-setup">
                <Translate id="download.checksum">查看安装提示与 SHA-256 校验方法</Translate>
              </Link>
            </article>
          </section>
          <div className={styles.note}>
            <strong><Translate id="download.notice.title">升级或切换渠道？</Translate></strong>
            <span><Translate id="download.notice.desc">先退出旧版，保留配置、历史和归档，切换后核对来源路径。</Translate></span>
            <Link to="/docs/guides/data-migration"><Translate id="download.notice.upgradeLink">查看迁移指南</Translate> →</Link>
          </div>
          <div className={styles.note}>
            <strong><Translate id="download.legacy">寻找一代产品？</Translate></strong>
            <Link to="/docs/guides/minebackup-v1/installation">
              <Translate id="download.minebackup.installation">一代 MineBackup 的桌面版与服务器 CLI 下载指南</Translate> →
            </Link>
          </div>
          <p className={styles.channelInfo}>
            <Translate id="download.channels">商店和 GitHub 的发布时间可能不同。可在应用「关于」中查看已安装版本。</Translate>
          </p>

          {/* 系统要求 */}
          <section className="margin-top--xl">
            <Heading as="h2" className={styles.sectionTitle}>
              <Translate id="download.sysreq.heading">系统要求</Translate>
            </Heading>
            <div className={styles.sysReqGrid}>
              <div className={styles.sysReqCard}>
                <div className={styles.sysReqIcon}><FaDesktop /></div>
                <div className={styles.sysReqLabel}><Translate id="download.sysreq.os">操作系统</Translate></div>
                <div className={styles.sysReqValue}>Windows 10 1809+ / Windows 11</div>
              </div>
              <div className={styles.sysReqCard}>
                <div className={styles.sysReqIcon}><FaMicrochip /></div>
                <div className={styles.sysReqLabel}><Translate id="download.sysreq.arch">架构</Translate></div>
                <div className={styles.sysReqValue}>x64 / ARM64</div>
              </div>
              <div className={styles.sysReqCard}>
                <div className={styles.sysReqIcon}><FaCode /></div>
                <div className={styles.sysReqLabel}><Translate id="download.sysreq.runtime">运行时</Translate></div>
                <div className={styles.sysReqValue}><Translate id="download.sysreq.runtime.value">.NET 10（应用内已包含）</Translate></div>
              </div>
              <div className={styles.sysReqCard}>
                <div className={styles.sysReqIcon}><FaHardDrive /></div>
                <div className={styles.sysReqLabel}><Translate id="download.sysreq.disk">磁盘空间</Translate></div>
                <div className={styles.sysReqValue}><Translate id="download.sysreq.disk.value">以正式安装器显示为准，备份另需空间</Translate></div>
              </div>
            </div>
          </section>

          {/* 插件下载 */}
          <section className="margin-top--xl">
            <Heading as="h2" className={styles.sectionTitle}>
              <Translate id="download.plugin.heading">官方插件</Translate>
            </Heading>
            <div className="text--center">
              <div className={styles.pluginCard}>
                <div className="download-icon-wrap download-icon-wrap--store">
                  <FaGamepad />
                </div>
                <Heading as="h3">MineRewind</Heading>
                <p className={styles.cardDesc}><Translate id="download.plugin.minerewind.desc" values={{version: release.pluginVersion}}>{'内置 MineRewind {version}，支持存档发现、Java 地图与历史对比、区域备份和世界合并。独立插件也可从官方发布页下载。'}</Translate></p>
                <Link
                  className="button button--outline button--primary"
                  href={'https://github.com/Leafuke/FolderRewind-Plugin-Minecraft/releases/tag/' + release.pluginVersion}>
                  <Translate id="download.plugin.downloadBtn">查看独立插件发布</Translate>
                </Link>
                <span style={{margin: '0 0.5rem'}} />
                <Link
                  className="button button--outline button--secondary"
                  to="/docs/guides/minecraft/overview">
                  <Translate id="download.plugin.docsBtn">查看文档</Translate> <FaArrowRight style={{marginLeft: '0.3rem', fontSize: '0.75em'}} />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </SiteSurface>
    </Layout>
  );
}
