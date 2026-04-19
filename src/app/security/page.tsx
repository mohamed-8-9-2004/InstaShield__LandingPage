"use client";

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLanguage } from '@/i18n';
import Link from 'next/link';

function SecurityContent() {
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
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-neon/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-xl">
        <div className="container mx-auto max-w-6xl px-8 py-4 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-neon/20 to-brand-accent/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ring-1 ring-white/10">
              <i className="fa-solid fa-arrow-left text-brand-neon group-hover:-translate-x-1 transition-transform rtl:rotate-180"></i>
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
              className="px-5 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              {t('footer_link_terms')}
            </Link>
            <Link 
              href="/security" 
              className="px-5 py-2 rounded-full text-sm font-medium bg-brand-neon/10 text-brand-neon shadow-[0_0_15px_-5px_var(--color-brand-neon)] border border-brand-neon/20 transition-all duration-300"
            >
              {t('footer_link_sec')}
            </Link>
          </nav>

          <button 
            onClick={toggleLanguage}
            className="group px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 hover:border-brand-neon/50 transition-all duration-300 flex items-center gap-3 backdrop-blur-md"
          >
            <i className="fa-solid fa-globe text-brand-neon"></i>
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-neon/10 text-brand-neon text-sm font-medium border border-brand-neon/20 mb-4">
              <i className="fa-solid fa-lock"></i>
              <span>{t('security_updated')}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent pb-2 leading-relaxed">
              {t('security_title')}
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {t('security_intro_desc')}
            </p>
          </div>

          {/* Content Cards */}
          <div className="grid gap-8">
            {/* Infrastructure */}
            <section className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-neon/30 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.15)]" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-neon/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <i className="fa-solid fa-server text-2xl text-brand-neon"></i>
                </div>
                <div className="space-y-6 flex-1">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">{t('security_infra_title')}</h2>
                    <p className="text-gray-400 leading-relaxed">{t('security_infra_desc')}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {( [
                      'security_infra_item1',
                      'security_infra_item2',
                      'security_infra_item3',
                    ] as const )
                      .map((key) => (
                        <div key={key} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                          <i className="fa-solid fa-check-circle text-brand-neon mt-1"></i>
                          <span className="text-sm text-gray-300">{t(key)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Data Protection */}
            <section className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-accent/30 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.15)]" data-aos="fade-up" data-aos-delay="200">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <i className="fa-solid fa-shield-halved text-2xl text-brand-accent"></i>
                </div>
                <div className="space-y-6 flex-1">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">{t('security_data_title')}</h2>
                    <p className="text-gray-400 leading-relaxed">{t('security_data_desc')}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {( [
                      'security_data_item1',
                      'security_data_item2',
                      'security_data_item3',
                    ] as const )
                      .map((key) => (
                        <div key={key} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                          <i className="fa-solid fa-lock text-brand-accent mt-1"></i>
                          <span className="text-sm text-gray-300">{t(key)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </section>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Authentication */}
              <section className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-success/30 transition-colors" data-aos="fade-up" data-aos-delay="300">
                <i className="fa-solid fa-fingerprint text-3xl text-brand-success mb-6"></i>
                <h2 className="text-xl font-bold text-white mb-4">{t('security_auth_title')}</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{t('security_auth_desc')}</p>
                <ul className="space-y-2">
                    {( [
                      'security_auth_item1',
                      'security_auth_item2',
                      'security_auth_item3',
                    ] as const )
                      .map((key) => (
                        <li key={key} className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-success"></div>
                            {t(key)}
                        </li>
                    ))}
                </ul>
              </section>

              {/* Monitoring */}
              <section className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-orange-500/30 transition-colors" data-aos="fade-up" data-aos-delay="400">
                <i className="fa-solid fa-eye text-3xl text-orange-500 mb-6"></i>
                <h2 className="text-xl font-bold text-white mb-4">{t('security_monitoring_title')}</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{t('security_monitoring_desc')}</p>
                 <ul className="space-y-2">
                    {( [
                      'security_monitoring_item1',
                      'security_monitoring_item2',
                      'security_monitoring_item3',
                    ] as const )
                      .map((key) => (
                        <li key={key} className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                            {t(key)}
                        </li>
                    ))}
                </ul>
              </section>
            </div>

            {/* Contact / Bug Bounty */}
            <section className="p-8 rounded-3xl bg-gradient-to-br from-brand-neon/10 to-brand-accent/10 border border-brand-neon/20 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left" data-aos="fade-up" data-aos-delay="500">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm shrink-0">
                        <i className="fa-solid fa-bug text-2xl text-white"></i>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">{t('security_contact_title')}</h2>
                        <p className="text-gray-400">{t('security_contact_desc')}</p>
                    </div>
                </div>
                <a href="mailto:security@instashield.com" className="px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors shrink-0 whitespace-nowrap">
                    Report Issue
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

export default function SecurityPage() {
  return (
      <SecurityContent />
  );
}
