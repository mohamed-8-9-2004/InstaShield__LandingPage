"use client";

import { useLanguage } from '@/i18n';

export function FraudSection() {
  const { t } = useLanguage();

  return (
    <section id="fraud" className="container mx-auto max-w-6xl px-8 lg:px-16 mb-40">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        {/* Visual */}
        <div className="lg:w-1/2 relative" data-aos="fade-right">
          <div className="w-full max-w-md mx-auto aspect-square bg-gradient-to-br from-red-900/40 to-brand-primary rounded-full flex items-center justify-center relative">
            <div className="absolute inset-0 border border-red-500/20 rounded-full animate-ping opacity-20"></div>
            <div className="w-72 glass-card p-6 rounded-xl border-l-4 border-red-500">
              <div className="flex items-center gap-3 mb-4">
                <i className="fa-solid fa-triangle-exclamation text-red-500 text-2xl"></i>
                <div>
                  <h4 className="font-bold">Suspicious Activity</h4>
                  <p className="text-xs text-gray-400">Just now</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">An attempt to charge $1,200 from New York was detected.</p>
              <div className="flex gap-2">
                <button className="bg-red-500 text-white text-xs py-2 px-4 rounded w-full">Block</button>
                <button className="bg-gray-700 text-white text-xs py-2 px-4 rounded w-full">Verify</button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:w-1/2" data-aos="fade-left">
          <span className="text-red-400 font-semibold tracking-wide uppercase text-sm">{t('sec_fraud_badge')}</span>
          <h2 className="text-4xl font-bold mt-2 mb-6">{t('sec_fraud_title')}</h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            {t('sec_fraud_desc')}
          </p>
          <ul className="space-y-4">
            {([1, 2, 3] as const).map(i => (
              <li key={i} className="flex items-center gap-3">
                <i className="fa-solid fa-check text-brand-success"></i>
                <span>{t(`sec_fraud_list_${i}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
