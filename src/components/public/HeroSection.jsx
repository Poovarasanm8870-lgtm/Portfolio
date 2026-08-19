import React from 'react';
import { ArrowRight, Mail, Download, Sparkles, Code, Terminal, Layers, Database, Shield } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { usePortfolio } from '../../context/PortfolioContext';


export const HeroSection = () => {
  const { profile } = usePortfolio();

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-subtle">
      {/* Background Decor Shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-200/40 via-purple-100/30 to-sky-200/40 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-100/50 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 text-indigo-700 text-xs font-semibold shadow-sm tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
              <span>{profile?.badge || 'Full Stack Developer'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            </div>

            {/* Large Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Hi, I'm{' '}
              <span className="text-gradient">
                {profile?.name || 'Poovarasan M'}
              </span>
            </h1>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {profile?.about ||
                'Motivated Cyber Security graduate & Full Stack Developer building modern, highly responsive web applications using React, Python, and modern UI frameworks.'}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-primary text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-700 hover:text-indigo-600 text-sm font-semibold border border-slate-200/80 shadow-sm hover:shadow-md hover:border-indigo-200 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons & Status */}
            <div className="pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-3">
                {profile?.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200/80 shadow-sm hover:scale-110 transition-all"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                )}
                {profile?.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200/80 shadow-sm hover:scale-110 transition-all"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                )}
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="p-3 rounded-xl bg-white text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200/80 shadow-sm hover:scale-110 transition-all"
                    aria-label="Send Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                )}
              </div>

              {profile?.freelance_available && (
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/70">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open to Freelance & Roles</span>
                </div>
              )}
            </div>

          </div>

          {/* Right Side Visual Image Container */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-sky-400/20 rounded-full blur-2xl transform scale-90 -z-10" />

            {/* Profile Avatar Frame */}
            <div className="relative group">
              
              {/* Outer Gradient Ring */}
              <div className="p-2 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-sky-400 shadow-2xl shadow-indigo-500/20 transition-transform duration-500 group-hover:scale-[1.02]">
                
                {/* Inner White Container */}
                <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-white bg-slate-100 shadow-inner relative">
                  {profile?.profile_image ? (
                    <img
                      src={profile.profile_image}
                      alt={profile?.name || 'Poovarasan M'}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-600 text-4xl font-bold">
                      {profile?.name ? profile.name.charAt(0) : 'P'}
                    </div>
                  )}
                </div>
              </div>

              {/* Floating Technology Badges */}
              <div className="absolute -top-3 -left-3 glass-panel px-3.5 py-2 rounded-2xl shadow-lg border border-white/80 flex items-center gap-2 text-xs font-bold text-slate-800 animate-float">
                <Code className="w-4 h-4 text-indigo-600" />
                <span>React.js</span>
              </div>

              <div className="absolute top-1/3 -right-6 glass-panel px-3.5 py-2 rounded-2xl shadow-lg border border-white/80 flex items-center gap-2 text-xs font-bold text-slate-800 animate-float-delayed">
                <Terminal className="w-4 h-4 text-amber-500" />
                <span>Python</span>
              </div>

              <div className="absolute -bottom-2 -left-4 glass-panel px-3.5 py-2 rounded-2xl shadow-lg border border-white/80 flex items-center gap-2 text-xs font-bold text-slate-800 animate-float">
                <Layers className="w-4 h-4 text-sky-500" />
                <span>Tailwind</span>
              </div>

              <div className="absolute -bottom-4 -right-2 glass-panel px-3.5 py-2 rounded-2xl shadow-lg border border-white/80 flex items-center gap-2 text-xs font-bold text-slate-800 animate-float-delayed">
                <Shield className="w-4 h-4 text-emerald-500" />
                <span>Cyber Security</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
