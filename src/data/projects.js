import project6Image from '../assets/project-6-image.webp';
import project2Image from '../assets/project-2-image.webp';
import project5Image from '../assets/project-5-image.webp';
import project7Image from '../assets/project-7-image.webp';
import project8Image from '../assets/project-8-image.webp';

export const projects = [
  {
    title: 'Legal Matter Tracker',
    featured: true,
    description:
      'Fullstack web app for managing legal matters and time entries, with AI-generated summaries of the time entries. NestJS API with PostgreSQL (TypeORM) and JWT authentication, React and Redux Toolkit frontend built with Vite, Docker Compose and Nginx. Summaries use Google Gemini, and tests are written with Jest (unit/E2E) and Vitest with MSW.',
    link: 'https://github.com/teppolap/legal-matter-tracker',
    image: project8Image,
    technologies: [
      'NestJS',
      'TypeScript',
      'React',
      'Redux Toolkit',
      'PostgreSQL',
      'Docker',
      'Nginx',
      'TypeORM',
      'JWT',
      'Gemini API',
      'Vite',
      'Jest',
      'Vitest',
      'MSW',
    ],
  },
  {
    title: 'ChatApp',
    featured: true,
    description: 'Real-time chat app with messaging, image sharing and notifications. Built with React and Node.js, using Socket.io for real-time communication, MongoDB for storage with bcrypt password hashing, and Cloudinary for images.',
    link: 'https://github.com/teppolap/chatapp',
    image: project6Image,
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express', 'JWT', 'Cloudinary', 'Vite', 'Zustand', 'TailwindCSS'],
  },
  {
    title: 'E-Commerce Site | Topshelf Market',
    description: 'Built a E-Commerce Site with features secure authentication with NextAuth.js, dynamic product management using Next.js and Sanity CMS, a Redux-powered shopping cart, custom APIs for checkout, responsive design with Tailwind CSS and webhook support with Stripe for handling external events like payment confirmations.',
    link: 'https://top-shelf-market.vercel.app/',
    image: project7Image,
    technologies: ['NextJS', 'Typescript', 'Redux', 'TailwindCSS', 'Sanity CMS', 'Stripe', 'NextAuth.js'],
  },
  {
    title: 'NextJS Auth App',
    description: 'The front-end of the application is built with Next.js and TailwindCSS and uses Clerk for user authentication. Backend is powered by MongoDB and Mongoose for elegant MongoDB object modeling in Node.js.',
    link: 'https://github.com/teppolap/next-auth-app',
    image: project2Image,
    technologies: ['NextJS', 'JavaScript', 'Node.js', 'Mongoose', 'Express', 'MongoDB', 'Clerk', 'TailwindCSS'],
  },
  {
    title: 'My Web Portfolio',
    description: 'Source code for my newest portfolio',
    link: 'https://github.com/teppolap/my-portfolioV2',
    image: project5Image, 
    technologies: ['React', 'JavaScript', 'TailwindCSS'],
  },
];

// Shown on the home page
export const featuredProjects = projects.filter((project) => project.featured);
