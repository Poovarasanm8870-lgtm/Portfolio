import React from 'react';
import { Database, ShieldCheck, CheckCircle2, AlertTriangle, Key, ExternalLink, RefreshCw } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { usePortfolio } from '../../context/PortfolioContext';

export const AdminSettings = () => {
  const { refreshData } = usePortfolio();
  const configured = isSupabaseConfigured();

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">System Settings & Supabase Status</h2>
        <p className="text-xs text-slate-500">Database connection, authentication settings, and storage buckets.</p>
      </div>

      {/* Supabase Status Banner */}
      <div className={`p-6 rounded-3xl border shadow-sm space-y-4 ${
        configured ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-2xl ${configured ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'}`}>
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${configured ? 'text-emerald-950' : 'text-amber-950'}`}>
              {configured ? 'Supabase Backend Connected' : 'Local Storage Engine Active (Supabase Standby)'}
            </h3>
            <p className={`text-xs ${configured ? 'text-emerald-700' : 'text-amber-800'}`}>
              {configured
                ? 'Your portfolio is synced with live Supabase Auth, PostgreSQL Database, and Storage Buckets.'
                : 'The application is running smoothly using the pre-seeded reactive Local Engine. To sync with your own cloud database, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables.'}
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => refreshData()}
            className="px-4 py-2 rounded-xl bg-white text-slate-800 font-bold text-xs shadow-2xs border border-slate-200 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5 text-indigo-600" />
            <span>Force Refresh Cache</span>
          </button>
        </div>
      </div>

      {/* Database Tables & Storage Info */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
          Database Architecture & Supabase SQL Setup
        </h3>

        <p className="text-xs text-slate-600 leading-relaxed">
          The project includes a complete SQL migration file at <code className="text-indigo-600 font-bold">supabase_schema.sql</code>. Copy and paste its contents into your Supabase SQL Editor to automatically create all required tables:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-semibold text-slate-700">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">profiles</div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">skills</div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">projects</div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">experiences</div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">education</div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">messages</div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Storage Buckets</h4>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100">profile-images</span>
            <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100">project-images</span>
            <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100">project-screenshots</span>
          </div>
        </div>
      </div>

    </div>
  );
};
