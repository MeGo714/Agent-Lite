import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
    Home, 
    Users, 
    Briefcase, 
    FileText, 
    CalendarCheck, 
    Settings, 
    BarChart2, 
    Contact,
    Shield,
    Globe,
    Moon,
    Sun,
    LogOut,
    ChevronRight
} from 'lucide-react';
import { useAppStore } from '@/src/store';
import { cn } from '@/src/lib/utils';

export function MenuScreen() {
    const user = useAppStore(state => state.user);
    const logout = useAppStore(state => state.logout);
    const appTheme = useAppStore(state => state.appTheme);
    const setTheme = useAppStore(state => state.setTheme);
    const appLanguage = useAppStore(state => state.appLanguage);
    const setLanguage = useAppStore(state => state.setLanguage);
    const { t } = useTranslation();

    const menuItems = [
        { name: t('Dashboard'), icon: Home, path: '/dashboard', color: 'text-blue-500 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-400/10' },
        { name: t('Leads Directory'), icon: Users, path: '/leads', color: 'text-indigo-500 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-400/10' },
        { name: t('Deals'), icon: Briefcase, path: '/opportunities', color: 'text-emerald-500 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-400/10' },
        { name: t('Quotations'), icon: FileText, path: '/quotations', color: 'text-purple-500 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-400/10' },
        { name: t('Tasks'), icon: CalendarCheck, path: '/activities', color: 'text-orange-500 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-400/10' },
        { name: t('Contacts'), icon: Contact, path: '#', color: 'text-slate-400 dark:text-slate-500', bg: 'bg-slate-100 dark:bg-slate-800', disabled: true },
        { name: t('Organizations'), icon: BarChart2, path: '#', color: 'text-slate-400 dark:text-slate-500', bg: 'bg-slate-100 dark:bg-slate-800', disabled: true },
    ];

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 overflow-y-auto pb-8 transition-colors">
            {/* Header */}
            <div className="sticky top-0 z-20 bg-slate-50 dark:bg-slate-950 px-6 py-6 shrink-0 flex justify-between items-center transition-colors">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{t('Menu')}</h1>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-400/10 rounded-full border border-emerald-100 dark:border-emerald-800/50">
                    <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Secure</span>
                </div>
            </div>

            {/* Profile Card */}
            <div className="px-6 mb-6">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 flex items-center justify-center text-xl font-bold rounded-full ring-4 ring-blue-50 dark:ring-blue-900/20">
                            {user?.name.charAt(0) || 'S'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">{user?.name || 'Agent User'}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user?.email || 'agent@company.com'}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80">
                        <button 
                            onClick={() => setTheme(appTheme === 'dark' ? 'light' : 'dark')}
                            className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/50 text-sm font-medium text-slate-700 dark:text-slate-300 transition-all"
                        >
                            {appTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                            {t('Theme')}
                        </button>
                        
                        <button 
                            onClick={() => setLanguage(appLanguage === 'en' ? 'ar' : 'en')}
                            className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/50 text-sm font-medium text-slate-700 dark:text-slate-300 transition-all"
                        >
                            <Globe className="w-4 h-4" />
                            {appLanguage === 'en' ? 'العربية' : 'English'}
                        </button>
                    </div>
                </div>
            </div>

            {/* App Grid */}
            <div className="px-6 mb-8">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">{t('Applications')}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {menuItems.map((item, idx) => {
                        const Icon = item.icon;
                        if (item.disabled) {
                            return (
                                <div key={idx} className="flex flex-col items-center justify-center p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 opacity-60">
                                    <div className={cn("p-3 rounded-xl mb-3", item.bg)}>
                                        <Icon className={cn("w-6 h-6", item.color)} strokeWidth={2} />
                                    </div>
                                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400 text-center">{item.name}</span>
                                    <span className="text-[10px] text-slate-400 mt-0.5">Coming soon</span>
                                </div>
                            );
                        }
                        
                        return (
                            <Link key={idx} to={item.path} className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800/50 transition-all group active:scale-[0.98]">
                                <div className={cn("p-3 rounded-xl mb-3 transition-transform group-hover:scale-110", item.bg)}>
                                    <Icon className={cn("w-6 h-6", item.color)} strokeWidth={2} />
                                </div>
                                <span className="text-xs font-medium text-slate-900 dark:text-white text-center">{item.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>

            <div className="px-6 mt-auto">
                 <div className="space-y-2 mb-6">
                    <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-left hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                                <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                            </div>
                            <span className="text-sm font-medium text-slate-900 dark:text-white">{t('Account Settings')}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                    </button>
                    <button 
                        onClick={() => logout()}
                        className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-left hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg group-hover:bg-red-100 dark:group-hover:bg-red-900/40 transition-colors">
                                <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
                            </div>
                            <span className="text-sm font-medium text-red-600 dark:text-red-400">{t('Sign Out')}</span>
                        </div>
                    </button>
                 </div>
            </div>
        </div>
    );
}
