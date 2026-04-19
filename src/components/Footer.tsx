"use client";

import { useLanguage } from '@/i18n';
import Link from 'next/link';

export function Footer() {
  const { t, isRTL } = useLanguage();

  return (
    <footer className="bg-black py-12 border-t border-gray-800" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto max-w-6xl px-8 lg:px-16">
        <div className="grid md:grid-cols-4 gap-12 mb-8 text-start">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2" data-aos="fade-up">
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
              <i className="fa-solid fa-shield-halved text-brand-neon"></i>
              <span className="text-xl font-bold">InstaShield</span>
            </Link>
            <p className="text-gray-500 text-sm max-w-xs">{t('footer_desc')}</p>
          </div>

          {/* Company Links */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h4 className="font-bold mb-4">{t('footer_col_1')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-brand-neon">{t('footer_link_about')}</Link></li>
              <li><a href="#" className="hover:text-brand-neon">{t('footer_link_careers')}</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h4 className="font-bold mb-4">{t('footer_col_2')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/privacy" className="hover:text-brand-neon transition-colors">{t('footer_link_privacy')}</Link></li>
              <li><Link href="/terms" className="hover:text-brand-neon transition-colors">{t('footer_link_terms')}</Link></li>
              <li><Link href="/security" className="hover:text-brand-neon transition-colors">{t('footer_link_sec')}</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600" data-aos="fade-up" data-aos-delay="300" data-aos-offset="0">
          <p>{t('footer_copyright')}</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" className="hover:text-white"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="hover:text-white"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="hover:text-white"><i className="fa-brands fa-linkedin"></i></a>
          </div>
        </div>

        {/* Server Status Section */}
        <div className="mt-8 pt-8 border-t border-gray-800/50 flex justify-center" data-aos="fade-up" data-aos-delay="400" data-aos-offset="0">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-emerald-500 font-medium text-xs">{t('footer_server_status')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
