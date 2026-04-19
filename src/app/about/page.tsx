"use client";

import React, { useEffect } from 'react';
import AOS from 'aos';
// import 'aos/dist/aos.css'; // Removed due to missing module/type declarations error
import { useLanguage } from '@/i18n';
import Link from 'next/link';
import Image from 'next/image';
import { SectionDivider } from '@/components';

function AboutContent() {
    const { t, isRTL, language, toggleLanguage } = useLanguage();
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);
    return (
        <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen bg-black text-white selection:bg-teal-500/30 ${isRTL ? 'font-arabic' : 'font-sans'}`}>
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-xl">
                <div className="container mx-auto max-w-6xl px-8 py-4 flex items-center justify-between">
                    <Link href="/" className="inline-flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-brand-neon/20 to-brand-accent/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ring-1 ring-white/10">
                            <i className="fa-solid fa-arrow-left text-brand-neon group-hover:-translate-x-1 transition-transform rtl:rotate-180"></i>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{t('back_to_home')}</span>
                            <span className="font-bold text-lg tracking-tight">InstaShield</span>
                        </div>
                    </Link>

                    {/* No pill nav here as requested */}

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

            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="container mx-auto max-w-6xl px-8 lg:px-16 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent pb-2 leading-relaxed">
                        {t('about_title')}
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
                        {t('about_subtitle')}
                    </p>
                </div>
            </section>

            {/* Mission & App Intro */}
            <section className="py-16 bg-white/5 border-y border-white/5">
                <div className="container mx-auto max-w-6xl px-8 lg:px-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div data-aos="fade-right">
                            <h2 className="text-3xl font-bold mb-6 text-teal-400">{t('about_mission_title')}</h2>
                            <p className="text-gray-300 leading-relaxed text-lg mb-6">
                                {t('about_mission_desc')}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-400 text-sm font-medium">
                                    <i className="fa-solid fa-graduation-cap mx-2"></i>
                                    {t('grad_project')}
                                </div>
                                <div className="px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-400 text-sm font-medium">
                                    <i className="fa-solid fa-university mx-2"></i>
                                    Mansoura University
                                </div>
                            </div>
                        </div>
                        <div className="relative group" data-aos="fade-left">
                            <div className="absolute inset-0 bg-linear-to-r from-teal-500 to-teal-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="relative bg-black/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center">
                                        <i className="fa-solid fa-shield-halved text-2xl text-teal-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{t('about_card_title')}</h3>
                                        <p className="text-sm text-gray-400">{t('about_card_subtitle')}</p>
                                    </div>
                                </div>
                                <p className="text-gray-400 leading-relaxed text-start" dir={isRTL ? "rtl" : "ltr"}>
                                    {t('about_card_desc')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <SectionDivider />

            {/* Timeline Section */}
            <section className="py-20 relative">
                <div className="container mx-auto max-w-4xl px-8">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl font-bold mb-4">{t('time_title')}</h2>
                    </div>

                    <div className="relative border-l-2 border-white/10 ml-4 md:ml-1/2 md:-translate-x-[1px] space-y-12">
                        <TimelineItem
                            year="2025"
                            title={t('time_p1_title')}
                            desc={t('time_p1_desc')}
                            align="left"
                            delay={0}
                        />
                        <TimelineItem
                            year="2025"
                            title={t('time_p2_title')}
                            desc={t('time_p2_desc')}
                            align="right"
                            delay={100}
                        />
                        <TimelineItem
                            year="2026"
                            title={t('time_p3_title')}
                            desc={t('time_p3_desc')}
                            align="left"
                            delay={200}
                        />
                        <TimelineItem
                            year="2026"
                            title={t('time_p4_title')}
                            desc={t('time_p4_desc')}
                            align="right"
                            delay={300}
                        />
                    </div>
                </div>
            </section>

            {/* Team Section Removed */}
            <SectionDivider />
            {/* Map & Contact */}
            <section className="py-20 bg-linear-to-b from-black to-gray-900">
                <div className="container mx-auto max-w-6xl px-8 lg:px-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Contact Info */}
                        <div data-aos="fade-right">
                            <div className="inline-block px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-wider mb-4">
                                Contact Us
                            </div>
                            <h2 className="text-4xl font-bold mb-6">{t('about_contact_title')}</h2>
                            <p className="text-gray-400 mb-10 text-lg">{t('about_contact_desc')}</p>

                            <div className="space-y-6">
                                <a href="mailto:contact@instashield.com" className="flex items-start gap-4 p-5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-teal-500/30 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                                        <i className="fa-solid fa-envelope" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1 group-hover:text-teal-400 transition-colors">{t('contact_email')}</h4>
                                        <p className="text-gray-400 font-mono text-sm">contact@instashield.com</p>
                                    </div>
                                </a>

                                <a href="tel:+201000000000" className="flex items-start gap-4 p-5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-teal-500/30 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                                        <i className="fa-solid fa-phone" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1 group-hover:text-teal-400 transition-colors">{t('contact_phone')}</h4>
                                        <p className="text-gray-400 font-mono text-sm">+20 100 000 0000</p>
                                    </div>
                                </a>

                                <div className="flex items-start gap-4 p-5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                                    <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0">
                                        <i className="fa-solid fa-location-dot" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1">{t('contact_location')}</h4>
                                        <p className="text-gray-400 text-sm max-w-md leading-relaxed">{t('contact_location_uni')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="h-[550px] w-full rounded-3xl overflow-hidden border border-white/10 relative shadow-2xl group" data-aos="fade-left">
                            <div className="absolute inset-0 bg-gray-900 animate-pulse z-0"></div>
                            <iframe
                                src="https://maps.google.com/maps?q=Faculty+of+Computers+and+Information+Mansoura+University&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(85%) hue-rotate(180deg)' }}
                                allowFullScreen
                                loading="lazy"
                                className="relative z-10 w-full h-full transition-all duration-700 group-hover:contrast-100"
                            />
                            {/* Decorative Overlay */}
                            <div className="absolute inset-0 pointer-events-none border border-cyan-500/20 rounded-3xl z-20 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]"></div>

                            {/* Floating Location Card */}
                            <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 z-30 transform translate-y-2 group-hover:translate-y-0 transition-transform opacity-90 group-hover:opacity-100">
                                <div className="flex items-center gap-3">
                                    <i className="fa-solid fa-map-pin text-red-500 animate-bounce"></i>
                                    <span className="text-sm font-medium text-white">Faculty of Computers & Information</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Modal Removed */}
        </div>
    );
}

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <AboutContent />
        </div>
    );
}

function TimelineItem({ year, title, desc, align, delay }: { year: string, title: string, desc: string, align: 'left' | 'right', delay: number }) {
    const isLeft = align === 'left';
    return (
        <div className={`relative flex flex-col md:flex-row items-start md:items-center ${isLeft ? 'md:flex-row-reverse' : ''}`} data-aos="fade-up" data-aos-delay={delay}>

            <div className={`pl-12 md:pl-0 md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'} flex-1`}>
                <span className="inline-block px-3 py-1 mb-2 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
                    {year}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                    {desc}
                </p>
            </div>

            {/* Dot */}
            <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] border border-black z-10 mt-1.5 md:mt-0"></div>

            {/* Spacer for other side */}
            <div className="hidden md:block md:w-1/2"></div>
        </div>
    );
}
