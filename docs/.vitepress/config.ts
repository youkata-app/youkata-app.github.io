import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Youkata',
  description:
    'Watch anime, movies, and TV on Android TV, Android, and Windows with D-pad navigation, tracking sync, soft subtitles, and local-first privacy.',
  lang: 'en-US',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',
  srcExclude: ['public/placeholders/README.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo-mark.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/icon-512.png' }],
    ['meta', { name: 'theme-color', content: '#1D1A18' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Youkata' }],
    ['meta', { property: 'og:title', content: 'Youkata — Built for the big screen.' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Stream anime, movies, and TV on Android TV, Android, and Windows with D-pad controls, tracking sync, soft subtitles, and local-first privacy.',
      },
    ],
    ['meta', { property: 'og:url', content: 'https://youkata-app.github.io/' }],
    ['meta', { property: 'og:image', content: 'https://youkata-app.github.io/youkata-banner.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://youkata-app.github.io/youkata-banner.png' }],
  ],

  sitemap: {
    hostname: 'https://youkata-app.github.io',
  },

  themeConfig: {
    logo: { src: '/logo-mark.svg', alt: 'Youkata' },
    siteTitle: 'Youkata',

    nav: [
      { text: 'Download', link: '/download/', activeMatch: '/download/' },
      { text: 'Docs', link: '/docs/getting-started', activeMatch: '/docs/' },
      { text: 'FAQ', link: '/faq/', activeMatch: '/faq/' },
      {
        text: 'More',
        items: [
          { text: 'Changelogs', link: '/changelogs/' },
          { text: 'Privacy Policy', link: '/privacy/' },
          { text: 'DMCA Notice', link: '/dmca/' },
          { text: 'Trakt Notice', link: '/trakt-notice/' },
          { text: 'Discord Community', link: 'https://discord.gg/hcpskm2aWm' },
        ],
      },
    ],

    sidebar: {
      '/docs/': defaultSidebar(),
      '/faq/': defaultSidebar(),
      '/download/': defaultSidebar(),
      '/changelogs/': defaultSidebar(),
      '/privacy/': defaultSidebar(),
      '/trakt-notice/': defaultSidebar(),
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/youkata-app', ariaLabel: 'Youkata GitHub' },
      { icon: 'discord', link: 'https://discord.gg/hcpskm2aWm', ariaLabel: 'Youkata Discord' },
    ],

    footer: {
      message:
        'Youkata does not host or store media files. Youkata uses Trakt but is not endorsed or certified by Trakt.<br /><a href="/privacy/">Privacy Policy</a> · <a href="/dmca/">DMCA</a> · <a href="/trakt-notice/">Trakt Notice</a> · <a href="https://discord.gg/hcpskm2aWm" target="_blank" rel="noreferrer">Discord</a>',
      copyright: 'Copyright © 2026 Youkata',
    },

    docFooter: {
      prev: 'Previous page',
      next: 'Next page',
    },
  },
})

function defaultSidebar() {
  return [
    {
      text: 'Get Youkata',
      items: [
        { text: 'Download', link: '/download/' },
        { text: 'Changelogs', link: '/changelogs/' },
      ],
    },
    {
      text: 'Guides',
      items: [
        { text: 'Getting Started', link: '/docs/getting-started' },
        { text: 'Tracking & Sync', link: '/docs/tracking' },
        { text: 'Playback & Subtitles', link: '/docs/playback-subtitles' },
        { text: 'Navigation & Discovery', link: '/docs/navigation' },
        { text: 'Updates & Mirrors', link: '/docs/updates-mirrors' },
        { text: 'Troubleshooting', link: '/docs/troubleshooting' },
      ],
    },
    {
      text: 'Help & Legal',
      items: [
        { text: 'FAQ', link: '/faq/' },
        { text: 'Privacy Policy', link: '/privacy/' },
        { text: 'DMCA Notice', link: '/dmca/' },
        { text: 'Trakt Notice', link: '/trakt-notice/' },
      ],
    },
  ]
}
