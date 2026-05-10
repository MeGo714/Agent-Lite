import React, { useState } from 'react';
import { useAppStore } from '@/src/store';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FormField, Input, Button } from '@/src/components/ui/FormElements';

export function LoginScreen() {
    const login = useAppStore(state => state.login);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const { t } = useTranslation();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            login();
            navigate('/');
        }, 800);
    }

    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 px-6 justify-center font-sans text-slate-900 transition-colors bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 dark:from-blue-900/20 via-slate-50 dark:via-slate-950 to-slate-50 dark:to-slate-950">
            <div className="max-w-md w-full mx-auto">
                <div className="mb-10 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 flex items-center justify-center font-bold text-white text-3xl rounded-2xl shadow-xl shadow-blue-600/20 mb-6 shrink-0 transform rotate-3">
                        <div className="transform -rotate-3">S</div>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {t('Sales Agent Lite')}
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
                        {t('Welcome back! Please enter your details.')}
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none transition-colors">
                    <FormField label={t('Email')} htmlFor="emailInput">
                        <Input id="emailInput" type="email" defaultValue="agent@company.com" required placeholder={t('Enter your email')} className="h-12" />
                    </FormField>
                    
                    <FormField label={t('Password')} htmlFor="passwordInput">
                        <Input id="passwordInput" type="password" defaultValue="password123" required placeholder={t('••••••••')} className="h-12" />
                    </FormField>

                    <div className="flex items-center justify-between mt-2 pt-2">
                         <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 focus:ring-offset-0 dark:border-slate-700 dark:bg-slate-800" defaultChecked />
                            <span>{t('Remember me')}</span>
                        </label>
                        <a href="#" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                            {t('Forgot password?')}
                        </a>
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-600/20 mt-6"
                    >
                        {isLoading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                                {t('Authenticating...')}
                            </>
                        ) : t('Sign In')}
                    </Button>
                </form>
                
                <div className="mt-10 flex items-center justify-center gap-2 pb-8">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Offline Sync Ready</span>
                </div>
            </div>
        </div>
    );
}
