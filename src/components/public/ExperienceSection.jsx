import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const ExperienceSection = () => {
  const { experiences } = usePortfolio();

  return (
    <section id="experience" className="py-24 bg-gradient-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-wider uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Career</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Internship & Experience Timeline
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Hands-on training, internships, and practical development experience.
          </p>
          <div className="w-16 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-indigo-200/80 space-y-12">
          {experiences && experiences.map((exp, idx) => (
            <div key={exp.id || idx} className="relative group">
              
              {/* Timeline Indicator Badge */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-4 border-indigo-600 shadow-md group-hover:scale-125 transition-transform flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-indigo-600" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl glass-panel glass-panel-hover border border-slate-200/80 shadow-sm space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.organization}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{exp.start_date} – {exp.end_date}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {exp.description}
                </p>

                {/* Technologies */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {exp.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
