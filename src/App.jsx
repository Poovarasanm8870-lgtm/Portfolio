import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import Home from './pages/public/Home';
import { AdminLogin } from './pages/admin/AdminLogin';
import AdminDashboardContainer from './pages/admin/AdminDashboardContainer';

const MainRouter = () => {
  const { isAuthenticated, loading } = useAuth();
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-bold tracking-wide text-slate-400">Loading Portfolio CMS...</span>
        </div>
      </div>
    );
  }

  // Admin Routes
  if (route.startsWith('#/admin/dashboard') || route.startsWith('#/admin')) {
    if (route === '#/admin/login' && !isAuthenticated) {
      return <AdminLogin onLoginSuccess={() => (window.location.hash = '#/admin/dashboard')} />;
    }

    if (!isAuthenticated) {
      return <AdminLogin onLoginSuccess={() => (window.location.hash = '#/admin/dashboard')} />;
    }

    return <AdminDashboardContainer />;
  }

  // Default Public Portfolio
  return <Home />;
};

export default function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <MainRouter />
      </PortfolioProvider>
    </AuthProvider>
  );
}
