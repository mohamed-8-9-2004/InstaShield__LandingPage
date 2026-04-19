"use client";

import { useLanguage } from '@/i18n';

export function SecuritySection() {
  const { t } = useLanguage();

  return (
    <section id="security" className="py-24">
      <div className="container mx-auto max-w-6xl px-8 lg:px-16">
        <div className="bg-gradient-to-r from-brand-primary to-brand-dark border border-gray-700 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
          {/* Icon */}
          <div className="md:w-1/3 flex justify-center">
            <i className="fa-solid fa-shield-halved text-9xl text-brand-neon opacity-80 drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]"></i>
          </div>

          {/* Content */}
          <div className="md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('trust_title')}</h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              {t('trust_desc')}
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm flex items-center gap-2">
                <i className="fa-solid fa-lock text-brand-neon"></i> {t('trust_badge_1')}
              </span>
              <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm flex items-center gap-2">
                <i className="fa-solid fa-fingerprint text-brand-neon"></i> {t('trust_badge_2')}
              </span>
              <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm flex items-center gap-2">
                <i className="fa-solid fa-globe text-brand-neon"></i> {t('trust_badge_3')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
