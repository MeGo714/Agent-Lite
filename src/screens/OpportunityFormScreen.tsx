import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '@/src/store';
import { FormField, Input, Select, Textarea, Button } from '@/src/components/ui/FormElements';
import { ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function OpportunityFormScreen() {
    const navigate = useNavigate();
    const { id } = useParams();
    const opps = useAppStore(state => state.opportunities);
    const { t } = useTranslation();
    
    const existingOpp = id ? opps.find(o => o.id === id) : null;
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            navigate(-1);
        }, 600);
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 overflow-y-auto pb-8 transition-colors">
            {/* Header */}
            <div className="sticky top-0 z-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center gap-4 transition-colors">
                <button 
                  onClick={() => navigate(-1)} 
                  className="p-2 -ms-2 text-slate-500 hover:text-slate-900 dark:hover:text-white bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                  aria-label={t('Go back')}
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex-1 min-w-0">
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white truncate">
                        {existingOpp ? t('Edit Opportunity') : t('New Opportunity')}
                    </h1>
                </div>
            </div>

            {/* Form Content */}
            <div className="p-4 sm:p-6 max-w-3xl mx-auto w-full">
                <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                    {/* General Section */}
                    <div>
                        <div className="mb-6">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('General Details')}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('Core opportunity information.')}</p>
                        </div>
                        
                        <div className="space-y-6">
                            <FormField label={t('Opportunity Name')} htmlFor="oppName">
                                <Input id="oppName" required defaultValue={existingOpp?.name} placeholder={t('e.g. 100x Licenses')} />
                            </FormField>

                            <FormField label={t('Customer Name')} htmlFor="customerName">
                                <Input id="customerName" required defaultValue={existingOpp?.customer_name} placeholder={t('e.g. Acme Corp')} />
                            </FormField>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <FormField label={t('Opportunity Type')} htmlFor="oppType">
                                    <Select id="oppType" required defaultValue="Sales">
                                        <option value="Sales">{t('Sales')}</option>
                                        <option value="Support">{t('Support')}</option>
                                        <option value="Maintenance">{t('Maintenance')}</option>
                                    </Select>
                                </FormField>
                                
                                <FormField label={t('Expected Close Date')} htmlFor="closeDate">
                                    <Input id="closeDate" type="date" required defaultValue={existingOpp?.expected_close_date} />
                                </FormField>
                            </div>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Financial Section */}
                    <div>
                        <div className="mb-6">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Financials')}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('Value and currency details.')}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <FormField label={t('Amount')} htmlFor="amount">
                                <Input id="amount" type="number" step="0.01" required defaultValue={existingOpp?.amount} placeholder="0.00" />
                            </FormField>
                            
                            <FormField label={t('Currency')} htmlFor="currency">
                                <Select id="currency" required defaultValue="USD">
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                </Select>
                            </FormField>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Additional */}
                    <div className="space-y-6">
                        <div className="mb-2">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Additional Details')}</h2>
                        </div>

                        <FormField label={t('Notes')} htmlFor="notes">
                            <Textarea id="notes" placeholder={t('Describe the opportunity expectations...')} className="min-h-[120px]" />
                        </FormField>
                    </div>

                    <div className="pt-6 flex gap-3 sm:gap-4 flex-col-reverse sm:flex-row mt-8 border-t border-slate-100 dark:border-slate-800">
                        <Button type="button" variant="outline" className="w-full sm:flex-1" onClick={() => navigate(-1)}>
                            {t('Cancel')}
                        </Button>
                        <Button type="submit" className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                            {isLoading ? t('Saving...') : t('Save Deal')}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
