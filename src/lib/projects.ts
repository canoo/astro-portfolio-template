export interface Project {
  title: string;
  category: string;
  description: string;
  mainImage: string;
  galleryImages: string[];
  link?: string;
  gumroadLink?: string;
  techStack: string[];
}

export const projects: Project[] = [
  {
    title: 'DesignFlow UI Kit',
    category: 'UI/UX Design',
    description: 'Comprehensive design system with 200+ components. Built in Figma with auto-layout, variants, and design tokens. Includes light/dark modes and accessibility guidelines.',
    mainImage: '/images/test1.jpg',
    galleryImages: ['/images/test2.jpg', '/images/test3.jpg', '/images/test4.jpg'],
    link: 'https://figma.com/designflow',
    gumroadLink: 'https://gumroad.com/your-portfolio-template-link',
    techStack: ['Figma', 'Adobe XD', 'Sketch'],
  },
  {
    title: 'Brand Identity System',
    category: 'Branding',
    description: 'Complete brand identity including logo design, color palettes, typography, and brand guidelines. Created with Adobe Creative Suite and delivered as a comprehensive style guide.',
    mainImage: '/images/test5.jpg',
    galleryImages: ['/images/test6.jpg', '/images/test7.jpg', '/images/test8.jpg'],
    link: 'https://behance.net/brandidentity',
    gumroadLink: 'https://gumroad.com/your-product-link',
    techStack: ['Illustrator', 'Photoshop', 'InVision'],
  },
  {
    title: 'Mobile App Redesign',
    category: 'UI/UX Design',
    description: 'User-centered redesign of a fintech mobile app. Conducted user research, created wireframes and prototypes, and delivered pixel-perfect designs with interactive prototypes.',
    mainImage: '/images/test1.jpg',
    galleryImages: ['/images/test2.jpg', '/images/test3.jpg', '/images/test4.jpg'],
    link: 'https://dribbble.com/appredesign',
    techStack: ['Figma', 'Adobe XD', 'React', 'TypeScript'],
  },
];