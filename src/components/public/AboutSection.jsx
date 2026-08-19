import React from 'react';
import { User, Briefcase, GraduationCap, MapPin, CheckCircle, Award, Target, Terminal } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const AboutSection = () => {
  const { profile, projects, skills, experiences, education } = usePortfolio();

  const stats = [
    {
      icon: <Briefcase className="w-6 h-6 text-indigo-600" />,
      label: 'Projects Completed',
      value: projects ? `${projects.length}+` : '4+',
      sub: 'E-commerce, Groco, Restaurant, Donation'
    },
    {
      icon: <Terminal className="w-6 h-6 text-purple-600" />,
      label: 'Technologies',
      value: skills ? `${skills.length}+` : '9+',
      sub: 'React, Python, Tailwind, MySQL, JS'
    },
    {
      icon: <Award className="w-6 h-6 text-sky-600" />,
      label: 'Integrated Internship',
      value: 'In Progress',
      sub: 'AI & Full Stack @ Vetri Tech'
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-emerald-600" />,
      label: 'Education',
      value: 'B.Sc. Cyber Security',
      sub: 'MSU Tirunelveli (2023 - 2026)'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-wider uppercase">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Crafting Digital Experiences with Passion & Precision
          </h2>
          <div className="w-16 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column - Image & Quick Facts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-50 group">
              <img
                src={profile?.profile_image}
                alt={profile?.name}
                className="w-full h-[420px] object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold">{profile?.name}</h3>
                <p className="text-sm text-indigo-300 font-medium">{profile?.title}</p>
                <div className="flex items-center gap-2 text-xs text-slate-300 mt-2">
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span>{profile?.location}</span>
                </div>
              </div>
            </div>

            {/* Career Objective Box */}
            <div className="p-6 rounded-2xl bg-indigo-50/60 border border-indigo-100/80 space-y-3">
              <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm">
                <Target className="w-4 h-4 text-indigo-600" />
                <span>Career Objective</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {profile?.career_objective || profile?.about}
              </p>
            </div>
          </div>

          {/* Right Column - Comprehensive Bio & Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900">
                Full Stack Developer & Cyber Security Enthusiast
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {profile?.about}
              </p>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase">Location</span>
                <p className="text-sm font-semibold text-slate-800">{profile?.location}</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase">Degree</span>
                <p className="text-sm font-semibold text-slate-800">B.Sc. Cyber Security (2023 - 2026)</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase">Current Role</span>
                <p className="text-sm font-semibold text-slate-800">Integrated Intern @ Vetri Tech</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase">Availability</span>
                <p className="text-sm font-semibold text-emerald-600">Open to Roles & Freelance</p>
              </div>
            </div>

            {/* Soft Skills & Highlights */}
            {profile?.soft_skills && profile.soft_skills.length > 0 && (
              <div className="pt-4 space-y-3">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Key Strengths</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {profile.soft_skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-200/70 shadow-sm hover:shadow-md space-y-2 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="pt-2">
                <span className="text-2xl font-extrabold text-slate-900 block">{stat.value}</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">{stat.label}</span>
                <span className="text-xs text-slate-400 block mt-1">{stat.sub}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
