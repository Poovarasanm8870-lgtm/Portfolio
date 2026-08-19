import React from 'react';
import { Navbar } from '../../components/public/Navbar';
import { HeroSection } from '../../components/public/HeroSection';
import { AboutSection } from '../../components/public/AboutSection';
import { SkillsSection } from '../../components/public/SkillsSection';
import { ProjectsSection } from '../../components/public/ProjectsSection';
import { ExperienceSection } from '../../components/public/ExperienceSection';
import { EducationSection } from '../../components/public/EducationSection';
import { ContactSection } from '../../components/public/ContactSection';
import { Footer } from '../../components/public/Footer';
import { Toast } from '../../components/common/Toast';

export const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <Toast />
    </div>
  );
};

export default Home;
