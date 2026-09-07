import { languages, defaultLang, showDefaultLang, type SupportedLanguage } from './ui';
import { en } from './translations/en';
import { de } from './translations/de';
import { fr } from './translations/fr';
import { es } from './translations/es';
import { pt } from './translations/pt';
import { it } from './translations/it';
import { zh } from './translations/zh';

export const translations = {
  en,
  de,
  fr,
  es,
  pt,
  it,
  zh
};

/**
 * Get language key from current URL pathname
 */
export function getLangFromUrl(url: URL): SupportedLanguage {
  const parts = url.pathname.split('/').filter(Boolean);
  const firstPart = parts[0];
  if (firstPart && firstPart in languages) {
    return firstPart as SupportedLanguage;
  }
  return defaultLang;
}

/**
 * Get translation dictionary for given language
 */
export function useTranslations(lang: SupportedLanguage = defaultLang) {
  return translations[lang] || translations[defaultLang];
}

/**
 * Clean path by removing any existing language prefix
 */
export function cleanPathname(pathname: string): string {
  let p = pathname;
  for (const l of Object.keys(languages)) {
    if (p === `/${l}` || p === `/${l}/`) {
      return '/';
    }
    if (p.startsWith(`/${l}/`)) {
      p = p.slice(l.length + 1);
      break;
    }
  }
  if (!p.startsWith('/')) {
    p = `/${p}`;
  }
  return p;
}

/**
 * Compute translated path for a given language
 */
export function useTranslatedPath(lang: SupportedLanguage = defaultLang) {
  return function translatePath(path: string, targetLang: SupportedLanguage = lang): string {
    const clean = cleanPathname(path);
    if (!showDefaultLang && targetLang === defaultLang) {
      return clean;
    }
    const cleanNoSlash = clean === '/' ? '' : clean;
    return `/${targetLang}${cleanNoSlash}`;
  };
}

/**
 * Get canonical and hreflang alternate URLs for SEO
 */
export function getAlternateUrls(currentUrl: URL, siteUrl: string = 'https://imagesresizerai.com') {
  const cleanBase = siteUrl.replace(/\/$/, '');
  const clean = cleanPathname(currentUrl.pathname);

  // Skip error pages
  if (clean === '/404' || clean === '/500') {
    return [];
  }

  // Ensure trailing slash for directory routes
  const cleanPath = clean === '/' ? '/' : (clean.endsWith('/') ? clean : `${clean}/`);

  const alternates: Array<{ lang: string; hreflang: string; url: string }> = [];

  // 1. x-default fallback points to default language (English)
  alternates.push({
    lang: 'x-default',
    hreflang: 'x-default',
    url: `${cleanBase}${cleanPath}`
  });

  // 2. Core supported languages
  for (const [code] of Object.entries(languages)) {
    const l = code as SupportedLanguage;
    const path = !showDefaultLang && l === defaultLang 
      ? cleanPath 
      : `/${l}${cleanPath === '/' ? '/' : cleanPath}`;

    alternates.push({
      lang: l,
      hreflang: l,
      url: `${cleanBase}${path}`
    });
  }

  // 3. Additional high-value regional & alias hreflang tags
  const zhPath = `/zh${cleanPath === '/' ? '/' : cleanPath}`;
  alternates.push({
    lang: 'zh-CN',
    hreflang: 'zh-CN',
    url: `${cleanBase}${zhPath}`
  });
  alternates.push({
    lang: 'zh-Hans',
    hreflang: 'zh-Hans',
    url: `${cleanBase}${zhPath}`
  });
  alternates.push({
    lang: 'ch',
    hreflang: 'ch',
    url: `${cleanBase}${zhPath}`
  });

  return alternates;
}
