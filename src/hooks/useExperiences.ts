import { useState, useEffect, useCallback } from 'react';
import type { Experience, ExperienceFormData, SortOption } from '../types';
import { saveExperiences, loadExperiences, generateId } from '../utils/storage';

export const useExperiences = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load experiences on mount
  useEffect(() => {
    try {
      const loaded = loadExperiences();
      setExperiences(loaded);
    } catch (error) {
      console.error('Failed to load experiences:', error);
      setExperiences([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save experiences whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveExperiences(experiences);
    }
  }, [experiences, isLoading]);

  const addExperience = useCallback((data: ExperienceFormData) => {
    const now = new Date().toISOString();
    const newExperience: Experience = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setExperiences((prev) => [newExperience, ...prev]);
    return newExperience;
  }, []);

  const updateExperience = useCallback((id: string, data: Partial<ExperienceFormData>) => {
    setExperiences((prev) =>
      prev.map((exp) =>
        exp.id === id
          ? { ...exp, ...data, updatedAt: new Date().toISOString() }
          : exp
      )
    );
  }, []);

  const deleteExperience = useCallback((id: string) => {
    setExperiences((prev) => prev.filter((exp) => exp.id !== id));
  }, []);

  const sortExperiences = useCallback((experiences: Experience[], sortBy: SortOption): Experience[] => {
    const sorted = [...experiences];
    switch (sortBy) {
      case 'date-desc':
        return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      case 'date-asc':
        return sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      case 'created-desc':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'created-asc':
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      default:
        return sorted;
    }
  }, []);

  const getAllTags = useCallback((): string[] => {
    const tagSet = new Set<string>();
    experiences.forEach((exp) => {
      exp.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [experiences]);

  return {
    experiences,
    isLoading,
    addExperience,
    updateExperience,
    deleteExperience,
    sortExperiences,
    getAllTags,
  };
};
