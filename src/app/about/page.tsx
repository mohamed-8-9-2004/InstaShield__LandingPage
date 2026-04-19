"use client";

import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLanguage } from '@/i18n';
import Link from 'next/link';
import Image from 'next/image';
import { SectionDivider } from '@/components';

interface TeamMember {
    id: number;
    name: string;
    role: string;
    handle: string;
    img: string;
    bio: string;
    repos: number;
    followers: number;
    following: number;
    contributions: string;
    linkedin: string;
    github: string;
}

function AboutContent() {
    const { t, isRTL, language, toggleLanguage } = useLanguage();
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedMember) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedMember]);

    const teamMembers: TeamMember[] = Array(10).fill(null).map((_, i) => ({
        id: i + 1,
        name: `Student Name ${i + 1}`,
        role: i % 2 === 0 ? 'Full Stack Developer' : 'Security Engineer',
        handle: `student${i + 1}_dev`,
        img: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 13}&backgroundColor=1a1a1a`,
        bio: i % 2 === 0
            ? "Passionate Full Stack Developer with a knack for building intuitive and secure user interfaces. Love React, Next.js, and coffee ☕."
            : "Cybersecurity enthusiast focused on building robust infrastructures and preventing digital fraud. Python & Rust simplified.",
        repos: 15 + i * 3,
        followers: 40 + i * 7,
        following: 10 + i,
        contributions: "Last 30 days: 105 commits",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    }));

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

            {/* Team Section */}
            <section className="py-20">
                <div className="container mx-auto max-w-6xl px-8 lg:px-16">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl font-bold mb-4">{t('about_team_title')}</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">{t('about_team_desc')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {teamMembers.map((member, idx) => (
                            <div
                                key={idx}
                                className="group relative cursor-pointer"
                                data-aos="fade-up"
                                data-aos-delay={idx * 50}
                                onClick={() => setSelectedMember(member)}
                            >
                                <div className="relative border border-white/10 rounded-xl bg-gray-800 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 h-full flex flex-col shadow-lg hover:shadow-teal-500/20 group-hover:-translate-y-1 overflow-hidden">
                                    <div className="w-full h-48 bg-white/5 relative">
                                        <Image unoptimized src={member.img ?? ""} alt="Team Member" width={400} height={192} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-linear-to-t from-gray-900 to-transparent opacity-60" />
                                    </div>

                                    <div className="p-5 flex flex-col items-start flex-1 w-full">
                                        <h3
                                            className="text-base font-bold text-transparent bg-clip-text bg-linear-to-r from-white to-gray-400 group-hover:from-teal-400 group-hover:to-teal-500 transition-all duration-300 leading-tight mb-3 truncate w-full"
                                            title={member.name}
                                        >
                                            {member.name}
                                        </h3>
                                        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-500/10 text-teal-400 border border-teal-500/20">
                                            {member.role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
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

            {/* GitHub Profile Modal */}
            {selectedMember && (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedMember(null)} style={{ zIndex: 100 }}>
                    <div
                        className="w-full max-w-5xl bg-[#0d1117] border border-[#30363d] rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
                        onClick={e => e.stopPropagation()}
                        dir="ltr"
                    >
                        {/* Header */}
                        <div className="border-b border-[#30363d] bg-[#161b22] px-6 py-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <i className="fa-brands fa-github text-white text-xl"></i>
                                <span className="text-[#c9d1d9] font-mono text-sm">{selectedMember.handle} / README.md</span>
                            </div>
                            <button onClick={() => setSelectedMember(null)} className="text-[#8b949e] bg-gray-800 rounded-full p-2 w-8 h-8 cursor-pointer flex items-center justify-center hover:text-white transition-colors">
                                <i className="fa-solid fa-xmark text-lg"></i>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                            <div className="flex flex-col md:flex-row gap-12 items-start">
                                {/* Profile Side */}
                                <div className="md:w-1/4 flex flex-col items-center md:items-start text-center md:text-start w-full shrink-0">
                                    <div className="w-64 h-64 md:w-full md:h-auto aspect-square rounded-full border-2 border-[#30363d] overflow-hidden mb-6 shadow-xl relative bg-[#0d1117]">
                                        <Image src={selectedMember.img ?? ""} alt={selectedMember.name} width={256} height={256} className="w-full h-full object-cover" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-[#c9d1d9] mb-1">{selectedMember.name}</h2>
                                    <p className="text-sm text-[#8b949e] font-mono mb-6">@{selectedMember.handle}</p>

                                    <div className="flex gap-3 w-full">
                                        <a href={selectedMember.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 rounded-md bg-[#0a66c2]/10 border border-[#0a66c2]/20 text-[#0a66c2] text-sm font-medium hover:bg-[#0a66c2]/20 transition-colors flex items-center justify-center gap-2">
                                            <i className="fa-brands fa-linkedin"></i> LinkedIn
                                        </a>
                                        <a href={selectedMember.github} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 rounded-md bg-[#21262d] border border-[rgba(240,246,252,0.1)] text-[#c9d1d9] text-sm font-medium hover:bg-[#30363d] transition-colors flex items-center justify-center gap-2">
                                            <i className="fa-brands fa-github"></i> GitHub
                                        </a>
                                    </div>
                                </div>

                                {/* Readme Side */}
                                <div className="md:w-3/4 w-full">
                                    <div className="prose prose-invert max-w-none prose-headings:text-[#c9d1d9] prose-p:text-[#8b949e] prose-strong:text-[#c9d1d9] prose-code:text-[#c9d1d9]">
                                        <div className="flex items-center gap-2 text-xs text-[#8b949e] mb-6 font-mono border-b border-[#21262d] pb-4">
                                            <span className="text-[#c9d1d9] font-bold">{selectedMember.handle}</span>
                                            <span>/</span>
                                            <span>README.md</span>
                                        </div>
                                        <div className="text-center md:text-left mb-8">
                                            <h3 className="text-3xl font-bold mb-4">Hi there 👋</h3>
                                            <p className="text-lg leading-relaxed">
                                                {selectedMember.bio}
                                            </p>
                                        </div>

                                        <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-6 mb-8">
                                            <h4 className="text-sm font-bold text-[#8b949e] uppercase tracking-wider mb-4 flex items-center gap-2">
                                                <i className="fa-solid fa-wrench"></i>
                                                Tech Stack
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind', 'PostgreSQL', 'Prisma'].map(tech => (
                                                    <span key={tech} className="px-3 py-1.5 rounded-md bg-[#161b22] border border-[#30363d] text-sm text-[#58a6ff] font-mono hover:bg-[#1f2428] transition-colors cursor-default">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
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
