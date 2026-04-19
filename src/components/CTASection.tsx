"use client";

import { useLanguage } from '@/i18n';

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section id="download" className="py-24 text-center">
      <div className="container mx-auto max-w-6xl px-8 lg:px-16">
        <h2 className="text-4xl lg:text-5xl font-bold mb-8">{t('cta_title')}</h2>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">{t('cta_desc')}</p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="flex items-center justify-center gap-3 bg-white hover:bg-cyan-500 text-brand-dark px-8 py-4 rounded-xl transition font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <i className="fa-brands fa-google-play text-2xl"></i>
            <div className="text-start leading-none">
              <div className="text-[10px] uppercase font-bold opacity-80">{t('btn_google_sm')}</div>
              <div className="text-lg">Google Play</div>
            </div>
          </button>
          <button className="flex items-center justify-center gap-3 bg-white  hover:bg-cyan-500 text-brand-dark px-8 py-4 rounded-xl transition font-bold shadow-lg">
            <i className="fa-brands fa-apple text-2xl"></i>
            <div className="text-start leading-none">
              <div className="text-[10px] uppercase font-bold opacity-80">{t('btn_apple_sm')}</div>
              <div className="text-lg">App Store</div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
