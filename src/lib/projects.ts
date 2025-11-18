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
    title: 'Enterprise SaaS Platform',
    category: 'Full-Stack Development',
    description: 'Scalable multi-tenant SaaS platform serving 50K+ users. Built with Next.js, Node.js microservices, PostgreSQL, and Redis. Deployed on AWS with Kubernetes orchestration and CI/CD automation.',
    mainImage: '/images/test1.jpg',
    galleryImages: ['/images/test2.jpg', '/images/test3.jpg', '/images/test4.jpg'],
    link: 'https://enterprise-saas.com',
    gumroadLink: 'https://gumroad.com/your-portfolio-template-link',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Kubernetes', 'Docker'],
  },
  {
    title: 'E-Commerce Marketplace',
    category: 'Web Application',
    description: 'High-performance marketplace with real-time inventory, payment processing, and order management. Features React frontend, NestJS backend, MongoDB database, and Stripe integration.',
    mainImage: '/images/test5.jpg',
    galleryImages: ['/images/test6.jpg', '/images/test7.jpg', '/images/test8.jpg'],
    link: 'https://marketplace.example.com',
    gumroadLink: 'https://gumroad.com/your-product-link',
    techStack: ['React', 'NestJS', 'MongoDB', 'GraphQL', 'Docker', 'Cloudflare'],
  },
  {
    title: 'Real-Time Analytics Dashboard',
    category: 'Data Visualization',
    description: 'Enterprise analytics platform processing millions of events daily. Built with Vue.js, Python microservices, PostgreSQL, and Redis. Features real-time data streaming and interactive visualizations.',
    mainImage: '/images/test1.jpg',
    galleryImages: ['/images/test2.jpg', '/images/test3.jpg', '/images/test4.jpg'],
    link: 'https://analytics.example.com',
    techStack: ['Vue.js', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
  },
];