import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {
  FaCubes,
  FaServer,
  FaSkullCrossbones,
  FaTriangleExclamation,
} from 'react-icons/fa6';

import styles from './styles.module.css';

type EcosystemCard = {
  icon: ReactNode;
  iconClassName: string;
  title: ReactNode;
  description: ReactNode;
  audience: ReactNode;
  link: string;
};

const cards: EcosystemCard[] = [
  {
    icon: <FaCubes aria-hidden="true" />,
    iconClassName: styles.modIcon,
    title: <Translate id="minecraft.ecosystem.minebackupMod.title">MineBackup-Mod</Translate>,
    description: (
      <Translate id="minecraft.ecosystem.minebackupMod.description">
        游戏内联动模组，协调保存、退出、热备份、热还原与自动重进。
      </Translate>
    ),
    audience: (
      <Translate id="minecraft.ecosystem.minebackupMod.audience">
        单机、LAN 房主与模组专服
      </Translate>
    ),
    link: '/docs/guides/minecraft/minebackup-mod',
  },
  {
    icon: <FaServer aria-hidden="true" />,
    iconClassName: styles.pluginIcon,
    title: <Translate id="minecraft.ecosystem.minebackupPlugin.title">MineBackupPlugin</Translate>,
    description: (
      <Translate id="minecraft.ecosystem.minebackupPlugin.description">
        了解 Spigot/Paper 停服备份方法和支持联动 v3 的开发版插件。
      </Translate>
    ),
    audience: (
      <Translate id="minecraft.ecosystem.minebackupPlugin.audience">
        Spigot / Paper 专用服务器
      </Translate>
    ),
    link: '/docs/guides/minecraft/minebackup-plugin',
  },
  {
    icon: <FaSkullCrossbones aria-hidden="true" />,
    iconClassName: styles.deathIcon,
    title: <Translate id="minecraft.ecosystem.deathRewind.title">Death Rewind（死亡回溯）</Translate>,
    description: (
      <Translate id="minecraft.ecosystem.deathRewind.description">
        定时创建检查点，房主可从死亡界面请求回到最新备份。
      </Translate>
    ),
    audience: (
      <Translate id="minecraft.ecosystem.deathRewind.audience">
        单机与 LAN 房主，按加载器选包
      </Translate>
    ),
    link: '/docs/guides/minecraft/death-rewind',
  },
  {
    icon: <FaTriangleExclamation aria-hidden="true" />,
    iconClassName: styles.accidentIcon,
    title: <Translate id="minecraft.ecosystem.jea.title">Just Enough Accidents（险兆备份）</Translate>,
    description: (
      <Translate id="minecraft.ecosystem.jea.description">
        检测到险兆时请求世界快照，快照可能已经包含伤害。
      </Translate>
    ),
    audience: (
      <Translate id="minecraft.ecosystem.jea.audience">
        单机、LAN 房主及部分 Fabric 专服
      </Translate>
    ),
    link: '/docs/guides/minecraft/just-enough-accidents',
  },
];

export default function MinecraftEcosystem(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="minecraft-ecosystem-heading">
      <h2 id="minecraft-ecosystem-heading" className={styles.heading}>
        <Translate id="minecraft.ecosystem.heading">联动组件生态</Translate>
      </h2>
      <p className={styles.intro}>
        <Translate id="minecraft.ecosystem.intro">
          先在托管世界的机器上配置备份主程序，再按游戏加载器或服务器类型选择联动组件。附属模组通过 MineBackup-Mod 请求备份。
        </Translate>
      </p>
      <div className={styles.grid}>
        {cards.map((card) => (
          <Link className={styles.card} to={card.link} key={card.link}>
            <span className={`${styles.icon} ${card.iconClassName}`}>{card.icon}</span>
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.description}>{card.description}</p>
            <span className={styles.audience}>{card.audience}</span>
            <span className={styles.readMore}>
              <Translate id="minecraft.ecosystem.readMore">查看组件说明 →</Translate>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
