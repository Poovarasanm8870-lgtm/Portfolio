import React, { useState } from 'react';
import {
  Code2,
  FileCode2,
  Layout,
  Palette,
  Wind,
  Atom,
  Database,
  GitBranch,
  Terminal,
  Cpu,
  Layers,
  Wrench,
  CheckCircle
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

// Icon Map fallback helper
const iconMap = {
  Code2: <Code2 className="w-6 h-6 text-amber-500" />,
  FileCode2: <FileCode2 className="w-6 h-6 text-yellow-500" />,
  Layout: <Layout className="w-6 h-6 text-orange-500" />,
  Palette: <Palette className="w-6 h-6 text-blue-500" />,
  Wind: <Wind className="w-6 h-6 text-sky-500" />,
  Atom: <Atom className="w-6 h-6 text-indigo-500 animate-spin-slow" />,
  Database: <Database className="w-6 h-6 text-emerald-500" />,
  GitBranch: <GitBranch className="w-6 h-6 text-rose-500" />,
  Terminal: <Terminal className="w-6 h-6 text-purple-500" />
};

export const SkillsSection = () => {
  const { skills } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Programming', 'Web Development', 'Database', 'Tools'];

  const filteredSkills = skills.filter(
    (skill) => activeCategory === 'All' || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 bg-gradient-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-wider uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Proficiency</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            A breakdown of my technical stack, languages, tools, and front-end development capabilities.
          </p>
          <div className="w-16 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-primary text-white shadow-md shadow-indigo-500/20 scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || <Layers className="w-6 h-6 text-indigo-500" />;
            const proficiency = skill.proficiency || 85;

            return (
              <div
                key={skill.id}
                className="group relative p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-slate-100/80 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      {IconComponent}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Proficiency Level Progress */}
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-500">Proficiency</span>
                    <span className="text-indigo-600 font-bold">{proficiency}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-primary transition-all duration-1000 group-hover:brightness-110"
                      style={{ width: `${proficiency}%` }}
                    />
                  </div>
                </div>

                {/* Hover Subtle Border Glow */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-indigo-400/30 pointer-events-none transition-colors" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
