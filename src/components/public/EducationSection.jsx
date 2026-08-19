import React from 'react';
import { GraduationCap, Award, MapPin, Calendar, BookOpen } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const EducationSection = () => {
  const { education } = usePortfolio();

  return (
    <section id="education" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-wider uppercase">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Education & Qualifications
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            My academic journey in Cyber Security and Higher Secondary Education.
          </p>
          <div className="w-16 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education && education.map((edu) => (
            <div
              key={edu.id}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-3">
                
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-indigo-100/70 text-indigo-600 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-indigo-700 border border-slate-200 text-xs font-bold shadow-2xs">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{edu.start_year} – {edu.end_year}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {edu.degree}
                </h3>

                <p className="text-sm font-semibold text-indigo-600">
                  {edu.institution}
                </p>

                {edu.location && (
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>{edu.location}</span>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
                  {edu.description}
                </p>
              </div>

              {edu.grade && (
                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-slate-700">
                  <span className="text-slate-400 uppercase tracking-wider">Score / Status</span>
                  <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {edu.grade}
                  </span>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
