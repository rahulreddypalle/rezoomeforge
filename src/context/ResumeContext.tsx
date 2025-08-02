import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Resume, PersonalInfo, Experience, Education, Skill } from '../types';
import { useAuth } from './AuthContext';

interface ResumeContextType {
  resumes: Resume[];
  currentResume: Resume | null;
  createResume: (title: string) => Resume;
  updateResume: (resume: Resume) => void;
  deleteResume: (id: string) => void;
  setCurrentResume: (resume: Resume | null) => void;
  updatePersonalInfo: (personalInfo: PersonalInfo) => void;
  addExperience: (experience: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;
  addEducation: (education: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  deleteEducation: (id: string) => void;
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

interface ResumeProviderProps {
  children: ReactNode;
}

export const ResumeProvider: React.FC<ResumeProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);

  useEffect(() => {
    if (user) {
      const userResumes = JSON.parse(localStorage.getItem(`rezoome_resumes_${user.id}`) || '[]');
      setResumes(userResumes);
    } else {
      setResumes([]);
      setCurrentResume(null);
    }
  }, [user]);

  const saveResumes = (updatedResumes: Resume[]) => {
    if (user) {
      localStorage.setItem(`rezoome_resumes_${user.id}`, JSON.stringify(updatedResumes));
      setResumes(updatedResumes);
    }
  };

  const createResume = (title: string): Resume => {
    if (!user) throw new Error('User not authenticated');

    const newResume: Resume = {
      id: Date.now().toString(),
      userId: user.id,
      title,
      personalInfo: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: '',
        location: '',
        website: '',
        linkedin: '',
        github: '',
        summary: '',
      },
      experience: [],
      education: [],
      skills: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedResumes = [...resumes, newResume];
    saveResumes(updatedResumes);
    setCurrentResume(newResume);
    return newResume;
  };

  const updateResume = (resume: Resume) => {
    const updatedResume = { ...resume, updatedAt: new Date().toISOString() };
    const updatedResumes = resumes.map(r => r.id === resume.id ? updatedResume : r);
    saveResumes(updatedResumes);
    if (currentResume && currentResume.id === resume.id) {
      setCurrentResume(updatedResume);
    }
  };

  const deleteResume = (id: string) => {
    const updatedResumes = resumes.filter(r => r.id !== id);
    saveResumes(updatedResumes);
    if (currentResume && currentResume.id === id) {
      setCurrentResume(null);
    }
  };

  const updatePersonalInfo = (personalInfo: PersonalInfo) => {
    if (!currentResume) return;
    const updatedResume = { ...currentResume, personalInfo };
    updateResume(updatedResume);
  };

  const addExperience = (experience: Omit<Experience, 'id'>) => {
    if (!currentResume) return;
    const newExperience: Experience = { ...experience, id: Date.now().toString() };
    const updatedResume = {
      ...currentResume,
      experience: [...currentResume.experience, newExperience],
    };
    updateResume(updatedResume);
  };

  const updateExperience = (id: string, experience: Partial<Experience>) => {
    if (!currentResume) return;
    const updatedExperience = currentResume.experience.map(exp =>
      exp.id === id ? { ...exp, ...experience } : exp
    );
    const updatedResume = { ...currentResume, experience: updatedExperience };
    updateResume(updatedResume);
  };

  const deleteExperience = (id: string) => {
    if (!currentResume) return;
    const updatedExperience = currentResume.experience.filter(exp => exp.id !== id);
    const updatedResume = { ...currentResume, experience: updatedExperience };
    updateResume(updatedResume);
  };

  const addEducation = (education: Omit<Education, 'id'>) => {
    if (!currentResume) return;
    const newEducation: Education = { ...education, id: Date.now().toString() };
    const updatedResume = {
      ...currentResume,
      education: [...currentResume.education, newEducation],
    };
    updateResume(updatedResume);
  };

  const updateEducation = (id: string, education: Partial<Education>) => {
    if (!currentResume) return;
    const updatedEducation = currentResume.education.map(edu =>
      edu.id === id ? { ...edu, ...education } : edu
    );
    const updatedResume = { ...currentResume, education: updatedEducation };
    updateResume(updatedResume);
  };

  const deleteEducation = (id: string) => {
    if (!currentResume) return;
    const updatedEducation = currentResume.education.filter(edu => edu.id !== id);
    const updatedResume = { ...currentResume, education: updatedEducation };
    updateResume(updatedResume);
  };

  const addSkill = (skill: Omit<Skill, 'id'>) => {
    if (!currentResume) return;
    const newSkill: Skill = { ...skill, id: Date.now().toString() };
    const updatedResume = {
      ...currentResume,
      skills: [...currentResume.skills, newSkill],
    };
    updateResume(updatedResume);
  };

  const updateSkill = (id: string, skill: Partial<Skill>) => {
    if (!currentResume) return;
    const updatedSkills = currentResume.skills.map(s =>
      s.id === id ? { ...s, ...skill } : s
    );
    const updatedResume = { ...currentResume, skills: updatedSkills };
    updateResume(updatedResume);
  };

  const deleteSkill = (id: string) => {
    if (!currentResume) return;
    const updatedSkills = currentResume.skills.filter(s => s.id !== id);
    const updatedResume = { ...currentResume, skills: updatedSkills };
    updateResume(updatedResume);
  };

  const value: ResumeContextType = {
    resumes,
    currentResume,
    createResume,
    updateResume,
    deleteResume,
    setCurrentResume,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    deleteExperience,
    addEducation,
    updateEducation,
    deleteEducation,
    addSkill,
    updateSkill,
    deleteSkill,
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};