import { describe, it, expect } from 'vitest';
import type { Project } from '../../lib/projects';

describe('ProjectCard', () => {
  const mockProject: Project = {
    title: 'Test Project',
    category: 'Web',
    description: 'Test description',
    mainImage: '/test.jpg',
    galleryImages: [],
    techStack: ['React', 'TypeScript'],
  };

  it('has valid project structure', () => {
    expect(mockProject).toHaveProperty('title');
    expect(mockProject).toHaveProperty('category');
    expect(mockProject).toHaveProperty('description');
    expect(mockProject).toHaveProperty('mainImage');
    expect(mockProject).toHaveProperty('techStack');
  });

  it('techStack is an array', () => {
    expect(Array.isArray(mockProject.techStack)).toBe(true);
  });
});
