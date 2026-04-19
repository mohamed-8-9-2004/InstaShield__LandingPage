"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/i18n';

export function NewsletterSection() {
  const { t, isRTL } = useLanguage();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-900/20 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-[#1b2335]/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 text-center" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-500/10 text-teal-400 mb-8 border border-teal-500/20">
            <i className="fa-regular fa-envelope text-3xl"></i>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            {t('newsletter_title')}
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            {t('newsletter_desc')}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletter_placeholder')}
              className={`flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500/50 focus:bg-white/10 transition-all ${isRTL ? 'text-right' : 'text-left'}`}
              required
            />
            <button
              type="submit"
              className="px-8 py-4 bg-linear-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-teal-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {t('newsletter_button')}
            </button>
          </form>
          
          <p className="mt-6 text-sm text-gray-500">
            {t('newsletter_note')}
          </p>
        </div>
      </div>
    </section>
  );
}
