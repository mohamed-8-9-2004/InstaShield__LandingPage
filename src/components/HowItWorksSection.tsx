"use client";

import { useLanguage } from '@/i18n';
import { TranslationKey } from '@/i18n/translations';

interface StepItem {
  icon: string;
  color: string;
  step: 1 | 2 | 3;
}

const steps: StepItem[] = [
  { icon: 'download', color: 'brand-neon', step: 1 },
  { icon: 'link', color: 'brand-accent', step: 2 },
  { icon: 'paper-plane', color: 'brand-success', step: 3 }
];

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="py-24 bg-brand-primary/20">
      <div className="container mx-auto max-w-6xl px-8 lg:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">{t('how_title')}</h2>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Dashed Line Connector */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-gray-700 -z-10"></div>

          {steps.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center"
              data-aos="fade-up"
              data-aos-delay={idx * 150}
            >
              <div className={`w-24 h-24 bg-brand-dark border border-gray-700 rounded-full flex items-center justify-center text-3xl text-${item.color} mb-6 shadow-lg z-10`}>
                <i className={`fa-solid fa-${item.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3">{t(`step_${item.step}_title` as TranslationKey)}</h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">{t(`step_${item.step}_desc` as TranslationKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
