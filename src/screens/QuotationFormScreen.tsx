import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FormField, Input, Select, Textarea, Button } from '@/src/components/ui/FormElements';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function QuotationFormScreen() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { t } = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    
    // Simplistic line items state for the mock form
    const [lineItems, setLineItems] = useState([{ id: 1, item: '', qty: 1, rate: 0 }]);

    const addLineItem = () => {
        setLineItems([...lineItems, { id: Date.now(), item: '', qty: 1, rate: 0 }]);
    };

    const removeLineItem = (itemId: number) => {
        if (lineItems.length > 1) {
            setLineItems(lineItems.filter(i => i.id !== itemId));
        }
    };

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
                        {id ? t('Edit Quotation') : t('New Quotation')}
                    </h1>
                </div>
            </div>

            {/* Form Content */}
            <div className="p-4 sm:p-6 max-w-3xl mx-auto w-full">
                <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                    {/* General Section */}
                    <div>
                        <div className="mb-6">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Client Info')}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('Select the target customer and validity.')}</p>
                        </div>

                        <div className="space-y-6">
                            <FormField label={t('Customer')} htmlFor="customer">
                                <Select id="customer" required>
                                    <option value="">{t('Select Customer...')}</option>
                                    <option value="Acme Corp">Acme Corp</option>
                                    <option value="TechFlow">TechFlow</option>
                                </Select>
                            </FormField>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <FormField label={t('Valid Till')} htmlFor="validTill">
                                    <Input id="validTill" type="date" required />
                                </FormField>
                                
                                <FormField label={t('Currency')} htmlFor="currency">
                                    <Select id="currency" required defaultValue="USD">
                                        <option value="USD">USD</option>
                                        <option value="EUR">EUR</option>
                                    </Select>
                                </FormField>
                            </div>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Line Items */}
                    <div>
                        <div className="mb-6 flex justify-between items-center">
                            <div>
                                <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Line Items')}</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('Products and services.')}</p>
                            </div>
                            <button type="button" onClick={addLineItem} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-500/10 dark:hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold rounded-lg transition-colors">
                                <Plus className="w-3.5 h-3.5" /> {t('Add Row')}
                            </button>
                        </div>

                        <div className="space-y-4">
                            {lineItems.map((item, index) => (
                                <div key={item.id} className="relative bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t('Item')} {index + 1}</h3>
                                        {lineItems.length > 1 && (
                                            <button 
                                              type="button" 
                                              onClick={() => removeLineItem(item.id)}
                                              className="p-1.5 text-red-500 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-md transition-colors"
                                              aria-label={t('Remove item')}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                    <div className="space-y-4">
                                        <FormField label={t('Product/Service')} htmlFor={`item-${item.id}`}>
                                            <Input id={`item-${item.id}`} required placeholder={t('Search item code...')} />
                                        </FormField>
                                        
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField label={t('Quantity')} htmlFor={`qty-${item.id}`}>
                                                <Input id={`qty-${item.id}`} type="number" min="1" required defaultValue={item.qty} />
                                            </FormField>
                                            <FormField label={t('Rate')} htmlFor={`rate-${item.id}`}>
                                                <Input id={`rate-${item.id}`} type="number" step="0.01" required defaultValue={item.rate} />
                                            </FormField>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="flex justify-end pt-6 mt-6">
                            <div className="text-right">
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{t('Grand Total')}</p>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">$0.00</p>
                            </div>
                        </div>
                    </div>

                    <hr className="border-slate-100 dark:border-slate-800" />

                    {/* Terms */}
                    <div className="space-y-6">
                        <div className="mb-2">
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{t('Additional Requirements')}</h2>
                        </div>
                        <FormField label={t('Terms & Conditions')} htmlFor="terms">
                            <Textarea id="terms" placeholder={t('Standard net 30 terms...')} className="min-h-[120px]" />
                        </FormField>
                    </div>

                    <div className="pt-6 flex gap-3 sm:gap-4 flex-col-reverse sm:flex-row mt-8 border-t border-slate-100 dark:border-slate-800">
                        <Button type="button" variant="outline" className="w-full sm:flex-1" onClick={() => navigate(-1)}>
                            {t('Cancel')}
                        </Button>
                        <Button type="submit" className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                            {isLoading ? t('Saving...') : t('Save Draft')}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
