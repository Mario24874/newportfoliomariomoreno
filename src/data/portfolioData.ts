import { NavItem, SkillCategory, Project } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { name: 'About', href: '#about', key: 'about' },
  { name: 'Skills', href: '#skills', key: 'skills' },
  { name: 'Projects', href: '#projects', key: 'projects' },
  { name: 'AI Demos', href: '#demos', key: 'demos' },
  { name: 'Mobile Apps', href: '#mobile-apps', key: 'apps' },
  { name: 'Store', href: '#store', key: 'store' },
  { name: 'Contact', href: '#contact', key: 'contact' },
];

// 💪 SKILLS SECTION - Easy to customize
// You can add, remove, or modify skill categories and individual skills
// Simply edit the arrays below to match your expertise

export const getSkillCategories = (t: any) => [
  {
    title: t.skills.categories.programmingLanguages,
    skills: [
      { name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }, { name: 'TypeScript' },
      { name: 'Java' }, { name: 'Python' }, { name: 'C' }, { name: 'C++' },
      { name: 'C#' }, { name: 'PHP' }, { name: 'SQL' },
    ],
  },
  {
    title: t.skills.categories.frameworks,
    skills: [
      { name: 'React.JS' }, { name: 'Angular.JS' }, { name: 'Vue.JS' }, 
      { name: 'Node.js (Express.JS)' }, { name: 'Spring Boot (Java)' }, { name: 'Django REST (Python)' }, 
      { name: 'Flask (Python)' }, { name: 'Web2py (Python)' }, { name: 'Symfony (PHP)' }, { name: 'Laravel (PHP)' },
      { name: 'ASP.NET Core' }, { name: 'ADO.NET' }, { name: 'Ruby on Rails' }, { name: 'Sinatra (Ruby)'},
      { name: 'Slim (PHP)' }, { name: 'Nancy (.NET)'}, { name: 'Play Framework (Java)'}
    ],
  },
  {
    title: t.skills.categories.devOps,
    skills: [
      { name: 'Software Management & IDEs' }, { name: 'Web Development' }, { name: 'Multiplatform Mobile Apps' },
      { name: 'Version Control (Git)' }, { name: 'Container Management (Docker)' },
      { name: 'Orchestration (Kubernetes)' }, { name: 'Server Management' }, { name: 'Database Management' },
      { name: 'Cloud Services (AWS, Azure, GCP)' },
    ],
  },
  {
    title: t.skills.categories.aiAutomation,
    skills: [
      { name: 'n8n' }, { name: 'Flowise' }, { name: 'Make (Integromat)' }, { name: 'Conversational Agents' },
      { name: 'Chatbots' }, { name: 'Virtual Assistants' }, { name: 'AI Integration' }
    ],
  },
  {
    title: t.skills.categories.business,
    skills: [
      { name: 'SEO (Search Engine Optimization)' }, { name: 'ERP (Enterprise Resource Planning)' },
      { name: 'Social Media Management' },
    ],
  },
  {
    title: t.skills.categories.soft,
    skills: [
      { name: 'Problem Solving' }, { name: 'Teamwork & Collaboration' }, { name: 'Human Resources Management' },
      { name: 'Occupational Risk Prevention' }, { name: 'Agile Methodologies (Scrum, Kanban)' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }, { name: 'TypeScript' },
      { name: 'Java' }, { name: 'Python' }, { name: 'C' }, { name: 'C++' },
      { name: 'C#' }, { name: 'PHP' }, { name: 'SQL' },
    ],
  },
  {
    title: 'APIs & Frameworks',
    skills: [
      { name: 'React.JS' }, { name: 'Angular.JS' }, { name: 'Vue.JS' }, 
      { name: 'Node.js (Express.JS)' }, { name: 'Spring Boot (Java)' }, { name: 'Django REST (Python)' }, 
      { name: 'Flask (Python)' }, { name: 'Web2py (Python)' }, { name: 'Symfony (PHP)' }, { name: 'Laravel (PHP)' },
      { name: 'ASP.NET Core' }, { name: 'ADO.NET' }, { name: 'Ruby on Rails' }, { name: 'Sinatra (Ruby)'},
      { name: 'Slim (PHP)' }, { name: 'Nancy (.NET)'}, { name: 'Play Framework (Java)'}
    ],
  },
  {
    title: 'Development & Operations',
    skills: [
      { name: 'Software Management & IDEs' }, { name: 'Web Development' }, { name: 'Multiplatform Mobile Apps' },
      { name: 'Version Control (Git)' }, { name: 'Container Management (Docker)' },
      { name: 'Orchestration (Kubernetes)' }, { name: 'Server Management' }, { name: 'Database Management' },
      { name: 'Cloud Services (AWS, Azure, GCP)' },
    ],
  },
  {
    title: 'Automation & AI',
    skills: [
      { name: 'n8n' }, { name: 'Flowise' }, { name: 'Make (Integromat)' }, { name: 'Conversational Agents' },
      { name: 'Chatbots' }, { name: 'Virtual Assistants' }, { name: 'AI Integration' }
    ],
  },
  {
    title: 'Business & Marketing',
    skills: [
      { name: 'SEO (Search Engine Optimization)' }, { name: 'ERP (Enterprise Resource Planning)' },
      { name: 'Social Media Management' },
    ],
  },
  {
    title: 'Soft & Organizational Skills',
    skills: [
      { name: 'Problem Solving' }, { name: 'Teamwork & Collaboration' }, { name: 'Human Resources Management' },
      { name: 'Occupational Risk Prevention' }, { name: 'Agile Methodologies (Scrum, Kanban)' },
    ],
  },
];

export const getLanguageSkills = (t: any) => ({
  title: t.skills.categories.languages,
  skills: [
    { name: 'Spanish (Native)' },
    { name: 'English (Intermediate)' },
    { name: 'Italian (Intermediate)' },
  ],
});

export const LANGUAGE_SKILLS: SkillCategory = {
  title: 'Language Proficiency',
  skills: [
    { name: 'Spanish (Native)' },
    { name: 'English (Intermediate)' },
    { name: 'Italian (Intermediate)' },
  ],
};

// 💼 PROJECTS SECTION - Easy to update and replace
// To add a new project, copy the template below and fill in your information
// To remove a project, delete the entire object from the array
// To change project order, simply reorder the objects in the array

export const getProjects = (t: any) => [
  {
    id: 'playest',
    title: t.projects.list.playest.title,
    description: t.projects.list.playest.description,
    technologies: ['Next.js', 'TypeScript', 'Clerk', 'Supabase', 'Stripe', 'Docker'],
    imageUrl: '/images/logo-playest.png',
    liveUrl: 'https://playest.work',
  },
  {
    id: 'playestOdoo',
    title: t.projects.list.playestOdoo.title,
    description: t.projects.list.playestOdoo.description,
    technologies: ['Odoo 18', 'Python', 'XML', 'PostgreSQL', 'Chrome Extension (MV3)', 'Docker'],
    imageUrl: '/images/logo-playest-odoo.png',
    liveUrl: 'https://chromewebstore.google.com/detail/playest-%E2%86%92-odoo/lihekfekiongfaihpebgcdjojadiffbi',
    repoUrl: 'https://github.com/Mario24874/playest-odoo',
  },
  {
    id: 'italianto',
    title: t.projects.list.italianto.title,
    description: t.projects.list.italianto.description,
    technologies: ['React', 'Node.js', 'TypeScript', 'Python (for AI)', 'n8n', 'PostgreSQL', 'Docker'],
    imageUrl: '/images/logo_Italianto.png',
    liveUrl: 'https://italianto.com',
  },
  {
    id: 'antyquim',
    title: t.projects.list.antyquim.title,
    description: t.projects.list.antyquim.description,
    technologies: ['Vue.js', 'Symfony (PHP)', 'MySQL', 'Stripe API', 'Tailwind CSS'],
    imageUrl: '/images/LogoAntyquimRSF.png',
    liveUrl: 'https://antyquim.netlify.app/',
  },
  {
    id: 'urbanDrive',
    title: t.projects.list.urbanDrive.title,
    description: t.projects.list.urbanDrive.description,
    technologies: ['React', 'TypeScript', 'Firebase', 'Mapbox', 'Capacitor', 'Stripe', 'Node.js (Express)', 'Vitest'],
    imageUrl: '/images/UrbanDrive.png',
    liveUrl: 'https://urbandrive.cloud/',
  },
  {
    id: 'eduManager',
    title: t.projects.list.eduManager.title,
    description: t.projects.list.eduManager.description,
    technologies: ['Angular', 'Spring Boot (Java)', 'AWS (S3, Redshift)', 'D3.js', 'REST APIs'],
    imageUrl: '/images/LogoEduManager.jpeg',
  },
  {
    id: 'blogIT',
    title: t.projects.list.blogIT.title,
    description: t.projects.list.blogIT.description,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vite', 'EmailJS', 'Netlify'],
    imageUrl: '/images/BlogIT.jpeg',
    liveUrl: 'https://blog-itech.netlify.app/',
  },
  {
    id: 'nextCodeSolutions',
    title: t.projects.list.nextCodeSolutions.title,
    description: t.projects.list.nextCodeSolutions.description,
    technologies: ['React', 'Node.js', 'TypeScript', 'Python (for AI)', 'n8n', 'PostgreSQL', 'Docker'],
    imageUrl: '/images/NextCodeSolutions.jpeg',
    liveUrl: 'https://nextcodesolutions.netlify.app/',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'proj1',
    title: 'Italianto',
    description: 'We developed a complete platform for learning Italian language and culture, with tutorials, exercises, online classes and AI tutors.',
    technologies: ['React', 'Node.js', 'TypeScript', 'Python (for AI)', 'n8n', 'PostgreSQL', 'Docker'],
    imageUrl: '/images/logo_Italianto.png',
    liveUrl: 'https://italianto.com/',
    repoUrl: '#',
  },
  {
    id: 'proj2',
    title: 'Antyquim',
    description: 'Built a scalable e-commerce website with features like product listings, shopping cart, user authentication, and payment gateway integration. Focused on SEO optimization and responsive design.',
    technologies: ['Vue.js', 'Symfony (PHP)', 'MySQL', 'Stripe API', 'Tailwind CSS'],
    imageUrl: '/images/LogoAntyquimRSF.png',
    liveUrl: '#',
  },
  {
    id: 'proj3',
    title: 'UrbanDrive',
    description: 'Created a cross-platform mobile application for enterprise task management using React Native. Features include real-time collaboration, notifications, and offline capabilities.',
    technologies: ['React', 'Firebase', 'TypeScript', 'Jest'],
    imageUrl: '/images/UrbanDrive.png',
    liveUrl: 'https://urbandrive-1082b.web.app/',
    repoUrl: '#',
  },
  {
    id: 'proj4',
    title: 'EduManager',
    description: 'Designed and implemented a web-based dashboard for visualizing and analyzing large datasets, leveraging cloud services for processing and storage. Used D3.js for complex visualizations.',
    technologies: ['Angular', 'Spring Boot (Java)', 'AWS (S3, Redshift)', 'D3.js', 'REST APIs'],
    imageUrl: '/images/LogoEduManager.jpeg',
    liveUrl: '#',
  },
  {
    id: 'proj5',
    title: 'BlogIT',
    description: 'Modern blog platform with AI-powered content generation and automatic SEO optimization.',
    technologies: ['React', 'Node.js', 'TypeScript', 'Python (for AI)', 'n8n', 'PostgreSQL', 'Docker'],
    imageUrl: '/images/BlogIT.jpeg',
    liveUrl: 'https://blog-itech.netlify.app/',
    repoUrl: '#',
  },
  {
    id: 'proj6',
    title: 'Next Code Solutions',
    description: 'Professional development agency website showcasing modern web technologies and client solutions.',
    technologies: ['React', 'Node.js', 'TypeScript', 'Python (for AI)', 'n8n', 'PostgreSQL', 'Docker'],
    imageUrl: '/images/NextCodeSolutions.jpeg',
    liveUrl: 'https://nextcodesolutions.netlify.app/',
    repoUrl: '#',
  },
];

// 🔧 EASY CONFIGURATION - Update these values to customize your portfolio
// Simply replace the placeholder values with your actual information

export const YOUR_NAME = "Mario Moreno";
export const YOUR_TITLE = "AI Developer & Innovation Engineer";
export const YOUR_WHATSAPP_NUMBER = "+584145364657"; // Número actualizado
export const YOUR_EMAIL = "marioivanmorenopineda@gmail.com"; // Email corregido
export const YOUR_LINKEDIN_URL = "https://www.linkedin.com/in/mario-moreno-9916043b"; // Update with real LinkedIn
export const YOUR_GITHUB_URL = "https://github.com/Mario24874"; // Update with real GitHub

// Additional profile information
export const YOUR_DESCRIPTION = "Specialist in creating modern web applications, automation, and AI solutions that generate real impact.";
export const YOUR_LOCATION = "Remote / Global";
export const YOUR_PHONE = "+5804126504208";