import { Code2, Play, Trophy } from 'lucide-react'
import type { ContactTopic } from '../lib/contact'

export const navigation = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'video-editing', label: 'Video Editing', href: '#video-editing' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

export const heroStats = [
  { value: '5', label: 'Live Projects', icon: Code2 },
  { value: '70+', label: 'Client Videos', icon: Play },
  { value: '3', label: 'Experience Roles', icon: Trophy },
] as const

export type SocialPlatform = 'github' | 'linkedin' | 'youtube' | 'instagram' | 'x'

export const socialLinks: { label: string; platform: SocialPlatform; url: string }[] = [
  { label: 'GitHub', platform: 'github', url: 'https://github.com/vivekkumarmandal6452-commits' },
  { label: 'LinkedIn', platform: 'linkedin', url: 'https://www.linkedin.com/in/vivek-mandal-60b076321/' },
]

export const portfolio = {
  brand: 'VK',
  rolePrimary: 'Software Developer',
  roleSecondary: 'Video Editor',
  eyebrow: 'Turning Ideas into',
  headlineWhite: 'Digital',
  headlineBlue: 'Experiences.',
  resumePath: '/resume.pdf',
  projectsAnchor: '#projects',
  contactAnchor: '#contact',
  nextAnchor: '#about',
  tagline: 'Build Better Tomorrow',
  email: 'vivekkumarmandal778@gmail.com',
} as const

export const aboutData = {
  badge: 'About Me',
  titleWhite: 'Who',
  titleBlue: 'Am I?',
  subtitlePrefix: "I'm a",
  subtitleHighlightOne: 'Software Developer',
  subtitleHighlightTwo: 'Video Editor.',
  description:
    "I'm a Computer Science Engineering student focused on full stack web development, responsive interfaces, and practical digital content creation.",
  highlights: [
    'Full Stack Web Development',
    'Video Editing & Motion Graphics',
    'Problem Solving & Collaborative Development',
  ],
  extendedBio: [
    'I build responsive web applications, REST API integrations, database connected platforms, and authentication flows using modern JavaScript tools.',
    'Alongside development, I create polished video content with Adobe Premiere Pro and After Effects, bringing clear pacing and visual storytelling to client work.',
  ],
} as const

export interface SkillItem {
  id: string
  name: string
  category: 'Frontend' | 'Backend' | 'Editing' | 'Tools'
  color: string
  iconType: 'simple' | 'image'
  imageSrc?: string
}

export const primarySkills: SkillItem[] = [
  { id: 'react', name: 'React', category: 'Frontend', color: '#61DAFB', iconType: 'simple' },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', color: '#FFFFFF', iconType: 'simple' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', color: '#3178C6', iconType: 'simple' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', color: '#F7DF1E', iconType: 'simple' },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'Frontend', color: '#38BDF8', iconType: 'simple' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend', color: '#5FA04E', iconType: 'simple' },
  { id: 'express', name: 'Express.js', category: 'Backend', color: '#E2E8F0', iconType: 'simple' },
  { id: 'mongodb', name: 'MongoDB', category: 'Backend', color: '#47A248', iconType: 'simple' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Backend', color: '#6B9BD1', iconType: 'simple' },
  { id: 'supabase', name: 'Supabase', category: 'Backend', color: '#3FCF8E', iconType: 'simple' },
  { id: 'github', name: 'Git & GitHub', category: 'Tools', color: '#F8FAFC', iconType: 'simple' },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    category: 'Editing',
    color: '#9999FF',
    iconType: 'image',
    imageSrc: '/images/technologies/adobe-premiere-pro.svg',
  },
  {
    id: 'after-effects',
    name: 'After Effects',
    category: 'Editing',
    color: '#C084FC',
    iconType: 'image',
    imageSrc: '/images/technologies/adobe-after-effects.svg',
  },
  { id: 'photoshop', name: 'Photoshop', category: 'Editing', color: '#31A8FF', iconType: 'image', imageSrc: '/images/technologies/adobe-photoshop.svg' },
  { id: 'figma', name: 'Figma', category: 'Tools', color: '#F24E1E', iconType: 'simple' },
  { id: 'blender', name: 'Blender', category: 'Editing', color: '#EA7600', iconType: 'simple' },
]

export const extraSkills = [
  'C & C++', 'Java', 'SQL', 'REST APIs', 'React Router', 'Redux Toolkit', 'Axios', 'Context API',
  'JWT Authentication', 'Vite', 'MySQL', 'Bootstrap', 'Postman',
  'Color Grading', 'Sound Design', 'Motion Graphics', 'Responsive UI', 'Vercel Deployment',
] as const

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  image: string
  mobileImage?: string
  accent: string
  description: string
  features: string[]
  tech: string[]
  liveUrl: string
  repoUrl?: string
}

export const projectsData: ProjectItem[] = [
  {
    id: 'vidyapuri-welfare-society',
    title: 'Vidyapuri Welfare Society',
    subtitle: 'Sports Society Website, Member App & Admin Panel',
    image: '/images/projects/vidyapuri-welfare-society.webp',
    mobileImage: '/images/projects/vidyapuri-welfare-society-mobile.webp',
    accent: '#158a52',
    description: 'A live bilingual platform for a sports society in Lalgutuwa, Ranchi—combining a public website, installable member app, and a 15-page admin panel for day-to-day operations.',
    features: [
      'Online membership, QR-verified digital ID cards, profiles, schedules, and attendance for members and players',
      'Coach attendance workflows with correction history, plus events, posters, gallery, news, finance, documents, and reports in the admin panel',
      'Role-based access for 9 roles, protected at the PostgreSQL layer with row-level security and an audit trail',
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript 5', 'Tailwind CSS 4', 'Supabase', 'PostgreSQL', 'Cloudflare Workers', 'PWA', 'RLS'],
    liveUrl: 'https://www.vidyapurisportingclub.workers.dev/',
  },
  {
    id: 'sviet-cse',
    title: 'SVIET CSE Portal',
    subtitle: 'College Department Portal',
    image: '/images/projects/sviet-cse.webp',
    mobileImage: '/images/projects/sviet-cse-mobile.webp',
    accent: '#2563eb',
    description: 'A college department portal that brings notices, syllabus resources, academic information, and student login functionality into one responsive experience.',
    features: ['Department notices, syllabus, and academic resource sections', 'Student login and dashboard entry points', 'Responsive, accessible navigation for college users'],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'MongoDB', 'Next.js API Routes', 'Cookie Sessions', 'Fetch API'],
    liveUrl: 'https://svietcse.vercel.app/',
  },
  {
    id: 'farm-fusion',
    title: 'Farm Fusion',
    subtitle: 'Farmer to Company Marketplace',
    image: '/images/projects/farm-fusion.webp',
    mobileImage: '/images/projects/farm-fusion-mobile.webp',
    accent: '#22c55e',
    description: 'A responsive marketplace that connects farmers directly with companies for crop trading and clear product discovery.',
    features: ['Farmer to company crop trading workflow', 'Client side state management and protected user flows', 'Data rich, responsive marketplace interface'],
    tech: ['React.js', 'Tailwind CSS', 'Redux Toolkit', 'React Router', 'Axios', 'REST API', 'JWT Authentication', 'Recharts'],
    liveUrl: 'https://farm-fusion-jet.vercel.app/',
  },
  {
    id: 'ambition-academy',
    title: 'Ambition Academy',
    subtitle: 'Educational Platform',
    image: '/images/projects/ambition-academy.webp',
    accent: '#7c3aed',
    description: 'An educational platform for presenting learning programs, classes, and student-focused information in a modern, structured interface.',
    features: ['Learning content and program discovery pages', 'Student account and dashboard experience', 'Responsive client side routing and API integration'],
    tech: ['React', 'Vite', 'React Router', 'Axios', 'Supabase', 'REST API', 'JWT Authentication'],
    liveUrl: 'https://ambition-academy-murex.vercel.app/',
  },
  {
    id: 'cara-ecommerce',
    title: 'Cara Ecommerce',
    subtitle: 'Online Clothing Store',
    image: '/images/projects/cara-ecommerce.webp',
    accent: '#088178',
    description: 'A modern online clothing store with product browsing, shopping functionality, REST API integration, and authenticated user flows.',
    features: ['Product browsing, cart, and shopping workflows', 'Authenticated user session and profile flows', 'Responsive storefront built for desktop and mobile'],
    tech: ['React.js', 'Vite', 'React Router', 'Context API', 'Fetch API', 'REST API', 'JWT Authentication', 'Supabase PostgreSQL'],
    liveUrl: 'https://cara-ecommerce-platform-phi.vercel.app/',
  },
]

export interface ServiceItem {
  id: 'web' | 'video' | 'both'
  title: string
  description: string
  points: string[]
  action: string
  topic: ContactTopic
}

export const servicesData: ServiceItem[] = [
  {
    id: 'web', title: 'Websites & web apps', topic: 'Website or web app', action: 'Start a website',
    description: 'From a single landing page to a full platform with accounts and an admin panel.',
    points: ['Responsive on phone, tablet and desktop', 'Login, database and admin panel', 'Put live on your own link'],
  },
  {
    id: 'video', title: 'Video editing', topic: 'Video editing', action: 'Get a video edited',
    description: 'Reels, promos and real estate videos, cut to hold attention from the first second.',
    points: ['Captions and motion graphics', 'Color grading and sound design', 'Vertical reels and long-form'],
  },
  {
    id: 'both', title: 'Website + video', topic: 'Website + video', action: 'Plan both together',
    description: 'The site and the videos that bring people to it, made by one person in one style.',
    points: ['One look across site and reels', 'Video placed inside your website', 'A single point of contact'],
  },
]

export const videoEditingData = {
  badge: 'Video Editing',
  titleLineOne: 'Video Editing',
  titleLineTwo: 'Showreel',
  subtitle: 'Creative edits. Powerful storytelling.',
  stats: [{ value: '70+', label: 'Client Videos' }, { value: '4K', label: 'Color Graded Masters' }, { value: '60fps', label: 'Motion Graphics' }],
  capabilities: ['Cinematic Reels & YouTube Long Form Storytelling', 'Dynamic Motion Graphics & Kinetic Typography', 'Sound Design, Beat Syncing & Color Grading', 'High Retention Hooks & Smooth Speed Ramps'],
} as const

export const videoShowreel = [
  { id: '1PO6gnhSHSo1OiN5Xb6x3U6KSxK8c9CA5', title: 'Showreel 01', poster: '/images/reels/01.webp' },
  { id: '1aRUdLIu8UIeIVGMGQKXo8Ms2z6kYU-BF', title: 'Showreel 02', poster: '/images/reels/02.webp' },
  { id: '1XsClMy3q_0_mwTJjMCaoXwHht1avh5fW', title: 'Showreel 03', poster: '/images/reels/03.webp' },
  { id: '18a9nNrny0dX2fxsMRubWZe0yCFfNN7Hr', title: 'Showreel 04', poster: '/images/reels/04.webp' },
  { id: '11qIYuf3jyeUN1jhYcrEp1mNr3yYOHdg1', title: 'Showreel 05', poster: '/images/reels/05.webp' },
] as const

export const videoGalleryUrl = 'https://drive.google.com/drive/folders/1cE8BGG3kSP-QE1wIJxiSl2JaJNZiWRRx?usp=sharing'

export interface JourneyItem {
  id: string
  role: string
  period: string
  summary: string
  highlights: string[]
}

export const journeyData: JourneyItem[] = [
  {
    id: 'web-development-intern', role: 'Web Development Intern', period: 'Internship',
    summary: 'Contributed to website development, responsive UI implementation, and frontend and backend integration.',
    highlights: ['Implemented responsive web interfaces', 'Supported frontend and backend integration', 'Built practical web development experience'],
  },
  {
    id: 'video-editing-intern', role: 'Video Editing Intern', period: 'Internship',
    summary: 'Gained hands on experience in video editing, post production, and creating digital content.',
    highlights: ['Edited digital content for varied formats', 'Worked across video editing and post production', 'Developed a foundation in visual storytelling'],
  },
  {
    id: 'freelance-video-editor', role: 'Freelance Video Editor', period: 'Client Projects',
    summary: 'Created 70+ client videos, including real estate and promotional content.',
    highlights: ['Delivered content for client requirements', 'Edited real estate and promotional videos', 'Completed 70+ client video projects'],
  },
]

export const contactChannels = [
  { id: 'email', label: 'Email', value: 'vivekkumarmandal778@gmail.com', href: 'mailto:vivekkumarmandal778@gmail.com' },
  { id: 'github', label: 'GitHub', value: 'View repositories', href: 'https://github.com/vivekkumarmandal6452-commits' },
  { id: 'linkedin', label: 'LinkedIn', value: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/vivek-mandal-60b076321/' },
] as const
