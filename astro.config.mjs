// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://imagesresizerai.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'fr', 'es', 'pt', 'it', 'zh'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  redirects: {
    '/ch': '/zh'
  },
  integrations: [
    sitemap({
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
              url: 'https://imagesresizerai.com/',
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
