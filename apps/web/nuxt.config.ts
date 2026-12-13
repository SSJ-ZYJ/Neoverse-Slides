import { developmentConfig } from '../../config/development'
import { getSiteUrl, siteConfig } from '../../config/site'
import { slidesManifest } from './app/generated/slides'
import { SITE_THEME_INIT_SCRIPT } from './app/utils/site-theme'

const publishedDetailRoutes = slidesManifest
  .filter((slide) => slide.status === 'published')
  .map((slide) => slide.detailPath)

const siteUrl = getSiteUrl(process.env.NEOVERSE_SLIDES_SITE_URL)

export default defineNuxtConfig({
  devServer: {
    host: developmentConfig.portal.host,
    port: developmentConfig.portal.preferredPort,
  },
  compatibilityDate: '2026-10-02',
  devtools: { enabled: false },
  experimental: { viewTransition: true },
  css: [
    '~/assets/css/main.css',
    '~/assets/css/home.css',
    '~/assets/css/library.css',
    '~/assets/css/detail.css',
    '~/assets/css/transitions.css',
  ],
  runtimeConfig: {
    public: {
      siteUrl,
    },
  },
  app: {
    head: {
      title: siteConfig.name,
      htmlAttrs: { lang: siteConfig.locale },
      link: [
        { rel: 'stylesheet', href: '/vendor/neoverse-ui.css' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      script: [
        {
          key: 'site-theme-init',
          innerHTML: SITE_THEME_INIT_SCRIPT,
          tagPriority: 'critical',
        },
      ],
      meta: [
        {
          name: 'description',
          content: siteConfig.description,
        },
      ],
    },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [siteConfig.paths.home, siteConfig.paths.library, ...publishedDetailRoutes],
    },
  },
})
