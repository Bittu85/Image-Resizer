// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://imagesresizers.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'fr', 'es', 'pt', 'it', 'zh'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  redirects: {
    '/ch': '/zh/',
    '/sitemap.xml': '/sitemap-index.xml',
    // Terms redirects
    '/de/terms': '/terms/',
    '/es/terms': '/terms/',
    '/fr/terms': '/terms/',
    '/it/terms': '/terms/',
    '/pt/terms': '/terms/',
    '/zh/terms': '/terms/',
    '/en/terms': '/terms/',
    // Privacy redirects
    '/de/privacy': '/privacy/',
    '/es/privacy': '/privacy/',
    '/fr/privacy': '/privacy/',
    '/it/privacy': '/privacy/',
    '/pt/privacy': '/privacy/',
    '/zh/privacy': '/privacy/',
    '/en/privacy': '/privacy/',
    // Contact redirects
    '/de/contact': '/contact/',
    '/es/contact': '/contact/',
    '/fr/contact': '/contact/',
    '/it/contact': '/contact/',
    '/pt/contact': '/contact/',
    '/zh/contact': '/contact/',
    '/en/contact': '/contact/'
  },
  integrations: [
    sitemap({
      xslURL: '/sitemap.xsl',
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
          fr: 'fr',
          es: 'es',
          pt: 'pt',
          it: 'it',
          zh: 'zh'
        }
      },
      serialize(item) {
        if (item.links && item.links.length > 0) {
          const hasDefault = item.links.some(
            (l) => l.hreflang === 'x-default' || l.lang === 'x-default'
          );
          if (!hasDefault) {
            item.links.push({
              url: 'https://imagesresizers.com/',
              lang: 'x-default'
            });
          }
        }
        return item;
      },
      filter: (page) =>
        !page.endsWith('/404') &&
        !page.endsWith('/404/') &&
        !page.endsWith('/500') &&
        !page.endsWith('/500/')
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
