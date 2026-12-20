// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/a72736/Marina-Manager';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Marina Manager',
  tagline: 'A sua marina, sob controlo.',
  favicon: 'img/marina-icon.svg',
  url: 'https://a72736.github.io',
  baseUrl: '/Marina-Manager/',
  organizationName: 'a72736',
  projectName: 'Marina-Manager',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
    localeConfigs: {'pt-PT': {label: 'Português', htmlLang: 'pt-PT'}},
  },
  presets: [
    ['classic', {
      docs: {sidebarPath: './sidebars.js'},
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themeConfig: {
    metadata: [{name: 'description', content: 'Gestão de embarcações, pontões e estadias numa aplicação de consola em Python.'}],
    colorMode: {defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: 'Marina Manager',
      logo: {alt: '', src: 'img/marina-icon.svg'},
      items: [
        {to: '/#funcionalidades', label: 'Funcionalidades', position: 'right'},
        {to: '/#demonstracao', label: 'Demonstração', position: 'right'},
        {type: 'docSidebar', sidebarId: 'marinaSidebar', label: 'Documentação', position: 'right'},
        {href: repo, label: 'GitHub ↗', position: 'right', className: 'github-nav'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Marina Manager', items: [{label: 'Funcionalidades', to: '/#funcionalidades'}, {label: 'Demonstração', to: '/#demonstracao'}]},
        {title: 'Recursos', items: [{label: 'Manual de operação', to: '/docs/Manual/manual/'}, {label: 'Código-fonte no GitHub', href: repo}]},
      ],
      copyright: 'Marina Manager — Projeto de gestão de marinas.',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
  },
};
export default config;