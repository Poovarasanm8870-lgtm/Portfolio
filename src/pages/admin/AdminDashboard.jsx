import React from 'react';
import {
  FolderGit2,
  Cpu,
  Briefcase,
  Mail,
  Plus,
  ArrowRight,
  Sparkles,
  User,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const AdminDashboard = ({ setActiveTab }) => {
  const { projects, skills, experiences, messages, profile } = usePortfolio();

  const totalProjects = projects ? projects.length : 0;
  const totalSkills = skills ? skills.length : 0;
  const totalExperiences = experiences ? experiences.length : 0;
  const totalMessages = messages ? messages.length : 0;

  const statCards = [
    {
      title: 'Total Projects',
      count: totalProjects,
      icon: <FolderGit2 className="w-6 h-6 text-indigo-600" />,
      bg: 'bg-indigo-50 border-indigo-100',
      tab: 'projects'
    },
    {
      title: 'Total Skills',
      count: totalSkills,
      icon: <Cpu className="w-6 h-6 text-purple-600" />,
      bg: 'bg-purple-50 border-purple-100',
      tab: 'skills'
    },
    {
      title: 'Total Experiences',
      count: totalExperiences,
      icon: <Briefcase className="w-6 h-6 text-sky-600" />,
      bg: 'bg-sky-50 border-sky-100',
      tab: 'experience'
    },
    {
      title: 'Total Messages',
      count: totalMessages,
      icon: <Mail className="w-6 h-6 text-emerald-600" />,
      bg: 'bg-emerald-50 border-emerald-100',
      tab: 'messages'
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-gradient-primary text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome back, {profile?.name || 'Poovarasan M'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Portfolio Management Overview
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100 max-w-xl">
            Update your profile, add new projects, manage technical skills, and check inquiries in real time.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 z-10">
          <button
            onClick={() => setActiveTab('projects')}
            className="px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className="px-4 py-2.5 rounded-xl bg-indigo-900/40 hover:bg-indigo-900/60 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5"
          >
            <User className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            onClick={() => setActiveTab(stat.tab)}
            className={`p-6 rounded-2xl border ${stat.bg} shadow-sm hover:shadow-md cursor-pointer transition-all space-y-3 group`}
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-white shadow-2xs group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-colors" />
            </div>
            <div>
              <span className="text-3xl font-extrabold text-slate-900 block">{stat.count}</span>
              <span className="text-xs font-bold text-slate-600 block">{stat.title}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Projects Table */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Projects</h3>
            <button
              onClick={() => setActiveTab('projects')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
            >
              Manage All →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-3">Project Title</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Featured</th>
                  <th className="py-3 px-3">Demo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {projects && projects.slice(0, 4).map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-3 flex items-center gap-2">
                      <img src={p.image_url} alt={p.title} className="w-8 h-8 rounded-lg object-cover" />
                      <span className="font-bold text-slate-800">{p.title}</span>
                    </td>
                    <td className="py-3 px-3 text-slate-600">{p.category}</td>
                    <td className="py-3 px-3">
                      {p.featured ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px]">Yes</span>
                      ) : (
                        <span className="text-slate-400">No</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {p.demo_url && (
                        <a href={p.demo_url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                          Live ↗
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Messages */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Messages</h3>
            <button
              onClick={() => setActiveTab('messages')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
            >
              Inbox ({totalMessages}) →
            </button>
          </div>

          <div className="space-y-3">
            {messages && messages.length > 0 ? (
              messages.slice(0, 3).map((m) => (
                <div key={m.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs">{m.name}</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(m.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-indigo-600">{m.subject || 'Inquiry'}</p>
                  <p className="text-xs text-slate-600 line-clamp-2">{m.message}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 text-center py-6">No messages received yet.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
