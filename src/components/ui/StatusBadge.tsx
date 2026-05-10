import React from 'react';
import { cn } from '@/src/lib/utils';
import { LeadStatus, OpportunityStatus } from '@/src/store';

export function StatusBadge({ status, type }: { status: LeadStatus | OpportunityStatus | string, type: 'lead' | 'opp' | 'quote' }) {
    
    let colorClass = "bg-slate-100 text-slate-600 border-slate-200";

    if (type === 'lead') {
        switch(status) {
            case 'New': colorClass = "bg-blue-50 text-blue-700 border-blue-200"; break;
            case 'Contacted': colorClass = "bg-yellow-50 text-yellow-700 border-yellow-200"; break;
            case 'Working': colorClass = "bg-orange-50 text-orange-700 border-orange-200"; break;
            case 'Opportunity': colorClass = "bg-emerald-50 text-emerald-700 border-emerald-200"; break;
            case 'Quotation': colorClass = "bg-purple-50 text-purple-700 border-purple-200"; break;
            case 'Converted': colorClass = "bg-green-50 text-green-700 border-green-200"; break;
            case 'Lost Quotation': colorClass = "bg-red-50 text-red-700 border-red-200"; break;
            case 'Replied': colorClass = "bg-cyan-50 text-cyan-700 border-cyan-200"; break;
        }
    } else if (type === 'opp') {
        switch(status) {
            case 'Open': colorClass = "bg-blue-50 text-blue-700 border-blue-200"; break;
            case 'Quotation': colorClass = "bg-purple-50 text-purple-700 border-purple-200"; break;
            case 'Converted': colorClass = "bg-green-50 text-green-700 border-green-200"; break;
            case 'Lost': colorClass = "bg-red-50 text-red-700 border-red-200"; break;
            case 'Closed': colorClass = "bg-slate-100 text-slate-600 border-slate-200"; break;
        }
    }

    return (
        <span className={cn("px-1.5 py-0.5 rounded-sm border text-[9px] font-bold uppercase tracking-widest shrink-0 whitespace-nowrap", colorClass)}>
            {status}
        </span>
    );
}
