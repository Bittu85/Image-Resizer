export const languages = {
  en: { label: "English", flag: "🇬🇧", code: "EN", ogLocale: "en_US", name: "English" },
  de: { label: "Deutsch", flag: "🇩🇪", code: "DE", ogLocale: "de_DE", name: "Deutsch" },
  fr: { label: "Français", flag: "🇫🇷", code: "FR", ogLocale: "fr_FR", name: "Français" },
  es: { label: "Español", flag: "🇪🇸", code: "ES", ogLocale: "es_ES", name: "Español" },
  pt: { label: "Português", flag: "🇵🇹", code: "PT", ogLocale: "pt_PT", name: "Português" },
  it: { label: "Italiano", flag: "🇮🇹", code: "IT", ogLocale: "it_IT", name: "Italiano" },
  zh: { label: "中文 (CH)", flag: "🇨🇳", code: "CH", ogLocale: "zh_CN", name: "中文 (Chinese)" }
} as const;

export type SupportedLanguage = keyof typeof languages;

export const defaultLang: SupportedLanguage = "en";
export const showDefaultLang = false;

// UI route mappings if needed
export const routes = {
  de: {},
  fr: {},
  es: {},
  pt: {},
  it: {},
  zh: {}
};
