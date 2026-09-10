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

// Currently, only the root homepage ('/') has translations in de, fr, es, pt, it, zh.
// Subpages (/terms/, /privacy/, /contact/) only exist in English.
// Forcing language prefixes onto non-existent subpages causes 404 errors.
const MULTILINGUAL_ROUTES = new Set(['/']);

/**
 * Compute translated path for a given language
 */
export function useTranslatedPath(lang: SupportedLanguage = defaultLang) {
  return function translatePath(path: string, targetLang: SupportedLanguage = lang): string {
    const clean = cleanPathname(path);

    // Check if path has a hash anchor or file extension
    const hasHash = clean.includes('#');
    const [pathPart, hashPart] = hasHash ? clean.split('#') : [clean, ''];
    const hasExtension = pathPart.split('/').pop()?.includes('.');

    // Ensure trailing slash for directory routes
    let normalizedPath = pathPart;
    if (!hasExtension && !normalizedPath.endsWith('/')) {
      normalizedPath = `${normalizedPath}/`;
    }

    const hashSuffix = hasHash ? `#${hashPart}` : '';

    // If route does not have translations, always link directly to canonical English route
    if (!MULTILINGUAL_ROUTES.has(normalizedPath)) {
      return `${normalizedPath}${hashSuffix}`;
    }

    if (!showDefaultLang && targetLang === defaultLang) {
      return `${normalizedPath}${hashSuffix}`;
    }

    if (normalizedPath === '/') {
      return `/${targetLang}/${hashSuffix}`;
    }

    return `/${targetLang}${normalizedPath}${hashSuffix}`;
  };
}

/**
 * Get canonical and hreflang alternate URLs for SEO
 */
export function getAlternateUrls(currentUrl: URL, siteUrl: string = 'https://imagesresizers.com') {
  const cleanBase = siteUrl.replace(/\/$/, '');
  const clean = cleanPathname(currentUrl.pathname);

  // Skip error pages
  if (clean === '/404' || clean === '/500' || clean === '/404/' || clean === '/500/') {
    return [];
  }

  // Only the homepage ('/') has translations in de, fr, es, pt, it, zh.
  // Subpages (/terms/, /privacy/, /contact/) only exist in English.
  // Generating hreflang tags for non-existent routes causes 404 errors in search engines and SEO audits.
  if (clean !== '/' && clean !== '') {
    return [];
  }

  const alternates: Array<{ lang: string; hreflang: string; url: string }> = [];

  // 1. x-default fallback points to default language (English)
  alternates.push({
    lang: 'x-default',
    hreflang: 'x-default',
    url: `${cleanBase}/`
  });

  // 2. Core supported languages (1-to-1 mapping matching sitemap)
  for (const [code] of Object.entries(languages)) {
    const l = code as SupportedLanguage;
    const path = !showDefaultLang && l === defaultLang 
      ? '/' 
      : `/${l}/`;

    alternates.push({
      lang: l,
      hreflang: l,
      url: `${cleanBase}${path}`
    });
  }

  return alternates;
}
