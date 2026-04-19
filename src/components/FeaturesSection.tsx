"use client";

import React, { useRef, useEffect } from 'react';
import { useLanguage } from '@/i18n';
import { TranslationKey } from '@/i18n/translations';

interface FeatureItem {
  icon: string;
  color: string;
  title: TranslationKey;
  desc: TranslationKey;
}

const features: FeatureItem[] = [
  { icon: 'bolt', color: 'blue', title: 'feat_1_title', desc: 'feat_1_desc' },
  { icon: 'user-shield', color: 'red', title: 'feat_2_title', desc: 'feat_2_desc' },
  { icon: 'chart-pie', color: 'green', title: 'feat_3_title', desc: 'feat_3_desc' },
  { icon: 'lock', color: 'indigo', title: 'feat_4_title', desc: 'feat_4_desc' }
];

const colorMap: Record<string, { text: string, glow: string }> = {
  blue: { text: 'text-blue-400', glow: 'rgba(59, 130, 246, 0.2)' },
  red: { text: 'text-red-400', glow: 'rgba(239, 68, 68, 0.2)' },
  green: { text: 'text-green-400', glow: 'rgba(34, 197, 94, 0.2)' },
  indigo: { text: 'text-teal-400', glow: 'rgba(20, 184, 166, 0.2)' },
};

export function FeaturesSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardsRef.current = cardsRef.current.slice(0, features.length);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  };

  const handleMouseLeave = () => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      card.style.setProperty('--mouse-x', '9999px');
      card.style.setProperty('--mouse-y', '9999px');
    });
  };

  return (
    <section id="features" className="py-24 bg-brand-primary/5 relative overflow-hidden">

      <div className="container mx-auto max-w-6xl px-8 lg:px-16" ref={containerRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {features.map((feat, idx) => {
            const colors = colorMap[feat.color] || colorMap.blue;

            return (
              <div
                key={idx}
                ref={el => { cardsRef.current[idx] = el; }}
                className="group relative rounded-3xl bg-white/5 p-px transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                {/* Spotlight Border Wrapper */}
                <div
                  className="absolute inset-0 rounded-3xl transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.4), transparent 40%)`
                  }}
                />

                {/* Card Content */}
                <div className="relative h-full bg-[#1b2335] backdrop-blur-xl rounded-3xl p-8 overflow-hidden">
                  {/* Inner Neon Glow */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), ${colors.glow}, transparent 60%)`
                    }}
                  />

                  {/* Icon */}
                  <div className={`relative w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${colors.text} mb-6 text-2xl border border-white/5 transition-transform duration-300`}>
                    <i className={`fa-solid fa-${feat.icon}`}></i>
                  </div>

                  {/* Text */}
                  <h3 className="relative text-xl font-bold mb-3 text-white transition-colors">
                    {t(feat.title)}
                  </h3>
                  <p className="relative text-sm text-gray-400 leading-relaxed font-medium">
                    {t(feat.desc)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
