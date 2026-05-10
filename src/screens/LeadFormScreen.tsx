import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '@/src/store';
import { FormField, Input, Select, Textarea, Button } from '@/src/components/ui/FormElements';
import { ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function LeadFormScreen() {
    const navigate = useNavigate();
    const { id } = useParams();
    const leads = useAppStore(state => state.leads);
    const { t } = useTranslation();
    
    // Mock initializing for edit mode
    const existingLead = id ? leads.find(l => l.id === id) : null;

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate save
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
                        {existingLead ? t('Edit Lead') : t('New Lead')}
                    </h1>
                </div>
            </div>

            {/* Form Content */}
            <div className="p-4 sm:p-6 max-w-3xl mx-auto w-full">
                <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                    {/* Section: Personal Info */}
                    <div>
                        <div className="mb-6">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Personal Details')}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t("Enter the prospect's primary identification.")}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <FormField label={t('First Name')} htmlFor="firstName">
                                <Input id="firstName" required defaultValue={existingLead?.first_name} placeholder={t('e.g. Jane')} />
                            </FormField>
                            
                            <FormField label={t('Last Name')} htmlFor="lastName">
                                <Input id="lastName" required defaultValue={existingLead?.last_name} placeholder={t('e.g. Doe')} />
                            </FormField>
                        </div>
                        
                        <div className="mt-6">
                            <FormField label={t('Company Name (Optional)')} htmlFor="companyName">
                                <Input id="companyName" defaultValue={existingLead?.company_name} placeholder={t('e.g. Acme Corp')} />
                            </FormField>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Section: Contact Info */}
                    <div>
                        <div className="mb-6">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Contact Information')}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('How should we reach this lead?')}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <FormField label={t('Email Address')} htmlFor="email">
                                <Input id="email" type="email" required defaultValue={existingLead?.email} placeholder={t('jane@example.com')} />
                            </FormField>
                            
                            <FormField label={t('Mobile Number')} htmlFor="mobile">
                                <Input id="mobile" type="tel" required defaultValue={existingLead?.mobile_number} placeholder={t('+1 (555) 000-0000')} />
                            </FormField>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Section: Additional */}
                    <div className="space-y-6">
                        <div className="mb-2">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Additional Details')}</h2>
                        </div>

                        <FormField label={t('Lead Source')} htmlFor="leadSource">
                            <Select id="leadSource" required defaultValue="Walk-in">
                                <option value="Walk-in">{t('Walk-in')}</option>
                                <option value="Exhibition">{t('Exhibition')}</option>
                                <option value="Website">{t('Website')}</option>
                                <option value="Referral">{t('Referral')}</option>
                                <option value="Cold Call">{t('Cold Call')}</option>
                            </Select>
                        </FormField>

                        <FormField label={t('Notes / Comments')} htmlFor="notes">
                            <Textarea id="notes" placeholder={t('Add initial notes here...')} defaultValue={existingLead?.notes} className="min-h-[120px]" />
                        </FormField>
                    </div>

                    <div className="pt-6 flex gap-3 sm:gap-4 flex-col-reverse sm:flex-row mt-8 border-t border-slate-100 dark:border-slate-800">
                        <Button type="button" variant="outline" className="w-full sm:flex-1" onClick={() => navigate(-1)}>
                            {t('Cancel')}
                        </Button>
                        <Button type="submit" className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                            {isLoading ? t('Saving...') : t('Save Lead')}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
