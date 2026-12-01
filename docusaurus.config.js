// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'CS Grad',
  tagline: '北美 MSCS 申请指南',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://csgrad.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  deploymentBranch: 'gh-pages',
  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'csms-apply', // Usually your GitHub org/user name.
  projectName: 'csgrad', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  future: {
    // Docusaurus Faster: Rspack, SWC and Lightning CSS (@docusaurus/faster).
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      // Off: SWC's HTML minifier drops attribute quotes (name=robots), and the
      // built-output checks in scripts/ match the quoted form.
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
    // faster.ssgWorkerThreads requires this v4 flag. The other v4 flags stay
    // off because they change CSS cascade layers, storage keys and MDX parsing.
    v4: {removeLegacyPostBuildHeadAttribute: true},
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'zh-Hant', 'en', 'ko', 'vi', 'ja', 'es'],
    localeConfigs: {
      'zh-Hans': {
        label: '简体中文',
        htmlLang: 'zh-Hans',
      },
      'zh-Hant': {
        label: '繁體中文',
        htmlLang: 'zh-Hant',
      },
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      ko: {
        label: '한국어',
        htmlLang: 'ko',
      },
      vi: {
        label: 'Tiếng Việt',
        htmlLang: 'vi',
      },
      ja: {
        label: '日本語',
        htmlLang: 'ja',
      },
      es: {
        label: 'Español',
        htmlLang: 'es',
      },
    },
  },

  plugins: ['./plugins/legacy-redirects.cjs'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // This site has no blog content; avoid generating empty blog indexes.
        blog: false,
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/csms-apply/csgrad/tree/main',
        },

        sitemap: {
          // These routes are account, submission, or personalized-result pages.
          // Keep both the default and locale-prefixed variants out of sitemaps.
          ignorePatterns: [
            '**/datapoints-submission-guide',
            '**/f',
            '**/forms-admin',
            '**/management',
            '**/my-dp',
            '**/school-positioning',
            '**/school-positioning-result',
            '**/submit-dp',
          ],
        },

        theme: {
          customCss: './src/css/custom.css',
        },

        gtag: {
          trackingID: 'G-1WE3Z8WE8Z',
          anonymizeIP: true,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      metadata: [{property: 'og:site_name', content: 'CS Grad'}],
      navbar: {
        title: 'CS Grad',
        logo: {
          alt: 'CS Grad Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '项目介绍',
          },
          {
            to: '/datapoints',
            position: 'left',
            label: 'DataPoints',
          },
          {
            to: '/tracker',
            position: 'left',
            label: '申请追踪',
          },
          {
            type: 'custom-schoolPlan',
            position: 'left',
            label: 'School Plan',
            to: '/school-positioning',
          },
          {
            href: 'https://github.com/csms-apply/csgrad',
            label: 'GitHub',
            position: 'right',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '探索',
            items: [
              {
                label: '项目介绍',
                to: '/',
              },
              {
                label: '录取数据',
                to: '/datapoints',
              },
              {
                label: '申请追踪',
                to: '/tracker',
              },
            ],
          },
          {
            title: '社区',
            items: [
              {
                label: 'CS Grad Discord',
                href: 'https://discord.gg/g9x4WCX2xz',
              },
            ],
          },
          {
            title: '关于项目',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/csms-apply/csgrad',
              },
              {
                label: '如何提交 DP',
                to: '/datapoints-submission-guide',
              },
              {
                label: '如何提 PR',
                to: '/contribute',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} CS Grad`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
