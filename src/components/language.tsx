'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';
import type { Language, Localized } from '@/lib/utils';
import { translations, type TranslationKey } from '@/content/translations';

const LanguageContext = createContext<{ language: Language; toggle: () => void }>({ language: 'ar', toggle: () => {} });
function subscribe(callback: () => void) {
  window.addEventListener('mix-language', callback);
  return () => window.removeEventListener('mix-language', callback);
}
function snapshot(): Language { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, snapshot, () => 'ar' as const);
  const toggle = () => {
    const next = snapshot() === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('mix-language', next); } catch { /* Storage can be unavailable in private contexts. */ }
    window.dispatchEvent(new Event('mix-language'));
  };
  return <LanguageContext.Provider value={{ language, toggle }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);

export function LocalText({ value, className = '' }: { value: Localized; className?: string }) {
  return <span className={className}><span className="copy-ar" lang="ar">{value.ar}</span><span className="copy-en" lang="en">{value.en}</span></span>;
}
export function Copy({ id, className }: { id: TranslationKey; className?: string }) {
  return <LocalText value={translations[id]} className={className} />;
}
