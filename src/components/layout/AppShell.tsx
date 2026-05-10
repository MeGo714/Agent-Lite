import React, { useState } from 'react';
import { cn } from '@/src/lib/utils';
import { useAppStore } from '@/src/store';
import { CloudOff, RefreshCw, Menu } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { syncStatus, pendingChanges } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex w-full font-sans text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Desktop Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="p-1 -ms-1 text-slate-600 dark:text-slate-300">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              Agent <span className="font-light text-blue-600 dark:text-blue-500">Lite</span>
            </h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
            {useAppStore.getState().user?.name.charAt(0) || 'U'}
          </div>
        </div>

        {/* Sync Status Banner */}
        {syncStatus !== 'synced' && (
          <div className={cn(
            "w-full text-xs font-medium py-2 px-4 flex items-center justify-center gap-2 text-white shrink-0",
            syncStatus === 'pending' ? "bg-amber-500" : "bg-blue-600"
          )}>
            {syncStatus === 'pending' ? (
              <>
                <CloudOff className="w-4 h-4" />
                <span>{pendingChanges} items pending sync</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Syncing data...</span>
              </>
            )}
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto w-full h-full flex flex-col">
             {children}
          </div>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
