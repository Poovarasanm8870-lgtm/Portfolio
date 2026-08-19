import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  INITIAL_PROFILE,
  INITIAL_SKILLS,
  INITIAL_PROJECTS,
  INITIAL_EXPERIENCES,
  INITIAL_EDUCATION,
  INITIAL_MESSAGES
} from '../lib/initialData';

// Storage Keys for Local Engine
const KEYS = {
  PROFILE: 'portfolio_profile_data_v1',
  SKILLS: 'portfolio_skills_data_v1',
  PROJECTS: 'portfolio_projects_data_v1',
  EXPERIENCES: 'portfolio_experiences_data_v1',
  EDUCATION: 'portfolio_education_data_v1',
  MESSAGES: 'portfolio_messages_data_v1'
};

const getLocal = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.warn(`Error reading ${key} from localStorage:`, err);
    return fallback;
  }
};

const setLocal = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn(`Error writing ${key} to localStorage:`, err);
  }
};

export const dataService = {
  // PROFILE
  async getProfile() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('profiles').select('*').single();
        if (!error && data) return data;
      } catch (e) {
        console.warn('Supabase fetch profile failed, using fallback', e);
      }
    }
    return getLocal(KEYS.PROFILE, INITIAL_PROFILE);
  },

  async updateProfile(profileData) {
    const updated = { ...profileData, updated_at: new Date().toISOString() };
    setLocal(KEYS.PROFILE, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('profiles').upsert(updated);
      } catch (e) {
        console.error('Supabase update profile error:', e);
      }
    }
    return updated;
  },

  // SKILLS
  async getSkills() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('skills')
          .select('*')
          .order('display_order', { ascending: true });
        if (!error && data && data.length > 0) return data;
      } catch (e) {
        console.warn('Supabase fetch skills failed', e);
      }
    }
    return getLocal(KEYS.SKILLS, INITIAL_SKILLS);
  },

  async saveSkill(skill) {
    const skills = getLocal(KEYS.SKILLS, INITIAL_SKILLS);
    let updated;
    if (skill.id) {
      updated = skills.map((s) => (s.id === skill.id ? { ...s, ...skill } : s));
    } else {
      const newSkill = {
        ...skill,
        id: 'skill-' + Date.now(),
        display_order: skills.length + 1,
        created_at: new Date().toISOString()
      };
      updated = [...skills, newSkill];
    }
    setLocal(KEYS.SKILLS, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('skills').upsert(skill.id ? skill : updated[updated.length - 1]);
      } catch (e) {
        console.error('Supabase save skill error:', e);
      }
    }
    return updated;
  },

  async deleteSkill(id) {
    const skills = getLocal(KEYS.SKILLS, INITIAL_SKILLS);
    const updated = skills.filter((s) => s.id !== id);
    setLocal(KEYS.SKILLS, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('skills').delete().eq('id', id);
      } catch (e) {
        console.error('Supabase delete skill error:', e);
      }
    }
    return updated;
  },

  // PROJECTS
  async getProjects() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('display_order', { ascending: true });
        if (!error && data && data.length > 0) return data;
      } catch (e) {
        console.warn('Supabase fetch projects failed', e);
      }
    }
    return getLocal(KEYS.PROJECTS, INITIAL_PROJECTS);
  },

  async saveProject(project) {
    const projects = getLocal(KEYS.PROJECTS, INITIAL_PROJECTS);
    let updatedList;
    if (project.id) {
      updatedList = projects.map((p) => (p.id === project.id ? { ...p, ...project } : p));
    } else {
      const newProject = {
        ...project,
        id: 'proj-' + Date.now(),
        display_order: projects.length + 1,
        created_at: new Date().toISOString()
      };
      updatedList = [newProject, ...projects];
    }
    setLocal(KEYS.PROJECTS, updatedList);

    if (isSupabaseConfigured()) {
      try {
        const payload = project.id ? project : updatedList[0];
        await supabase.from('projects').upsert(payload);
      } catch (e) {
        console.error('Supabase save project error:', e);
      }
    }
    return updatedList;
  },

  async deleteProject(id) {
    const projects = getLocal(KEYS.PROJECTS, INITIAL_PROJECTS);
    const updated = projects.filter((p) => p.id !== id);
    setLocal(KEYS.PROJECTS, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('projects').delete().eq('id', id);
      } catch (e) {
        console.error('Supabase delete project error:', e);
      }
    }
    return updated;
  },

  // EXPERIENCES
  async getExperiences() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('experiences')
          .select('*')
          .order('display_order', { ascending: true });
        if (!error && data && data.length > 0) return data;
      } catch (e) {
        console.warn('Supabase fetch experiences failed', e);
      }
    }
    return getLocal(KEYS.EXPERIENCES, INITIAL_EXPERIENCES);
  },

  async saveExperience(experience) {
    const list = getLocal(KEYS.EXPERIENCES, INITIAL_EXPERIENCES);
    let updated;
    if (experience.id) {
      updated = list.map((e) => (e.id === experience.id ? { ...e, ...experience } : e));
    } else {
      const newExp = {
        ...experience,
        id: 'exp-' + Date.now(),
        display_order: list.length + 1
      };
      updated = [newExp, ...list];
    }
    setLocal(KEYS.EXPERIENCES, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('experiences').upsert(experience.id ? experience : updated[0]);
      } catch (e) {
        console.error('Supabase save experience error:', e);
      }
    }
    return updated;
  },

  async deleteExperience(id) {
    const list = getLocal(KEYS.EXPERIENCES, INITIAL_EXPERIENCES);
    const updated = list.filter((e) => e.id !== id);
    setLocal(KEYS.EXPERIENCES, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('experiences').delete().eq('id', id);
      } catch (e) {
        console.error('Supabase delete experience error:', e);
      }
    }
    return updated;
  },

  // EDUCATION
  async getEducation() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('education').select('*');
        if (!error && data && data.length > 0) return data;
      } catch (e) {
        console.warn('Supabase fetch education failed', e);
      }
    }
    return getLocal(KEYS.EDUCATION, INITIAL_EDUCATION);
  },

  async saveEducation(edu) {
    const list = getLocal(KEYS.EDUCATION, INITIAL_EDUCATION);
    let updated;
    if (edu.id) {
      updated = list.map((e) => (e.id === edu.id ? { ...e, ...edu } : e));
    } else {
      const newEdu = { ...edu, id: 'edu-' + Date.now() };
      updated = [...list, newEdu];
    }
    setLocal(KEYS.EDUCATION, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('education').upsert(edu.id ? edu : updated[updated.length - 1]);
      } catch (e) {
        console.error('Supabase save education error:', e);
      }
    }
    return updated;
  },

  async deleteEducation(id) {
    const list = getLocal(KEYS.EDUCATION, INITIAL_EDUCATION);
    const updated = list.filter((e) => e.id !== id);
    setLocal(KEYS.EDUCATION, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('education').delete().eq('id', id);
      } catch (e) {
        console.error('Supabase delete education error:', e);
      }
    }
    return updated;
  },

  // MESSAGES
  async getMessages() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) return data;
      } catch (e) {
        console.warn('Supabase fetch messages failed', e);
      }
    }
    return getLocal(KEYS.MESSAGES, INITIAL_MESSAGES);
  },

  async sendMessage(message) {
    const messages = getLocal(KEYS.MESSAGES, INITIAL_MESSAGES);
    const newMessage = {
      ...message,
      id: 'msg-' + Date.now(),
      created_at: new Date().toISOString(),
      read: false
    };
    const updated = [newMessage, ...messages];
    setLocal(KEYS.MESSAGES, updated);

    // 1. Save to Supabase DB if configured
    if (isSupabaseConfigured()) {
      try {
        await supabase.from('messages').insert([
          {
            name: message.name,
            email: message.email,
            subject: message.subject,
            message: message.message
          }
        ]);
      } catch (e) {
        console.error('Supabase send message error:', e);
      }
    }

    // 2. Direct Email Dispatch to poovarasanm8870@gmail.com via Web3Forms API
    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'a1b2c3d4-demo-key';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          to: 'poovarasanm8870@gmail.com',
          name: message.name,
          email: message.email,
          subject: message.subject || `New Portfolio Contact Message from ${message.name}`,
          message: `Name: ${message.name}\nEmail: ${message.email}\nSubject: ${message.subject || 'N/A'}\n\nMessage:\n${message.message}`
        })
      }).catch(err => console.warn('Web3Forms dispatch notice:', err));
    } catch (err) {
      console.warn('Email dispatch notice:', err);
    }

    return newMessage;
  },

  async markMessageRead(id) {
    const list = getLocal(KEYS.MESSAGES, INITIAL_MESSAGES);
    const updated = list.map((m) => (m.id === id ? { ...m, read: true } : m));
    setLocal(KEYS.MESSAGES, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('messages').update({ read: true }).eq('id', id);
      } catch (e) {
        console.error('Supabase mark message read error:', e);
      }
    }
    return updated;
  },

  async deleteMessage(id) {
    const list = getLocal(KEYS.MESSAGES, INITIAL_MESSAGES);
    const updated = list.filter((m) => m.id !== id);
    setLocal(KEYS.MESSAGES, updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('messages').delete().eq('id', id);
      } catch (e) {
        console.error('Supabase delete message error:', e);
      }
    }
    return updated;
  },

  // IMAGE STORAGE UPLOAD (Supabase Bucket or Base64/DataURL fallback)
  async uploadImage(file, bucketName = 'project-images') {
    if (!file) return null;

    if (isSupabaseConfigured()) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from(bucketName)
          .upload(filePath, file);

        if (!uploadError) {
          const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
          return data.publicUrl;
        } else {
          console.warn('Supabase storage upload error:', uploadError);
        }
      } catch (e) {
        console.error('Upload image exception:', e);
      }
    }

    // Local Data URL Fallback
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
};
