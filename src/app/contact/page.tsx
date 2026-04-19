"use client";

import { useEffect, useState } from 'react';
import AOS from 'aos';
// import 'aos/dist/aos.css'; // Removed due to missing module/type declarations error
import { useLanguage } from '@/i18n';
import Link from 'next/link';

export default function ContactPage() {
    const { t, isRTL } = useLanguage();
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState<null | 'success' | 'error'>(null);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setStatus(null);
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1000);
    };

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

            <div className="container mx-auto max-w-6xl px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Left Side: Info & Vuln Report */}
                    <div>
                        <div data-aos="fade-right">
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{t('contact_page_title')}</h1>
                            <p className="text-xl text-gray-400 mb-10 leading-relaxed">{t('contact_page_desc')}</p>

                            <div className="space-y-8 mb-16">
                                <ContactItem icon="envelope" title={t('contact_email')} value="support@instashield.com" />
                                <ContactItem icon="phone" title={t('contact_phone')} value="+20 100 000 0000" />
                                <ContactItem icon="location-dot" title={t('contact_location')} value={t('contact_location_uni')} />
                            </div>

                            {/* Vulnerability Card */}
                            <div className="p-8 rounded-3xl bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-colors group">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 text-xl group-hover:scale-110 transition-transform">
                                        <i className="fa-solid fa-bug"></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">{t('vuln_report_title')}</h3>
                                </div>
                                <p className="text-gray-400 mb-6">{t('vuln_report_desc')}</p>
                                <a href="mailto:security@instashield.com" className="inline-flex items-center gap-2 text-red-400 font-bold hover:text-red-300 transition-colors">
                                    <span>Contact Security Team</span>
                                    <i className="fa-solid fa-arrow-right rtl:rotate-180"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="relative" data-aos="fade-left">
                        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-teal-600/10 rounded-3xl blur-2xl -z-10"></div>
                        <div className="bg-[#161b22]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">
                            <h3 className="text-2xl font-bold mb-8">{t('contact_form_title')}</h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <InputGroup label={t('contact_form_name')} type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                    <InputGroup label={t('contact_form_email')} type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                </div>
                                <InputGroup label={t('contact_form_subject')} type="text" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} />

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">{t('contact_form_msg')}</label>
                                    <textarea
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:outline-none transition-all h-32 resize-none"
                                        value={formData.message}
                                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 font-bold text-white hover:brightness-110 transition-all shadow-lg shadow-teal-500/20 active:scale-[0.98]"
                                >
                                    {t('contact_submit')}
                                </button>

                                {status === 'success' && (
                                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center text-sm font-bold animate-pulse">
                                        {t('contact_success')}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

function ContactItem({ icon, title, value }: { icon: string, title: string, value: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-teal-400 text-lg shrink-0 border border-white/5">
                <i className={`fa-solid fa-${icon}`}></i>
            </div>
            <div>
                <h4 className="font-bold text-white mb-1">{title}</h4>
                <p className="text-gray-400 text-sm font-mono">{value}</p>
            </div>
        </div>
    );
}

function InputGroup({ label, type, value, onChange }: { label: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
    return (
        <div className="space-y-2 w-full">
            <label className="text-sm font-medium text-gray-400">{label}</label>
            <input
                type={type}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:outline-none transition-all"
                value={value}
                onChange={onChange}
            />
        </div>
    );
}
