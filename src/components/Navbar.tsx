"use client";

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/i18n';
import Link from 'next/link';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _activeSection = activeSection;
  const { language, toggleLanguage, t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Mobile Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;
        if (currentScrollY <= 100) {
          setIsVisible(true);
        } else if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <>
      <nav
        className={`
        fixed w-full z-50 top-0 transition-all duration-500 h-[90px] flex items-center
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}
        ${isMobileMenuOpen ? 'bg-[#0B0F19]' : ''}
      `}
      >
        <div className="container mx-auto max-w-6xl px-8 lg:px-16 py-4 flex justify-between items-center relative">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-50">
            <span className="text-xl font-bold tracking-wide text-white underline underline-offset-4 decoration-cyan-500/30 group-hover:decoration-cyan-500/80 transition-all">InstaShield</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-1 bg-white/10 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/10 font-sans shadow-lg shadow-black/20">

            <Link href="/app-info" className="px-5 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              {t('app_info_title')}
            </Link>

            {/* Security Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('security')}
              onMouseLeave={() =>
                  setActiveDropdown(null)}
            >
              <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2">
                {t('nav_security')}
                <i className="fa-solid fa-chevron-down text-[10px]"></i>
              </button>
              <div className='absolute z-[-1] top-[calc(100%)] left-1/2 -translate-1/2 bg-transparent w-full h-[20px]'></div>
              {activeDropdown === 'security' && (
                <div className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-64 bg-[#2B3230]/95 backdrop-blur-xl border border-teal-500/20 rounded-2xl p-2 shadow-2xl shadow-teal-500/10 animate-in fade-in zoom-in-95 duration-200">
                  <DropdownLink href="/security-status" icon="server" label={t('status_page_title')} />
                  <DropdownLink href="/privacy" icon="lock" label={t('footer_link_privacy')} />
                  <DropdownLink href="/terms" icon="file-contract" label={t('footer_link_terms')} />
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('company')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2">
                Company
                <i className="fa-solid fa-chevron-down text-[10px]"></i>
              </button>
              <div className='absolute z-[-1] top-[calc(100%)] left-1/2 -translate-1/2 bg-transparent w-full h-[20px]'></div>

              {activeDropdown === 'company' && (
                <div className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-56 bg-[#2B3230]/95 backdrop-blur-xl border border-teal-500/20 rounded-2xl p-2 shadow-2xl shadow-teal-500/10 animate-in fade-in zoom-in-95 duration-200">
                  <DropdownLink href="/about" icon="users" label={t('footer_link_about')} />
                  <DropdownLink href="/contact" icon="envelope" label={t('contact_page_title')} />
                </div>
              )}
            </div>

          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 relative z-50">
            <button
              onClick={toggleLanguage}
              className="group px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/5 hover:border-brand-neon/50 transition-all duration-300 flex items-center gap-2 backdrop-blur-md"
            >
              <i className="fa-solid fa-globe text-brand-neon text-xs"></i>
              <span className="text-xs font-medium text-gray-300 group-hover:text-white">
                {language !== 'ar' ? 'العربية' : 'English'}
              </span>
            </button>

            <Link
              href="/contact"
              className="hidden md:flex items-center gap-2 rounded-full px-4 py-1.5 bg-teal-500 text-white hover:bg-teal-400 transition-all duration-300 font-bold text-xs shadow-lg shadow-teal-500/20"
            >
              <span>{t('nav_cta')}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white hover:text-teal-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl w-6 h-6 flex items-center justify-center`}></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#0B0F19] transition-all duration-300 md:hidden flex flex-col pt-32 px-8
            ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}
        `}
      >
        <div className="flex flex-col gap-6 text-center">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-white hover:text-teal-400">Home</Link>
          <Link href="/app-info" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-white hover:text-teal-400">{t('app_info_title')}</Link>
          <Link href="/security-status" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-white hover:text-teal-400">{t('status_page_title')}</Link>
          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-white hover:text-teal-400">{t('footer_link_about')}</Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-white hover:text-teal-400">{t('contact_page_title')}</Link>
          <Link href="/terms" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-white hover:text-teal-400">{t('footer_link_terms')}</Link>

          <div className="h-px w-full bg-white/10 my-4"></div>

          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full py-4 rounded-xl bg-teal-500 text-white font-bold text-lg shadow-lg shadow-teal-500/20"
          >
            {t('nav_cta')}
          </Link>
        </div>
      </div>
    </>
  );
}

function DropdownLink({ href, icon, label, active }: { href: string, icon: string, label: string, active?: boolean }) {
  return (
    <a
      href={href}
      className={`
        flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 mb-0 last:mb-0 group
        ${active ? 'bg-white/10 text-teal-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}
      `}
    >
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${active ? 'bg-teal-500/10 text-teal-400' : 'bg-white/5 text-gray-400 group-hover:text-white group-hover:bg-white/10'}`}>
          <i className={`fa-solid fa-${icon} text-sm`}></i>
        </div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      {active && <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.8)] shrink-0"></div>}
    </a>
  );
}
