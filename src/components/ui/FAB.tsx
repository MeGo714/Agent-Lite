import React, { useState } from 'react';
import { Plus, UserPlus, Briefcase, FileText, MapPin, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNavigate } from 'react-router-dom';

export function FAB() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const actions = [
    { name: 'New Lead', icon: UserPlus, color: 'bg-blue-600 border-blue-700', path: '/leads/new' },
    { name: 'New Opp', icon: Briefcase, color: 'bg-slate-800 border-slate-900', path: '/opportunities/new' },
    { name: 'New Quote', icon: FileText, color: 'bg-purple-600 border-purple-700', path: '/quotations/new' },
    { name: 'Log Visit', icon: MapPin, color: 'bg-orange-500 border-orange-600', path: '/activities/new' },
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="absolute inset-0 bg-slate-900/60 z-40 transition-opacity backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Speed Dial Menu */}
      <div className={cn(
        "absolute right-6 bottom-28 flex flex-col items-end gap-3 z-50 transition-all duration-300",
        isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-4 opacity-0 pointer-events-none"
      )}>
        {actions.map((action) => (
          <button 
            key={action.name}
            className="flex items-center gap-3 group"
            onClick={() => {
              setIsOpen(false);
              navigate(action.path);
            }}
          >
            <span className="bg-white border border-slate-200 text-slate-800 text-[10px] uppercase tracking-widest font-bold py-2 px-3 shadow-sm rounded-none">
              {action.name}
            </span>
            <div className={cn("w-12 h-12 flex items-center justify-center text-white shadow-md border rounded-none", action.color)}>
              <action.icon className="w-5 h-5" />
            </div>
          </button>
        ))}
      </div>

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "absolute right-6 bottom-24 w-14 h-14 flex items-center justify-center text-white shadow-xl transform transition-transform duration-300 rounded-none border z-50",
          isOpen ? "bg-red-500 border-red-600 rotate-135" : "bg-blue-600 border-blue-700 shadow-blue-500/20 hover:scale-105 active:scale-95"
        )}
      >
        {isOpen ? <X className="w-6 h-6 shrink-0" strokeWidth={2.5} /> : <Plus className="w-7 h-7 shrink-0" strokeWidth={2.5} />}
      </button>
    </>
  );
}
