import React from 'react';
import { techIcons } from '../lib/techIcons';

interface TechIconProps {
  tech: string;
  size?: string;
}

export function TechIcon({ tech, size = 'w-5 h-5' }: TechIconProps) {
  const icon = techIcons[tech];

  if (!icon) {
    return null; // Or a default icon
  }

  return (
    <svg role="img" viewBox="0 0 24 24" className={size} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <title>{tech}</title>
      <path d={icon.path} />
    </svg>
  );
}