import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Users, Briefcase, CalendarCheck, Grid } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAppStore } from '@/src/store';

export function BottomNav() {
  const location = useLocation();
  const isAuthenticated = useAppStore(state => state.isAuthenticated);
  const { t } = useTranslation();

  const TABS = [
    { name: t('Menu'), icon: Grid, path: '/' },
    { name: t('Dashboard'), icon: Home, path: '/dashboard' },
    { name: t('Leads'), icon: Users, path: '/leads' },
    { name: t('Deals'), icon: Briefcase, path: '/opportunities' },
    { name: t('Tasks'), icon: CalendarCheck, path: '/activities' },
  ];

  if (!isAuthenticated) return null;

  return (
    <div className="md:hidden mt-auto w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 h-16 grid grid-cols-5 shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] transition-colors">
        {TABS.map((tab, index) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path || (tab.path !== '/' && location.pathname.startsWith(tab.path));
          
          return (
            <NavLink
              key={tab.name}
              to={tab.path}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 border-slate-50 dark:border-slate-800 group transition-colors",
                index !== TABS.length - 1 && "border-r text-slate-200 dark:text-slate-800",
                isActive ? "bg-slate-50 dark:bg-slate-800" : "hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400")} strokeWidth={isActive ? 2.5 : 2} />
              <span className={cn(
                "text-[9px] font-bold uppercase tracking-widest",
                isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
              )}>{tab.name}</span>
            </NavLink>
          );
        })}
    </div>
  );
}
