import React, { useState } from 'react';
import { useAppStore } from '@/src/store';
import { Search, Filter, Calendar, MapPin, Phone, Users, Plus, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { useTranslation } from 'react-i18next';

export function ActivitiesScreen() {
    const activities = useAppStore(state => state.activities);
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState<string | null>(null);

    const types = ['Visit', 'Call', 'Event'];

    const filteredActivities = activities.filter(activity => {
        const matchesSearch = activity.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              activity.related_to.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = typeFilter ? activity.type === typeFilter : true;
        return matchesSearch && matchesType;
    });

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors">
            {/* Header sticky */}
            <div className="sticky top-0 z-20 bg-slate-50 dark:bg-slate-950 pt-2 pb-4 shrink-0 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{t('Tasks')}</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Track calls, visits, and meetings.</p>
                    </div>
                    <Link to="/activities/new" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors w-max md:w-auto self-start md:self-auto">
                        <Plus className="w-4 h-4" />
                        {t('New Activity')}
                    </Link>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                             <Search className="w-4 h-4" />
                        </div>
                        <input 
                            type="text" 
                            placeholder={t('Search activities...')} 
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

                {/* Type Pills */}
                <div className="flex gap-2 overflow-x-auto mt-4 pb-1 scrollbar-hide">
                    {types.map(t => (
                        <button
                            key={t}
                            onClick={() => setTypeFilter(typeFilter === t ? null : t)}
                            className={cn(
                                "whitespace-nowrap px-3 py-1.5 rounded-full border text-xs font-medium transition-colors",
                                typeFilter === t 
                                    ? "bg-slate-800 dark:bg-slate-700 border-slate-900 dark:border-slate-600 text-white shadow-sm" 
                                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                            )}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* List */}
            <div className="flex-1 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredActivities.map(activity => {
                        let activityColor = "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400";
                        let Icon = Calendar;
                        
                        if (activity.type === 'Visit') {
                            activityColor = "bg-blue-50 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400";
                            Icon = MapPin;
                        } else if (activity.type === 'Call') {
                            activityColor = "bg-orange-50 dark:bg-orange-400/10 text-orange-600 dark:text-orange-400";
                            Icon = Phone;
                        } else if (activity.type === 'Event') {
                            activityColor = "bg-purple-50 dark:bg-purple-400/10 text-purple-600 dark:text-purple-400";
                            Icon = Users;
                        }

                        // Formatting date:
                        const dt = new Date(activity.datetime);
                        const dateStr = dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
                        const timeStr = dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                        return (
                            <Link key={activity.id} to={`/activities/${activity.id}`} className="block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all group">
                                <div className="flex items-start gap-4">
                                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5", activityColor)}>
                                       <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start gap-2">
                                            <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">{activity.subject}</h3>
                                            <span className="inline-flex items-center rounded-md bg-slate-50 dark:bg-slate-800 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-500/20 shrink-0">
                                                {activity.type}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 truncate">{activity.related_to}</p>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                                    <span className="flex items-center gap-1.5 flex-1 line-clamp-1">
                                        <Calendar className="w-4 h-4 text-slate-400" />
                                        {dateStr} at {timeStr}
                                    </span>
                                    <span className="font-medium shrink-0">{activity.duration_mins} mins</span>
                                </div>
                                {activity.outcome && (
                                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-400/10 text-green-700 dark:text-green-400 text-xs font-medium ring-1 ring-inset ring-green-600/20">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        {activity.outcome}
                                    </div>
                                )}
                            </Link>
                        );
                    })}
                    
                    {filteredActivities.length === 0 && (
                        <div className="col-span-full text-center py-16 border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl m-1">
                            <Calendar className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                            <span className="text-sm font-medium text-slate-900 dark:text-white">No activities found</span>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Try adjusting your filters or search terms.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
