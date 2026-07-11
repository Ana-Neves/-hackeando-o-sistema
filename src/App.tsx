/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from './components/layout/Layout';
import { AdminLayout } from './components/layout/AdminLayout';

// Public Pages
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Onboarding } from './pages/Onboarding';

// App Pages
import { Dashboard } from './pages/Dashboard';
import { OpportunityRadar } from './pages/OpportunityRadar';
import { OpportunityDetail } from './pages/OpportunityDetail';
import { SavedOpportunities } from './pages/SavedOpportunities';
import { MapOfRoleModels } from './pages/MapOfRoleModels';
import { RoleModelDetail } from './pages/RoleModelDetail';
import { BureaucracyDecoder } from './pages/BureaucracyDecoder';
import { GuideDetail } from './pages/GuideDetail';
import { StudentProfile } from './pages/StudentProfile';
import { Culture } from './pages/Culture';
import { CultureDetail } from './pages/CultureDetail';
import { Emotional } from './pages/Emotional';
import { EmotionalDetail } from './pages/EmotionalDetail';
import { Settings } from './pages/Settings';
import { MissionDetail } from './pages/MissionDetail';

// Admin Pages
import { AdminOpportunities } from './pages/admin/AdminOpportunities';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminCulture } from './pages/admin/AdminCulture';
import { AdminEmotional } from './pages/admin/AdminEmotional';
import { AdminRoleModels } from './pages/admin/AdminRoleModels';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminMissions } from './pages/admin/AdminMissions';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminCapitals } from './pages/admin/AdminCapitals';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminGuides } from './pages/admin/AdminGuides';

import { AppProvider, useAppContext } from './context/AppContext';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';

// Setup React Query Client with centralized configurations
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Protected Route Component
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user?.profile) return <Navigate to="/onboarding" replace />;
  
  return <>{children}</>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Authenticated App Routes */}
          <Route 
            path="/app" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="radar" element={<OpportunityRadar />} />
            <Route path="radar/:id" element={<OpportunityDetail />} />
            <Route path="saved" element={<SavedOpportunities />} />
            <Route path="mapa" element={<MapOfRoleModels />} />
            <Route path="mapa/:id" element={<RoleModelDetail />} />
            <Route path="descomplicador" element={<BureaucracyDecoder />} />
            <Route path="descomplicador/:id" element={<GuideDetail />} />
            <Route path="cultura" element={<Culture />} />
            <Route path="cultura/:id" element={<CultureDetail />} />
            <Route path="equilibrio" element={<Emotional />} />
            <Route path="equilibrio/:id" element={<EmotionalDetail />} />
            <Route path="missions/:id" element={<MissionDetail />} />
            <Route path="perfil" element={<StudentProfile />} />
            <Route path="configuracoes" element={<Settings />} />
          </Route>

          {/* Admin Routes (Mocked Auth for now) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
             <Route index element={<Navigate to="dashboard" replace />} />
             <Route path="dashboard" element={<AdminDashboard />} />
             <Route path="oportunidades" element={<AdminOpportunities />} />
             <Route path="referencias" element={<AdminRoleModels />} />
             <Route path="cultura" element={<AdminCulture />} />
             <Route path="equilibrio" element={<AdminEmotional />} />
             <Route path="missoes" element={<AdminMissions />} />
             <Route path="burocracias" element={<AdminGuides />} />
             <Route path="usuarios" element={<AdminUsers />} />
             <Route path="capitais" element={<AdminCapitals />} />
          </Route>
            </Routes>
          </BrowserRouter>
          <Toaster richColors position="top-right" />
        </AppProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
