"use client";

import { useLanguage } from '@/i18n';

export function BudgetSection() {
  const { t } = useLanguage();

  return (
    <section id="budget" className="container mx-auto max-w-6xl px-8 lg:px-16">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-20">
        {/* Content */}
        <div className="lg:w-1/2" data-aos="fade-right">
          <span className="text-brand-neon font-semibold tracking-wide uppercase text-sm">{t('sec_budget_badge')}</span>
          <h2 className="text-4xl font-bold mt-2 mb-6">{t('sec_budget_title')}</h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            {t('sec_budget_desc')}
          </p>
          <a href="#" className="text-brand-neon font-bold hover:underline inline-flex items-center gap-2">
            {t('sec_budget_link')} <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        {/* Visual */}
        <div className="lg:w-1/2" data-aos="fade-left">
          <div className="relative w-full max-w-md mx-auto">
            <div className="glass-card p-8 rounded-3xl relative z-10">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-gray-400 text-sm">This Month</p>
                  <h3 className="text-3xl font-bold text-white">$1,450 <span className="text-sm text-green-400 font-normal">(-12%)</span></h3>
                </div>
                <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
                  <i className="fa-solid fa-sliders text-gray-400"></i>
                </div>
              </div>
              <div className="flex items-end gap-3 h-32">
                <div className="w-1/5 bg-gray-700 h-[40%] rounded-t-lg"></div>
                <div className="w-1/5 bg-gray-700 h-[60%] rounded-t-lg"></div>
                <div className="w-1/5 bg-cyan-500 h-[85%] rounded-t-lg shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                <div className="w-1/5 bg-gray-700 h-[50%] rounded-t-lg"></div>
                <div className="w-1/5 bg-gray-700 h-[30%] rounded-t-lg"></div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-neon rounded-full blur-[60px] opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
