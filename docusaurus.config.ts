import {themes as prismThemes} from 'prism-react-renderer';
import baseline from './audit/baseline.json';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'FolderRewind - 存档时光机',
  tagline: '面向重要文件、项目资料与游戏存档的现代备份工具',
  favicon: 'img/favicon.ico',
  clientModules: ['./src/routeMotion.ts'],

  future: {
    v4: true,
  },

  url: 'https://folderrewind.top',
  baseUrl: '/',
  customFields: {
    releaseTag: baseline.latestHostRelease,
    pluginVersion: baseline.plugin,
    pluginTag: baseline.latestPluginRelease,
    textPlugin: baseline.textPlugin,
  },
  trailingSlash: true,

  organizationName: 'Leafuke',
  projectName: 'FolderRewind-Site',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {mermaid: true},

  plugins: [function exampleSourceLoader() {
    return {
      name: 'example-source-loader',
      configureWebpack() {
        return {
          resolveLoader: {alias: {'raw-loader': require.resolve('raw-loader')}},
          module: {rules: [{resourceQuery: /raw/, type: 'javascript/auto'}]},
        };
      },
    };
  }],

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {
        label: '中文',
        htmlLang: 'zh-CN',
      },
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          exclude: ['**/superpowers/**'],
          showLastUpdateTime: true,
          editLocalizedFiles: true,
          editUrl:
            'https://github.com/Leafuke/FolderRewind-Site/edit/main/',
        },
        blog: {
          showReadingTime: true,
          showLastUpdateTime: true,
          editLocalizedFiles: true,
          blogTitle: '更新日志',
          blogDescription: 'FolderRewind 版本发布公告、功能更新说明、问题修复记录与项目动态 — 追踪备份工具的演进历程与新特性',
          blogSidebarTitle: '发布记录',
          blogSidebarCount: 'ALL',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/Leafuke/FolderRewind-Site/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        sitemap: {
          lastmod: 'date',
          ignorePatterns: [
            '/404',
            '/404/',
            '/en/404',
            '/en/404/',
            '/search',
            '/search/',
            '/en/search',
            '/en/search/',
            '/blog/authors',
            '/blog/authors/',
            '/en/blog/authors',
            '/en/blog/authors/',
            '/blog/archive',
            '/blog/archive/',
            '/en/blog/archive',
            '/en/blog/archive/',
            '/blog/tags/**',
            '/en/blog/tags/**',
          ],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        indexDocs: true,
        indexBlog: true,
        indexPages: true,
        ignoreFiles: ['404'],
        language: ['zh', 'en'],
        hashed: 'filename',
        searchBarPosition: 'right',
        searchBarShortcut: true,
        searchBarShortcutHint: true,
        searchBarShortcutKeymap: 'mod+k',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchResultLimits: 8,
        searchResultContextMaxLength: 80,
      },
    ],
  ],

  themeConfig: {
    image: 'img/ori.webp',
    // og:title / og:description 由各页面自动生成；twitter 卡片字段回退到对应 og 标签
    metadata: [
      {
        name: 'description',
        content:
          'FolderRewind 是一款面向重要文件、项目资料与游戏存档的现代 Windows 备份工具。 A modern Windows backup tool for important files, project data, and game saves.',
      },
      {property: 'og:type', content: 'website'},
      {property: 'og:site_name', content: 'FolderRewind'},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'FolderRewind',
      logo: {
        alt: 'FolderRewind Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          to: '/docs/intro',
          activeBaseRegex: '^/(?:en/)?docs/(?!guides/minecraft/|plugins/)',
          position: 'left',
          label: '文档',
        },
        {to: '/docs/guides/minecraft/overview', activeBasePath: '/docs/guides/minecraft/', label: 'Minecraft', position: 'left'},
        {to: '/docs/plugins/overview', activeBasePath: '/docs/plugins/', label: '插件', position: 'left'},
        {to: '/download', label: '下载', position: 'left'},
        {to: '/blog', label: '更新日志', position: 'left'},
        {
          href: 'https://github.com/Leafuke/FolderRewind',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {
              label: '快速开始',
              to: '/docs/intro',
            },
            {
              label: 'Minecraft 专题',
              to: '/docs/guides/minecraft/overview',
            },
            {
              label: '插件开发',
              to: '/docs/plugins/developing/quick-start',
            },
          ],
        },
        {
          title: '社区',
          items: [
            {
              label: 'GitHub Discussions',
              href: 'https://github.com/Leafuke/FolderRewind/discussions',
            },
            {
              label: 'GitHub Issues',
              href: 'https://github.com/Leafuke/FolderRewind/issues',
            },
          ],
        },
        {
          title: '下载',
          items: [
            {
              label: 'Microsoft Store',
              href: 'https://apps.microsoft.com/detail/9nwsdgxdqws4',
            },
            {
              label: 'GitHub Releases',
              href: 'https://github.com/Leafuke/FolderRewind/releases',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Leafuke. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['csharp', 'json', 'powershell'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
