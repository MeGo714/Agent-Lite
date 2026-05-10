import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormField, Input, Select, Textarea, Button } from '@/src/components/ui/FormElements';
import { ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function ActivityFormScreen() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    const [activityType, setActivityType] = useState('visit');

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
                        {t('Log Activity')}
                    </h1>
                </div>
            </div>

            {/* Form Content */}
            <div className="p-4 sm:p-6 max-w-3xl mx-auto w-full">
                
                {/* Type Selector Tabs */}
                <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700/50 mb-8 transition-colors">
                    <button 
                        type="button" 
                        onClick={() => setActivityType('visit')}
                        className={`flex-1 flex justify-center py-2.5 px-4 text-sm font-semibold rounded-lg transition-all ${activityType === 'visit' ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 border border-transparent'}`}
                    >
                        {t('Visit')}
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setActivityType('call')}
                        className={`flex-1 flex justify-center py-2.5 px-4 text-sm font-semibold rounded-lg transition-all ${activityType === 'call' ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 border border-transparent'}`}
                    >
                        {t('Call')}
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setActivityType('event')}
                        className={`flex-1 flex justify-center py-2.5 px-4 text-sm font-semibold rounded-lg transition-all ${activityType === 'event' ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 border border-transparent'}`}
                    >
                        {t('Event')}
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                    {/* Common fields */}
                    <div>
                        <div className="mb-6">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Basic Details')}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('What did you do and who was it with?')}</p>
                        </div>

                        <div className="space-y-6">
                            <FormField label={t('Subject')} htmlFor="subject">
                                <Input id="subject" required placeholder={t('e.g. Initial Discovery Call')} />
                            </FormField>

                            <FormField label={t('Related To')} htmlFor="relatedTo">
                                <Select id="relatedTo" required>
                                    <option value="">{t('Select Entity...')}</option>
                                    <option value="Lead-01">Lead: John Doe</option>
                                    <option value="Opp-01">Opp: 100x Licenses</option>
                                </Select>
                            </FormField>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Dynamic Fields strictly based on type */}
                    <div>
                        <div className="mb-6 capitalize">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t(`${activityType} Information`)}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('Log the specifics of this interactions.')}</p>
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <FormField label={t('Date & Time')} htmlFor="datetime">
                                    <Input id="datetime" type="datetime-local" required />
                                </FormField>
                                
                                <FormField label={t('Duration (mins)')} htmlFor="duration">
                                    <Input id="duration" type="number" defaultValue={30} required />
                                </FormField>
                            </div>

                            {activityType === 'visit' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <FormField label={t('Visit Type')} htmlFor="visitType">
                                        <Select id="visitType" required defaultValue="Meeting">
                                            <option value="Meeting">{t('Meeting')}</option>
                                            <option value="Site Survey">{t('Site Survey')}</option>
                                            <option value="Delivery">{t('Delivery')}</option>
                                            <option value="Support">{t('Support')}</option>
                                        </Select>
                                    </FormField>
                                    <FormField label={t('Outcome')} htmlFor="outcome">
                                        <Select id="outcome" required defaultValue="Successful">
                                            <option value="Successful">{t('Successful')}</option>
                                            <option value="Unsuccessful">{t('Unsuccessful')}</option>
                                            <option value="Postponed">{t('Postponed')}</option>
                                        </Select>
                                    </FormField>
                                </div>
                            )}

                            {activityType === 'call' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <FormField label={t('Call Type')} htmlFor="callType">
                                        <Select id="callType" required defaultValue="Outgoing">
                                            <option value="Outgoing">{t('Outgoing')}</option>
                                            <option value="Incoming">{t('Incoming')}</option>
                                        </Select>
                                    </FormField>
                                    <FormField label={t('Call Outcome')} htmlFor="callOutcome">
                                        <Select id="callOutcome" required defaultValue="Connected">
                                            <option value="Connected">{t('Connected')}</option>
                                            <option value="Not Answered">{t('Not Answered')}</option>
                                            <option value="Busy">{t('Busy')}</option>
                                        </Select>
                                    </FormField>
                                </div>
                            )}
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    <div className="space-y-6">
                         <div className="mb-2">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Additional Notes')}</h2>
                        </div>
                        <FormField label={t('Summary / Description')} htmlFor="description">
                            <Textarea id="description" placeholder={t('Log details here...')} className="min-h-[120px]" />
                        </FormField>
                    </div>

                    <div className="pt-6 flex gap-3 sm:gap-4 flex-col-reverse sm:flex-row mt-8 border-t border-slate-100 dark:border-slate-800">
                        <Button type="button" variant="outline" className="w-full sm:flex-1" onClick={() => navigate(-1)}>
                            {t('Cancel')}
                        </Button>
                        <Button type="submit" className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                            {isLoading ? t('Saving...') : t('Save Activity')}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
