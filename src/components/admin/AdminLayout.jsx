import React, { useState } from 'react';
import { Menu, X, Bell, User, ExternalLink, ShieldCheck } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { usePortfolio } from '../../context/PortfolioContext';

export const AdminLayout = ({ activeTab, setActiveTab, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = usePortfolio();

  return (
    <div className="min-h-screen bg-slate-100 flex text-slate-800 font-sans">
      
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        
        {/* Admin Topbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            <h1 className="text-xl font-bold text-slate-900 capitalize">
              {activeTab} Management
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Admin Online</span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={profile?.profile_image}
                alt={profile?.name}
                className="w-9 h-9 rounded-full object-cover border border-slate-200"
              />
              <div className="hidden lg:block text-left">
                <span className="text-xs font-bold text-slate-900 block leading-tight">
                  {profile?.name || 'Poovarasan M'}
                </span>
                <span className="text-[10px] text-indigo-600 font-semibold block">
                  Administrator
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="p-6 sm:p-8 flex-1">
          {children}
        </main>

      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/50 md:hidden"
        />
      )}

    </div>
  );
};
