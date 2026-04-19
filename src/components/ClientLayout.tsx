"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { LanguageProvider } from '@/i18n';
import { Footer } from '@/components';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const pathname = usePathname();
  // We can choose to hide footer on specific pages if needed, but user asked for it on all screens.
  
  return (
    <LanguageProvider>
      {children}
      <Footer />
    </LanguageProvider>
  );
}
