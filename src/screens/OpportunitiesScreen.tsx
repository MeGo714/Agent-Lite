import React, { useState } from 'react';
import { useAppStore, OpportunityStatus } from '@/src/store';
import { Search, Filter, Calendar, Briefcase, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { StatusBadge } from '@/src/components/ui/StatusBadge';
import { formatCurrency } from '@/src/lib/format';
import { useTranslation } from 'react-i18next';

export function OpportunitiesScreen() {
    const opportunities = useAppStore(state => state.opportunities);
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<OpportunityStatus | 'All'>('All');

    const statuses: (OpportunityStatus | 'All')[] = ['All', 'Open', 'Quotation', 'Converted', 'Lost', 'Closed'];

    const filteredOpps = opportunities.filter(opp => {
        const matchesSearch = opp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              opp.customer_name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || opp.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors">
            {/* Header sticky */}
            <div className="sticky top-0 z-20 bg-slate-50 dark:bg-slate-950 pt-2 pb-4 shrink-0 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{t('Deals')}</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage pipeline and active opportunities.</p>
                    </div>
                    <Link to="/opportunities/new" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors w-max md:w-auto self-start md:self-auto">
                        <Plus className="w-4 h-4" />
                        {t('New Deal')}
                    </Link>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                             <Search className="w-4 h-4" />
                        </div>
                        <input 
                            type="text" 
                            placeholder={t('Search deals...')} 
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow text-slate-900 dark:text-white placeholder:text-slate-400"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium">
                        <Filter className="w-4 h-4" />
                        {t('Filters')}
                    </button>
                </div>

                {/* Filter Pills */}
                <div className="flex gap-2 overflow-x-auto mt-4 pb-1 scrollbar-hide">
                    {statuses.map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={cn(
                                "whitespace-nowrap px-3 py-1.5 rounded-full border text-xs font-medium transition-colors",
                                statusFilter === status 
                                    ? "bg-slate-800 dark:bg-slate-700 border-slate-900 dark:border-slate-600 text-white shadow-sm" 
                                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                            )}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* List */}
            <div className="flex-1 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredOpps.map(opp => (
                        <Link key={opp.id} to={`/opportunities/${opp.id}`} className="block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md border-l-4 hover:border-l-blue-600 dark:hover:border-l-blue-500 transition-all group">
                            <div className="flex justify-between items-start gap-2 mb-2">
                                <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">{opp.name}</h3>
                                <StatusBadge status={opp.status} type="opp" />
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{opp.customer_name}</p>
                            
                            <div className="flex items-end justify-between mt-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                <div>
                                   <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1">Value</p>
                                   <span className="font-semibold text-lg text-slate-900 dark:text-white">{formatCurrency(opp.amount)}</span>
                                </div>
                                <div className="text-right">
                                   <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1 flex justify-end">Expected Close</p>
                                    <span className="flex items-center justify-end gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                        {opp.expected_close_date}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                    {filteredOpps.length === 0 && (
                        <div className="col-span-full text-center py-16 border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl m-1">
                            <Briefcase className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                            <span className="text-sm font-medium text-slate-900 dark:text-white">No deals found</span>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Try adjusting your filters or search terms.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
