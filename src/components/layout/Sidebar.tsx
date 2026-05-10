import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Users, Briefcase, CalendarCheck, Grid, X, LayoutDashboard, Settings, LogOut, Sun, Moon, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAppStore } from '@/src/store';

export function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (open: boolean) => void }) {
  const { t } = useTranslation();
  const { appTheme, setTheme, appLanguage, setLanguage, logout, user } = useAppStore();

  const NAV_ITEMS = [
    { name: t('Dashboard'), icon: LayoutDashboard, path: '/dashboard' },
    { name: t('Leads'), icon: Users, path: '/leads' },
    { name: t('Deals'), icon: Briefcase, path: '/opportunities' },
    { name: t('Tasks'), icon: CalendarCheck, path: '/activities' },
    { name: t('App Menu'), icon: Grid, path: '/' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <div className={cn(
        "fixed inset-y-0 start-0 z-50 w-72 bg-white dark:bg-slate-900 border-e border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 md:translate-x-0 md:static md:shrink-0",
        isOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
      )}>
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
              {user?.name.charAt(0) || 'A'}
            </div>
            <span className="font-semibold text-lg tracking-tight text-slate-900 dark:text-white">
              Agent <span className="text-blue-600 dark:text-blue-500 font-normal">Lite</span>
            </span>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 px-2">
            {t('Core Modules')}
          </div>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors group",
                isActive 
                  ? "bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400" 
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5 opacity-75 group-hover:opacity-100" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 shrink-0 space-y-2">
          
          <div className="flex items-center gap-2 mb-4 px-2">
             <button 
                onClick={() => setTheme(appTheme === 'dark' ? 'light' : 'dark')}
                className="flex flex-1 items-center justify-center gap-2 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                title="Toggle Theme"
             >
                {appTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
             </button>
             <button 
                onClick={() => setLanguage(appLanguage === 'en' ? 'ar' : 'en')}
                className="flex flex-1 items-center justify-center gap-2 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                title="Toggle Language"
             >
                <Globe className="w-4 h-4" />
                <span className="text-xs">{appLanguage === 'en' ? 'AR' : 'EN'}</span>
             </button>
          </div>

          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                {user?.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user?.email}
              </p>
            </div>
            <button 
              onClick={logout}
              className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
