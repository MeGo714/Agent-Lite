import React, { useState } from 'react';
import { useAppStore } from '@/src/store';
import { Search, Filter, Calendar, FileText, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { formatCurrency } from '@/src/lib/format';
import { useTranslation } from 'react-i18next';

export function QuotationsScreen() {
    const quotations = useAppStore(state => state.quotations);
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string | null>(null);

    const statuses = ['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired'];

    const filteredQuotations = quotations.filter(quotation => {
        const matchesSearch = quotation.quotation_number.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              quotation.customer_name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter ? quotation.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors">
            {/* Header sticky */}
            <div className="sticky top-0 z-20 bg-slate-50 dark:bg-slate-950 pt-2 pb-4 shrink-0 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{t('Quotations')}</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage and track sent proposals.</p>
                    </div>
                    <Link to="/quotations/new" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors w-max md:w-auto self-start md:self-auto">
                        <Plus className="w-4 h-4" />
                        {t('New Quote')}
                    </Link>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                             <Search className="w-4 h-4" />
                        </div>
                        <input 
                            type="text" 
                            placeholder={t('Search quotes...')} 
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
                            onClick={() => setStatusFilter(statusFilter === status ? null : status)}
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
                    {filteredQuotations.map(quotation => {
                         let colorClass = "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 ring-slate-500/20";
                         if (quotation.status === 'Sent') colorClass = "bg-blue-50 dark:bg-blue-400/10 text-blue-700 dark:text-blue-400 ring-blue-700/10";
                         if (quotation.status === 'Accepted') colorClass = "bg-green-50 dark:bg-green-400/10 text-green-700 dark:text-green-400 ring-green-600/20";
                         if (quotation.status === 'Rejected') colorClass = "bg-red-50 dark:bg-red-400/10 text-red-700 dark:text-red-400 ring-red-600/10";
                         if (quotation.status === 'Expired') colorClass = "bg-amber-50 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 ring-amber-600/20";

                        return (
                            <Link key={quotation.id} to={`/quotations/${quotation.id}`} className="block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all group">
                                <div className="flex justify-between items-start mb-3 gap-2">
                                    <div>
                                        <h3 className="font-mono text-sm text-blue-600 dark:text-blue-400 font-semibold group-hover:underline">{quotation.quotation_number}</h3>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white mt-1">{quotation.customer_name}</p>
                                    </div>
                                    <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", colorClass)}>
                                        {quotation.status}
                                    </span>
                                </div>
                                <div className="flex items-end justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <div>
                                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1">Total Amount</p>
                                        <span className="font-semibold text-lg text-slate-900 dark:text-white">
                                            {formatCurrency(quotation.total_amount)}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1 flex justify-end">Valid Until</p>
                                        <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                            {quotation.valid_until}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                    
                    {filteredQuotations.length === 0 && (
                        <div className="col-span-full text-center py-16 border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl m-1">
                            <FileText className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                            <span className="text-sm font-medium text-slate-900 dark:text-white">No quotes found</span>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Try adjusting your filters or search terms.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
