"use client";

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLanguage } from '@/i18n';
import Link from 'next/link';
import { SystemStatus } from '@/components/SystemStatus';

export default function SecurityStatusPage() {
    const { t, isRTL } = useLanguage();

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return (
        <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen bg-brand-dark text-white ${isRTL ? 'font-arabic' : 'font-sans'}`}>

            <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-xl">
                <div className="container mx-auto max-w-6xl px-8 py-4 flex items-center justify-between">
                    <Link href="/" className="inline-flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ring-1 ring-white/10">
                            <i className="fa-solid fa-arrow-left text-teal-400 group-hover:-translate-x-1 transition-transform rtl:rotate-180"></i>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{t('back_to_home')}</span>
                            <span className="font-bold text-lg tracking-tight">InstaShield</span>
                        </div>
                    </Link>
                </div>
            </header>

            <div className="container mx-auto max-w-4xl px-8 py-20">
                <div className="text-center mb-16" data-aos="fade-down">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('status_page_title')}</h1>
                    <p className="text-xl text-gray-400">{t('status_page_desc')}</p>
                </div>

                <SystemStatus />

                <div className="mt-20 p-8 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-4">
                    <i className="fa-solid fa-circle-info text-blue-400 text-xl mt-1"></i>
                    <div>
                        <h3 className="font-bold text-lg text-blue-100 mb-2">About System Status</h3>
                        <p className="text-sm text-blue-200/70 leading-relaxed">
                            Our systems are monitored 24/7. This dashboard provides real-time visibility into the performance of our core infrastructure.
                            If you are experiencing issues not reflected here, please contact support.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}
