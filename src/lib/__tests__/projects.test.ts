import { describe, it, expect } from 'vitest';
import { projects } from '../projects';

describe('projects', () => {
  it('is an array', () => {
    expect(Array.isArray(projects)).toBe(true);
  });

  it('contains valid project objects', () => {
    projects.forEach(project => {
      expect(project).toHaveProperty('title');
      expect(project).toHaveProperty('category');
      expect(project).toHaveProperty('description');
      expect(project).toHaveProperty('mainImage');
      expect(project).toHaveProperty('techStack');
    });
  });
});
