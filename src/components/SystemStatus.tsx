"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n';
import { TranslationKey } from '@/i18n/translations';

interface StatusData {
    status: string;
    last_updated: string;
    components: {
        id: string;
        name: TranslationKey;
        status: string;
        latency: number;
    }[];
}

export function SystemStatus() {
    const { t } = useLanguage();
    const [data, setData] = useState<StatusData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/status');
                const json = await res.json();
                setData(json);
                setLoading(false);
            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'operational': return 'bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]';
            case 'degraded': return 'bg-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5)]';
            case 'outage': return 'bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]';
            default: return 'bg-gray-500';
        }
    };

    const getStatusText = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'operational': return t('status_operational');
            case 'degraded': return t('status_degraded');
            case 'outage': return t('status_outage');
            default: return t('status_checking');
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Overall Status Card */}
            <div className="relative overflow-hidden rounded-3xl bg-[#161b22] border border-white/10 p-6 md:p-10 mb-8 text-center shadow-2xl">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent opacity-20" />

                <div className="relative z-10 flex flex-col items-center">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-colors duration-500 ${loading ? 'bg-gray-700' : getStatusColor(data?.status || '')}`}
                    >
                        <i className={`fa-solid ${data?.status === 'operational' ? 'fa-check' : 'fa-triangle-exclamation'} text-4xl text-white`}></i>
                    </motion.div>

                    <h2 className="text-3xl font-bold mb-2">
                        {loading ? t('status_checking') : getStatusText(data?.status || '')}
                    </h2>
                    <p className="text-gray-400 font-mono text-sm">
                        {t('status_last_updated')}: {data ? new Date(data.last_updated).toLocaleTimeString() : '--:--:--'}
                    </p>
                </div>
            </div>

            {/* Components Grid */}
            <div className="grid md:grid-cols-2 gap-4">
                {data?.components.map((comp) => (
                    <div key={comp.id} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center justify-between hover:border-teal-500/30 transition-all">
                        <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${comp.status === 'operational' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                            <div>
                                <h3 className="font-bold text-gray-200">{t(comp.name)}</h3>
                                <span className="text-xs text-gray-500 font-mono">{comp.id.toUpperCase()}-NODE-01</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm font-bold text-teal-400">{comp.latency}ms</div>
                            <div className="text-xs text-gray-500">latency</div>
                        </div>
                    </div>
                ))}
                {loading && Array(4).fill(0).map((_, i) => (
                    <div key={i} className="bg-white/5 rounded-2xl p-6 animate-pulse h-24"></div>
                ))}
            </div>
        </div>
    );
}
