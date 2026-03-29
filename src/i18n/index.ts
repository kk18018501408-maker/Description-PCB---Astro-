import { ui, defaultLang, languages } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}

export function getLocalizedPath(path: string, lang: string) {
  if (lang === defaultLang) {
    return path;
  }
  return `/${lang}${path}`;
}

export interface AlternateLocale {
  lang: string;
  path: string;
  href: string;
  hreflang: string;
  url: string;
}

export function getAlternateLocales(currentPath: string, currentLang: string): AlternateLocale[] {
  const pathWithoutLang = currentLang === defaultLang 
    ? currentPath 
    : currentPath.replace(`/${currentLang}`, '') || '/';
  
  const siteUrl = 'https://www.hdi-pcb.com';
  
  return Object.keys(languages).map(lang => {
    const path = lang === defaultLang ? pathWithoutLang : `/${lang}${pathWithoutLang}`;
    const hreflang = lang === 'zh' ? 'zh-CN' : 'en-US';
    return {
      lang,
      path,
      href: path,
      hreflang,
      url: `${siteUrl}${path}`,
    };
  });
}

export { languages, defaultLang, ui, useTranslationsClient } from './ui';
