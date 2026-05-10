/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppShell } from './components/layout/AppShell';
import { BottomNav } from './components/layout/BottomNav';
import { FAB } from './components/ui/FAB';

import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LeadsScreen } from './screens/LeadsScreen';
import { OpportunitiesScreen } from './screens/OpportunitiesScreen';

import { LeadFormScreen } from './screens/LeadFormScreen';
import { OpportunityFormScreen } from './screens/OpportunityFormScreen';
import { QuotationFormScreen } from './screens/QuotationFormScreen';
import { ActivityFormScreen } from './screens/ActivityFormScreen';
import { QuotationsScreen } from './screens/QuotationsScreen';
import { ActivitiesScreen } from './screens/ActivitiesScreen';
import { MenuScreen } from './screens/MenuScreen';

import { useAppStore } from './store';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const isAuthenticated = useAppStore(state => state.isAuthenticated);
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return <>{children}</>;
}

export default function App() {
  const isAuthenticated = useAppStore(state => state.isAuthenticated);
  const appLanguage = useAppStore(state => state.appLanguage);
  const appTheme = useAppStore(state => state.appTheme);
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = appLanguage === 'ar' ? 'rtl' : 'ltr';
    i18n.changeLanguage(appLanguage);
  }, [appLanguage, i18n]);

  useEffect(() => {
    if (appTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [appTheme]);

  return (
    <BrowserRouter>
      {isAuthenticated ? (
        <AppShell>
          <Routes>
            <Route path="/" element={<ProtectedRoute><MenuScreen /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
            <Route path="/leads" element={<ProtectedRoute><LeadsScreen /></ProtectedRoute>} />
            <Route path="/leads/new" element={<ProtectedRoute><LeadFormScreen /></ProtectedRoute>} />
            <Route path="/leads/:id" element={<ProtectedRoute><LeadFormScreen /></ProtectedRoute>} />
            
            <Route path="/opportunities" element={<ProtectedRoute><OpportunitiesScreen /></ProtectedRoute>} />
            <Route path="/opportunities/new" element={<ProtectedRoute><OpportunityFormScreen /></ProtectedRoute>} />
            <Route path="/opportunities/:id" element={<ProtectedRoute><OpportunityFormScreen /></ProtectedRoute>} />
            
            <Route path="/quotations" element={<ProtectedRoute><QuotationsScreen /></ProtectedRoute>} />
            <Route path="/quotations/new" element={<ProtectedRoute><QuotationFormScreen /></ProtectedRoute>} />
            <Route path="/quotations/:id" element={<ProtectedRoute><QuotationFormScreen /></ProtectedRoute>} />

            <Route path="/activities" element={<ProtectedRoute><ActivitiesScreen /></ProtectedRoute>} />
            <Route path="/activities/new" element={<ProtectedRoute><ActivityFormScreen /></ProtectedRoute>} />
            <Route path="/activities/:id" element={<ProtectedRoute><ActivityFormScreen /></ProtectedRoute>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <FAB />
        </AppShell>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginScreen />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}
