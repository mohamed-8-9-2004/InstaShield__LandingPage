"use client";

import { useLanguage } from '@/i18n';
import { TranslationKey } from '@/i18n/translations';

interface NavItemProps {
  href: string;
  translationKey: TranslationKey;
  activeSection: string;
}

export function NavItem({ href, translationKey, activeSection }: NavItemProps) {
  const { t } = useLanguage();
  const isActive = activeSection === href.replace('#', '');
  
  return (
    <a 
      href={href} 
      className={`relative px-5 py-2 rounded-full transition-all duration-300 text-sm font-medium ${
        isActive 
          ? 'bg-white/10 text-white' 
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      {t(translationKey)}
    </a>
  );
}
