import React from 'react';
import { useAppStore } from '@/src/store';
import { Users, Briefcase, FileText, Calendar, ArrowRight, TrendingUp, AlertCircle, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '@/src/lib/utils';
import { formatCurrency } from '@/src/lib/format';

export function HomeScreen() {
    const user = useAppStore(state => state.user);
    const { t } = useTranslation();

    const STATS = [
        { label: t('Leads'), value: '14', sub: '+2 today', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
        { label: t('Active Opps'), value: '8', sub: '$124k pipeline', icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
        { label: t('Pending Quotes'), value: '3', sub: 'Needs action', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
        { label: t('Meetings'), value: '4', sub: 'Today', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' }
    ];

    return (
        <div className="flex flex-col gap-6 w-full pb-8">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {t('Welcome back')}, {user?.name.split(' ')[0] || 'Agent'}
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Here's what's happening with your sales today.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Link to="/leads/new" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors">
                        Add Lead
                    </Link>
                    <Link to="/opportunities/new" className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg shadow-sm transition-colors">
                        New Deal
                    </Link>
                </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STATS.map((stat, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                                <p className="text-2xl font-semibold text-slate-900 dark:text-white mt-1">{stat.value}</p>
                            </div>
                            <div className={cn("p-2 rounded-lg", stat.bg, stat.color)}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                            {idx === 0 ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> : null}
                            {idx === 2 ? <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> : null}
                            <span>{stat.sub}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Split Content: Agenda & Recent */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Col: Agenda (takes 1 cols) */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Agenda</h2>
                        <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">View Calendar</button>
                    </div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
                        <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
                            <div className="p-4 flex gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 w-12 pt-1">09:30</div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Site Survey</p>
                                        <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-400/10 px-2 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-400 ring-1 ring-inset ring-blue-700/10">Visit</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">TechFlow Inc - Jane Smith</p>
                                </div>
                            </div>
                            <div className="p-4 flex gap-4 bg-orange-50/50 dark:bg-orange-950/20 hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors">
                                <div className="text-xs font-semibold text-orange-600 dark:text-orange-400 w-12 pt-1">11:15</div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Follow-up Call</p>
                                        <span className="inline-flex items-center rounded-full bg-orange-50 dark:bg-orange-400/10 px-2 py-0.5 text-xs font-medium text-orange-700 dark:text-orange-400 ring-1 ring-inset ring-orange-600/20">Call</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Acme Corp HQ - Re: Quote #QT-102</p>
                                </div>
                            </div>
                            <div className="p-4 flex gap-4 opacity-50">
                                <div className="text-xs font-semibold text-slate-400 w-12 pt-1">16:00</div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Internal Sync</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Standard admin review</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Col: Recent Opps (takes 2 cols) */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Opportunities</h2>
                        <Link to="/opportunities" className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">
                            View all <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
                        <table className="w-full text-left text-sm text-slate-500 dark:text-slate-400">
                            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-medium">Deal Name</th>
                                    <th scope="col" className="px-4 py-3 font-medium">Client</th>
                                    <th scope="col" className="px-4 py-3 font-medium">Amount</th>
                                    <th scope="col" className="px-4 py-3 font-medium">Stage</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Enterprise License Q4</td>
                                    <td className="px-4 py-3">TechFlow Inc</td>
                                    <td className="px-4 py-3 font-medium">{formatCurrency(45000)}</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-400/10 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-400 ring-1 ring-inset ring-blue-700/10">Proposal</span>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Q3 Hardware Upgrade</td>
                                    <td className="px-4 py-3">Acme Corp</td>
                                    <td className="px-4 py-3 font-medium">{formatCurrency(12500)}</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center rounded-md bg-purple-50 dark:bg-purple-400/10 px-2 py-1 text-xs font-medium text-purple-700 dark:text-purple-400 ring-1 ring-inset ring-purple-700/10">Negotiation</span>
                                    </td>
                                </tr>
                                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Maintenance Contract</td>
                                    <td className="px-4 py-3">Global Logistics</td>
                                    <td className="px-4 py-3 font-medium">{formatCurrency(8000)}</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center rounded-md bg-amber-50 dark:bg-amber-400/10 px-2 py-1 text-xs font-medium text-amber-700 dark:text-amber-400 ring-1 ring-inset ring-amber-600/20">Discovery</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
