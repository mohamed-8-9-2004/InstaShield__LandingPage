"use client";

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLanguage } from '@/i18n';
import Link from 'next/link';

function TermsContent() {
  const { t, language, toggleLanguage, isRTL } = useLanguage();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 100,
    });
  }, []);
  
  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen bg-[#0B0F19] text-white ${isRTL ? 'font-arabic' : 'font-sans'} relative overflow-hidden`}>
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/4"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-neon/5 rounded-full blur-[120px] translate-y-1/2 translate-x-1/4"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-xl">
        <div className="container mx-auto max-w-6xl px-8 py-4 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-accent/20 to-brand-neon/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ring-1 ring-white/10">
              <i className="fa-solid fa-arrow-left text-brand-accent group-hover:-translate-x-1 transition-transform rtl:rotate-180"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{t('back_to_home')}</span>
              <span className="font-bold text-lg tracking-tight">InstaShield</span>
            </div>
          </Link>

          {/* Quick Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10 backdrop-blur-md absolute left-1/2 -translate-x-1/2">
            <Link 
              href="/privacy" 
              className="px-5 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              {t('footer_link_privacy')}
            </Link>
            <Link 
              href="/terms" 
              className="px-5 py-2 rounded-full text-sm font-medium bg-brand-accent/10 text-brand-accent shadow-[0_0_15px_-5px_var(--color-brand-accent)] border border-brand-accent/20 transition-all duration-300"
            >
              {t('footer_link_terms')}
            </Link>
            <Link 
              href="/security" 
              className="px-5 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              {t('footer_link_sec')}
            </Link>
          </nav>

          <button 
            onClick={toggleLanguage}
            className="group px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 hover:border-brand-accent/50 transition-all duration-300 flex items-center gap-3 backdrop-blur-md"
          >
            <i className="fa-solid fa-globe text-brand-accent"></i>
            <span className="text-sm font-medium text-gray-300 group-hover:text-white">
              {language !== 'ar' ? 'العربية' : 'English'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-4xl px-8 py-20 relative z-10">
        <div className="space-y-16">
          {/* Title Section */}
          <div className="text-center space-y-6" data-aos="fade-down">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-sm font-medium border border-brand-accent/20 mb-4">
              <i className="fa-solid fa-file-contract"></i>
              <span>{t('terms_updated')}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent pb-2 leading-relaxed">
              {t('terms_title')}
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {t('terms_intro_desc')}
            </p>
          </div>

          {/* Content Cards */}
          <div className="grid gap-8">
            {/* Account Terms */}
            <section className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-accent/30 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.15)]" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <i className="fa-solid fa-user-shield text-2xl text-brand-accent"></i>
                </div>
                <div className="space-y-6 flex-1">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">{t('terms_account_title')}</h2>
                    <p className="text-gray-400 leading-relaxed">{t('terms_account_desc')}</p>
                  </div>
                  <div className="grid gap-3">
                    {( [
                      'terms_account_item1',
                      'terms_account_item2',
                      'terms_account_item3',
                    ] as const )
                      .map((key) => (
                        <div key={key} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                          <i className="fa-solid fa-check text-brand-accent mt-1"></i>
                          <span className="text-sm text-gray-300">{t(key)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Payments */}
            <section className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-success/30 transition-colors" data-aos="fade-up" data-aos-delay="200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-brand-success/10 flex items-center justify-center">
                  <i className="fa-solid fa-money-bill-transfer text-xl text-brand-success"></i>
                </div>
                <h2 className="text-2xl font-bold text-white">{t('terms_payments_title')}</h2>
              </div>
              <p className="text-gray-300 leading-relaxed">{t('terms_payments_desc')}</p>
            </section>

            {/* Prohibited Activities */}
            <section className="group p-8 rounded-3xl bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all duration-500" data-aos="fade-up" data-aos-delay="300">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <i className="fa-solid fa-ban text-2xl text-red-500"></i>
                </div>
                <div className="space-y-6 flex-1">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">{t('terms_prohibited_title')}</h2>
                    <p className="text-gray-400 leading-relaxed">{t('terms_prohibited_desc')}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {( [
                      'terms_prohibited_item1',
                      'terms_prohibited_item2',
                      'terms_prohibited_item3',
                      'terms_prohibited_item4',
                    ] as const )
                      .map((key) => (
                        <div key={key} className="flex items-start gap-3 p-3 rounded-xl bg-black/20 border border-red-500/10 hover:border-red-500/30 transition-colors">
                          <i className="fa-solid fa-xmark text-red-500 mt-1"></i>
                          <span className="text-sm text-gray-300">{t(key)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </section>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Liability */}
              <section className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors" data-aos="fade-up" data-aos-delay="400">
                <i className="fa-solid fa-triangle-exclamation text-3xl text-yellow-500 mb-6"></i>
                <h2 className="text-xl font-bold text-white mb-4">{t('terms_liability_title')}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{t('terms_liability_desc')}</p>
              </section>

              {/* Changes */}
              <section className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors" data-aos="fade-up" data-aos-delay="500">
                <i className="fa-solid fa-clock-rotate-left text-3xl text-brand-neon mb-6"></i>
                <h2 className="text-xl font-bold text-white mb-4">{t('terms_changes_title')}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{t('terms_changes_desc')}</p>
              </section>
            </div>

            {/* Contact */}
            <section className="p-8 rounded-3xl bg-gradient-to-r from-brand-accent/20 to-brand-neon/20 border border-brand-accent/20 flex flex-col md:flex-row items-center justify-between gap-6" data-aos="fade-up" data-aos-delay="600">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <i className="fa-solid fa-envelope-open-text text-3xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{t('terms_contact_title')}</h3>
                  <p className="text-sm text-gray-300">{t('terms_contact_desc')}</p>
                </div>
              </div>
              <a href="mailto:legal@instashield.com" className="px-8 py-3 rounded-xl bg-white text-brand-dark font-bold hover:bg-gray-100 transition-colors whitespace-nowrap shadow-lg shadow-white/10">
                Contact Legal
              </a>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="h-20" />
    </div>
  );
}

export default function TermsPage() {
  return (
      <TermsContent />
  );
}
