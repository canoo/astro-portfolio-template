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
    title: 'codelogiic.com',
    category: 'Portfolio',
    description: 'Personal portfolio built with Astro 5, React 19, and Tailwind CSS v4. Features animated components, theme switching, and shader backgrounds.',
    mainImage: '/images/test1.jpg',
    galleryImages: ['/images/test2.jpg', '/images/test3.jpg', '/images/test4.jpg'],
    link: 'https://codelogiic.com',
    gumroadLink: 'https://gumroad.com/your-portfolio-template-link',
    techStack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'La Dulce Barra',
    category: 'Web Development',
    description: 'Modern static site with island architecture. Built with Astro 4, TypeScript strict mode, and deployed on Cloudflare Pages with SSR support. Features production-ready animations with Framer Motion and mobile-first responsive design.',
    mainImage: '/images/test5.jpg',
    galleryImages: ['/images/test6.jpg', '/images/test7.jpg', '/images/test8.jpg'],
    link: 'https://www.ladulcebarra.com.mx',
    gumroadLink: 'https://gumroad.com/your-product-link',
    techStack: ['Astro', 'TypeScript', 'Cloudflare', 'Tailwind CSS', 'React'],
  },
];