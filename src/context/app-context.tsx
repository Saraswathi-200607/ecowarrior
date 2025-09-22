'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import en from '@/lib/locales/en.json';
import hi from '@/lib/locales/hi.json';
import pa from '@/lib/locales/pa.json';
import ur from '@/lib/locales/ur.json';

type Language = 'en' | 'hi' | 'pa' | 'ur';
type TranslationKeys = keyof typeof en;

const translations: Record<Language, Record<TranslationKeys, string>> = { en, hi, pa, ur };

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKeys) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: TranslationKeys) => {
    return translations[language]?.[key] || translations['en'][key];
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
