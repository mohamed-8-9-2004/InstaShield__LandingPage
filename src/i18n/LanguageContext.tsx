"use client";

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { translations, TranslationKey, Language } from './translations';

interface LanguageContextType {
  language: Language;
  isRTL: boolean;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

export function LanguageProvider({ children, defaultLanguage = 'ar' }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  const isRTL = language === 'ar';

  // Load saved language after hydration to avoid SSR/client mismatch
  useEffect(() => {
    const savedLang = localStorage.getItem('instashield-lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'ar') && savedLang !== language) {
    
      setLanguageState(savedLang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('instashield-lang', lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    // Calculate new language based on current state
    setLanguageState(prev => {
      const newLang = prev === 'en' ? 'ar' : 'en';
      localStorage.setItem('instashield-lang', newLang);
      return newLang;
    });
  }, []);

  const t = useCallback((key: TranslationKey): string => {
    return translations[language][key] || key;
  }, [language]);

  const value: LanguageContextType = {
    language,
    isRTL,
    toggleLanguage,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
