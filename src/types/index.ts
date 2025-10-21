/**
 * Core data models for the Reverse Bucket List app
 */

export interface Experience {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date string
  feeling: string;
  photo?: string; // base64 encoded image or URL
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ExperienceFormData {
  title: string;
  description: string;
  date: string;
  feeling: string;
  photo?: string;
  tags?: string[];
}

export type SortOption = 'date-desc' | 'date-asc' | 'created-desc' | 'created-asc';

export type FilterOption = 'all' | string; // 'all' or tag name
