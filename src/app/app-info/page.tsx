"use client";

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLanguage } from '@/i18n';
import Link from 'next/link';
import { SectionDivider } from '@/components';

export default function AppInfoPage() {
    const { t, isRTL } = useLanguage();

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return (
        <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen bg-brand-dark text-white ${isRTL ? 'font-arabic' : 'font-sans'}`}>

            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-xl">
                <div className="container mx-auto max-w-6xl px-8 py-4 flex items-center justify-between">
                    <Link href="/" className="inline-flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ring-1 ring-white/10">
                            <i className="fa-solid fa-arrow-left text-cyan-400 group-hover:-translate-x-1 transition-transform rtl:rotate-180"></i>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{t('back_to_home')}</span>
                            <span className="font-bold text-lg tracking-tight">InstaShield</span>
                        </div>
                    </Link>
                    <Link
                        href="/contact"
                        className="px-5 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm font-medium text-gray-300 hover:text-white"
                    >
                        {t('contact_page_title')}
                    </Link>
                </div>
            </header>

            {/* Hero */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="container mx-auto max-w-5xl px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-teal-400 to-teal-600 bg-clip-text text-transparent mb-6 py-2 leading-tight">
                        {t('app_info_title')}
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        {t('app_info_hero')}
                    </p>
                    <div className="flex justify-center gap-4">
                        <a href="#" className="px-8 py-3 rounded-full bg-teal-500 text-white font-bold hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20">
                            {t('hero_btn_download')}
                        </a>
                    </div>
                </div>
            </section>

            <SectionDivider />

            {/* Feature Grid */}
            <section className="py-20 bg-white/5">
                <div className="container mx-auto max-w-6xl px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <FeatureCard
                            icon="bolt"
                            title={t('feat_1_title')}
                            desc={t('feat_1_desc')}
                            color="text-yellow-400"
                            delay={0}
                        />
                        <FeatureCard
                            icon="robot"
                            title={t('feat_2_title')}
                            desc={t('feat_2_desc')}
                            color="text-red-400"
                            delay={100}
                        />
                        <FeatureCard
                            icon="chart-simple"
                            title={t('feat_3_title')}
                            desc={t('feat_3_desc')}
                            color="text-green-400"
                            delay={200}
                        />
                        <FeatureCard
                            icon="lock"
                            title={t('feat_4_title')}
                            desc={t('feat_4_desc')}
                            color="text-blue-400"
                            delay={300}
                        />
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section className="py-20">
                <div className="container mx-auto max-w-4xl px-8">
                    <div className="text-center mb-12" data-aos="fade-up">
                        <h2 className="text-3xl font-bold mb-4">{t('app_comp_title')}</h2>
                    </div>

                    <div className="bg-[#161b22] border border-white/10 rounded-2xl overflow-hidden shadow-2xl overflow-x-auto custom-scrollbar" data-aos="fade-up">
                        <div className="min-w-[500px]">
                            <div className="grid grid-cols-3 bg-white/5 border-b border-white/10 p-4 font-bold text-sm md:text-base">
                                <div className="text-gray-400">Feature</div>
                                <div className="text-center text-cyan-400">{t('app_comp_us')}</div>
                                <div className="text-center text-gray-500">{t('app_comp_others')}</div>
                            </div>

                            <ComparisonRow feature={t('app_comp_instant')} us={true} other={false} />
                            <ComparisonRow feature={t('app_comp_ai')} us={true} other={false} />
                            <ComparisonRow feature={t('app_comp_budget')} us={true} other={false} />
                            <ComparisonRow feature={t('app_comp_encrypt')} us={true} other={true} />
                            <ComparisonRow feature="24/7 Support" us={true} other={false} />
                            <ComparisonRow feature="Zero Fees" us={true} other={false} />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center">
                <div className="container mx-auto max-w-2xl px-8">
                    <h2 className="text-3xl font-bold mb-6">{t('cta_title')}</h2>
                    <p className="text-gray-400 mb-8">{t('cta_desc')}</p>
                    <a href="#" className="inline-block px-8 py-3 rounded-full bg-linear-to-r from-blue-600 to-cyan-500 text-white font-bold hover:brightness-110 transition-all">
                        {t('nav_cta')}
                    </a>
                </div>
            </section>

        </div>
    );
}

function FeatureCard({ icon, title, desc, color, delay }: { icon: string; title: string; desc: string; color: string; delay: number }) {
    return (
        <div className="p-8 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 group" data-aos="fade-up" data-aos-delay={delay}>
            <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-2xl mb-6 ${color} group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid fa-${icon}`}></i>
            </div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-400 leading-relaxed">{desc}</p>
        </div>
    );
}

function ComparisonRow({ feature, us, other }: { feature: string, us: boolean, other: boolean }) {
    return (
        <div className="grid grid-cols-3 p-4 border-b border-white/5 hover:bg-white/5 transition-colors items-center">
            <div className="text-gray-300 font-medium text-sm md:text-base pr-4">{feature}</div>
            <div className="text-center">
                {us ? <i className="fa-solid fa-check-circle text-cyan-400 text-xl"></i> : <i className="fa-solid fa-xmark text-gray-600"></i>}
            </div>
            <div className="text-center">
                {other ? <i className="fa-solid fa-check text-gray-500"></i> : <i className="fa-solid fa-xmark text-gray-600"></i>}
            </div>
        </div>
    );
}
