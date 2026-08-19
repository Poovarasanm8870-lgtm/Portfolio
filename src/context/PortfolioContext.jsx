import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { dataService } from '../services/dataService';

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [education, setEducation] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [profData, skillsData, projData, expData, eduData, msgData] = await Promise.all([
        dataService.getProfile(),
        dataService.getSkills(),
        dataService.getProjects(),
        dataService.getExperiences(),
        dataService.getEducation(),
        dataService.getMessages()
      ]);

      setProfile(profData);
      setSkills(skillsData);
      setProjects(projData);
      setExperiences(expData);
      setEducation(eduData);
      setMessages(msgData);
    } catch (err) {
      console.error('Failed to load portfolio data:', err);
      showToast('Error loading portfolio data', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Profile mutation
  const updateProfile = async (updatedData) => {
    const res = await dataService.updateProfile(updatedData);
    setProfile(res);
    showToast('Profile updated successfully!');
    return res;
  };

  // Skills mutation
  const saveSkill = async (skill) => {
    const res = await dataService.saveSkill(skill);
    setSkills(res);
    showToast(skill.id ? 'Skill updated!' : 'Skill added successfully!');
    return res;
  };

  const deleteSkill = async (id) => {
    const res = await dataService.deleteSkill(id);
    setSkills(res);
    showToast('Skill deleted!', 'info');
    return res;
  };

  // Projects mutation
  const saveProject = async (project) => {
    const res = await dataService.saveProject(project);
    setProjects(res);
    showToast(project.id ? 'Project updated!' : 'Project added successfully!');
    return res;
  };

  const deleteProject = async (id) => {
    const res = await dataService.deleteProject(id);
    setProjects(res);
    showToast('Project removed!', 'info');
    return res;
  };

  // Experiences mutation
  const saveExperience = async (exp) => {
    const res = await dataService.saveExperience(exp);
    setExperiences(res);
    showToast(exp.id ? 'Experience updated!' : 'Experience added!');
    return res;
  };

  const deleteExperience = async (id) => {
    const res = await dataService.deleteExperience(id);
    setExperiences(res);
    showToast('Experience entry deleted!', 'info');
    return res;
  };

  // Education mutation
  const saveEducation = async (edu) => {
    const res = await dataService.saveEducation(edu);
    setEducation(res);
    showToast(edu.id ? 'Education updated!' : 'Education added!');
    return res;
  };

  const deleteEducation = async (id) => {
    const res = await dataService.deleteEducation(id);
    setEducation(res);
    showToast('Education entry deleted!', 'info');
    return res;
  };

  // Messages mutation
  const sendMessage = async (msg) => {
    const res = await dataService.sendMessage(msg);
    const updatedMsgs = await dataService.getMessages();
    setMessages(updatedMsgs);
    showToast('Your message has been sent successfully!');
    return res;
  };

  const markMessageRead = async (id) => {
    const res = await dataService.markMessageRead(id);
    setMessages(res);
    return res;
  };

  const deleteMessage = async (id) => {
    const res = await dataService.deleteMessage(id);
    setMessages(res);
    showToast('Message deleted', 'info');
    return res;
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        skills,
        projects,
        experiences,
        education,
        messages,
        loading,
        toast,
        showToast,
        refreshData: loadAllData,
        updateProfile,
        saveSkill,
        deleteSkill,
        saveProject,
        deleteProject,
        saveExperience,
        deleteExperience,
        saveEducation,
        deleteEducation,
        sendMessage,
        markMessageRead,
        deleteMessage
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
