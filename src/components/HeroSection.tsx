"use client";

import { useLanguage } from '@/i18n';
import MagneticButton from './MagneticButton';
import Image from 'next/image';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-24 pb-12 lg:pt-36 lg:pb-32 overflow-hidden min-h-screen">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-700/70 rounded-full blur-[150px] -z-10"></div>

      <div className="container mx-auto px-4 text-center z-10 relative mb-16">
        <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight" data-aos="fade-up">
          {t('hero_title_new')} <span className="bg-linear-to-r from-teal-400 to-teal-600 bg-clip-text text-transparent">{t('hero_app_name')}</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-medium" data-aos="fade-up" data-aos-delay="100">
          {t('hero_desc_new')}
        </p>

        <div data-aos="fade-up" data-aos-delay="200">
          <MagneticButton
            href="#download"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 text-black font-bold rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(20,184,166,0.3)]"
          >
            <span>{t('hero_btn_download')}</span>
          </MagneticButton>
        </div>
      </div>

      {/* Visual Section */}
      <div className="relative w-full max-w-[1400px] mx-auto perspective-1000 mt-12">
        {/* Mobile: Full View Carousel */}
        <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-8 px-8 pb-12 hide-scrollbar py-8">
          {/* Mobile Carousel Items - Scaled Down & Spaced */}
          <div className="snap-center shrink-0 w-[240px] transform transition-transform duration-500">
            <div className="scale-95">
              <PhoneMockup variant="security" />
            </div>
          </div>
          <div className="snap-center shrink-0 w-[240px] transform transition-transform duration-500">
            <div className="scale-100 drop-shadow-[0_20px_40px_rgba(6,182,212,0.25)]">
              <PhoneMockup variant="home" isMain />
            </div>
          </div>
          <div className="snap-center shrink-0 w-[240px] transform transition-transform duration-500">
            <div className="scale-95">
              <PhoneMockup variant="analytics" />
            </div>
          </div>
        </div>

        {/* Desktop Layout: Cut-off Bottom Look */}
        <div className="hidden lg:block relative w-full h-[220px]">
          {/* Left Phone - Analytics */}
          <div className="absolute top-24 left-[15%] z-10 transform -rotate-6" data-aos="fade-right" data-aos-delay="400">
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-300">
              <PhoneMockup variant="analytics" />
            </div>
          </div>

          {/* Right Phone - Security */}
          <div className="absolute top-24 right-[15%] z-10 transform rotate-6" data-aos="fade-left" data-aos-delay="400">
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-300">
              <PhoneMockup variant="security" />
            </div>
          </div>

          {/* Center Phone - Main Home */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 transform" data-aos="fade-up" data-aos-delay="500">
            <div className="drop-shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <PhoneMockup variant="home" isMain />
            </div>
          </div>

          {/* Gradient overlay at bottom to smooth the cut-off if needed, or just let overflow hide it */}
          {/* <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0B0F19] to-transparent z-30 pointer-events-none"></div> */}
        </div>
      </div>
    </section>
  );
}

function PhoneMockup({ variant = "home", isMain = false }: { variant?: "home" | "analytics" | "security", isMain?: boolean }) {
  // Map variants to image files
  const imageMap = {
    analytics: '/home.png',
    home: '/left.png',
    security: '/right.png'
  };

  return (
    <div className={`
      relative bg-brand-dark/95 border-10 border-gray-800 rounded-[45px] overflow-hidden shadow-2xl
      ${isMain ? 'w-[340px] h-[680px] border-brand-dark' : 'w-[320px] h-[640px] opacity-90'}
    `}>

      {/* Image Content */}
      <div className="h-full w-full overflow-hidden">
        <Image
          src={imageMap[variant]}
          alt={`${variant} screen`}
          width={340}
          height={680}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
