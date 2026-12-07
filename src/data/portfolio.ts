/**
 * Central portfolio data for Dammoju Harshini.
 * Every fact on the site comes from this file; the components only display it.
 *
 * RULES FOR THIS FILE
 * - Only add things that are true and that you can verify.
 * - `null` means "not provided yet". The website shows a dashed, clearly marked
 *   "add this" placeholder for every null field. Replace null with real text and
 *   the placeholder disappears.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Dammoju Harshini',
  displayName: 'Dammoju Harshini',
  /** Large title in the hero and opening sequence. */
  firstName: 'HARSHINI',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DAMMOJU ORIGINAL',
  role: 'AI/ML Student & Software Developer',
  tagline: ['AI / ML Student', 'Software Developer'],
  intro:
    'A third-year B.Tech student in Computer Science (AI & ML) who enjoys software development, AI/ML and building useful applications. Looking for internship and entry-level opportunities.',
  location: 'India',
  email: 'dammojuharshini11@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dammoju-harshini',
    github: 'https://github.com/Harshini778',
  },
  /**
   * TODO: add your photograph.
   * 1. Copy your photo into  public/assets/  (a PNG/WebP with a transparent background looks best
   *    with the cinematic hero; a normal photo also works).
   * 2. Set `src` below, e.g.  '/assets/portrait.webp'
   * While `src` is empty, a clearly marked silhouette placeholder is shown.
   */
  portrait: {
    src: '',
    srcSet: '',
    alt: 'Portrait of Dammoju Harshini',
  },
  interests: ['Software Development', 'AI / ML', 'Building useful applications'],
};

export const education = {
  college: 'Sri Indu Institute of Engineering and Technology',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'CSE — Artificial Intelligence and Machine Learning',
  year: 'Third Year',
};

export const experience = {
  company: 'Ecliptz Labs Private Limited',
  position: 'Full Stack Engineer Intern',
  duration: 'November 1, 2026 – February 1, 2027',
  department: 'Technology & Development',
  workMode: 'Primarily Remote',
  responsibilities: [
    'Full-stack application development',
    'Frontend and backend development',
    'API integration',
    'Database management',
    'Debugging, testing and application optimization',
    'Working with the Technology & Development team',
  ],
};

/** A string, or null when the information has not been provided yet. */
export type Field = string | null;

export type Project = {
  id: string;
  title: string;
  /** One-line summary shown on the card. */
  logline: Field;
  /** Longer description shown in the project overlay. */
  description: Field;
  problem: Field;
  users: Field;
  solution: Field;
  features: string[];
  /** Technologies — only add ones verified against the real implementation. */
  stack: string[];
  /** Honest current status, e.g. 'Concept', 'In development', 'Completed'. */
  status: Field;
  /** Extra note shown next to the status. */
  statusNote?: string;
  /** Full https:// link, or null. */
  github: Field;
  demo: Field;
  palette: Palette;
};

/*
 * What is verified so far
 * - GramBiz AI and Agri-Mocha: only the descriptions you wrote. Everything derived from them
 *   below is rephrased from those sentences and nothing else.
 * - SafeSathi and Bisnosis: only the project names are known. No description, repository,
 *   README or code was available, so every detail is null until you provide it.
 */

export const projects: Project[] = [
  {
    id: 'safesathi',
    title: 'SafeSathi',
    logline:
      'An AI-assisted scam awareness concept designed to help older adults recognize suspicious messages.',
    description:
      'SafeSathi is an elderly-focused scam awareness assistant that aims to make digital communication safer by helping users understand potentially fraudulent messages and identify warning signs.',
    problem:
      'Older adults may find it difficult to recognize online scams, suspicious messages, and misleading digital communication.',
    users:
      'Older adults and people who need support identifying suspicious messages.',
    solution:
      'A simple interface for submitting suspicious messages for analysis and receiving understandable safety guidance.',
    features: [
      'Scam-message analysis interface',
      'Elder-friendly safety assistance concept',
      'Backend analysis endpoint using /api/analyze',
      'AI integration through OpenRouter (requires API configuration)',
    ],
    stack: [
      'Node.js',
      'Express.js',
      'HTML',
      'CSS',
      'JavaScript',
      'OpenRouter',
    ],
    status: 'Prototype',
    statusNote:
      'The AI helper still requires API configuration before its analysis functionality can be fully demonstrated.',
    github:'https://github.com/Harshini778/safesathi',
    demo: null,
    palette: {
      from: '#24060b',
      via: '#6e0d1d',
      to: '#09070a',
      accent: '#ff3d5a',
    },
  },
  {
    id: 'bisnosis',
    title: 'Bisnosis',
    logline:
      'An AI-powered business advisory platform for smarter business planning and financial guidance.',
    description:
      'Bisnosis is a business advisory platform focused on supporting smarter business planning and financial guidance through a modern web application.',
    problem:
      'Planning a business and making financial decisions can be challenging without accessible tools and structured guidance.',
    users:
      'Aspiring entrepreneurs, business owners, and people exploring business planning.',
    solution:
      'A web-based business advisory platform designed to bring business planning and financial guidance into one experience.',
    features: [
      'Business advisory platform',
      'Business planning support',
      'Financial guidance focus',
      'Authentication infrastructure',
      'Modern responsive web interface',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Shadcn UI',
      'Convex',
      'Convex Auth',
      'Framer Motion',
      'Three.js',
    ],
    status: 'In development',
    github: 'https://github.com/Harshini778/Bisnosis',
    demo: null,
    palette: {
      from: '#1c1003',
      via: '#6b3c06',
      to: '#0a0806',
      accent: '#ffb547',
    },
  },
  {
    id: 'grambiz-ai',
    title: 'GramBiz AI',
    logline:
      'AI-driven business advisory and financial structuring for rural micro-entrepreneurs.',
    description:
      'GramBiz AI is a project developed for Smart India Hackathon 2026. It focuses on helping rural micro-entrepreneurs explore business feasibility, financial planning, local opportunities, and relevant government schemes.',
    problem:
      'Rural micro-entrepreneurs often face difficulties accessing business guidance, financial planning support, and information about government schemes relevant to their business ideas.',
    users:
      'Rural micro-entrepreneurs and aspiring small-business owners.',
    solution:
      'A hyper-local business advisory assistant that brings business feasibility exploration, financial guidance, and government scheme discovery into one platform.',
    features: [
      'Business feasibility exploration',
      'Financial planning support',
      'Government scheme discovery',
      'Hyper-local business advisory concept',
      'Conversational assistance interface',
    ],
    stack: [
      'React',
      'JavaScript',
    ],
    status: 'Prototype',
    statusNote:
      'Developed as a Smart India Hackathon 2026 project by Team HackCops. Team Lead.',
    github: 'https://github.com/Harshini778/mochaagri-grambiz',
    demo: 'https://grambiz-ai.ai.studio',
    palette: {
      from: '#04121f',
      via: '#0f4c6e',
      to: '#05080d',
      accent: '#4cc9ff',
    },
  },
  {
    id: 'agri-mocha',
    title: 'Agri-Mocha',
    logline:
      'An agriculture-focused application supporting informed crop-related decisions.',
    description:
      'Agri-Mocha is an agriculture-focused application that brings together soil information, NPK values, weather-related data, and crop insights to support agricultural decision-making.',
    problem:
      'Farmers need accessible information about soil conditions, weather, and crop performance to make better agricultural decisions.',
    users:
      'Farmers and people involved in agricultural planning.',
    solution:
      'An application that combines agricultural, soil, and weather-related information to provide crop-related insights, with support for regional languages.',
    features: [
      'Soil information and NPK data',
      'Weather-related insights',
      'Crop yield insights',
      'Regional language support',
      'Agricultural decision support',
    ],
    stack: [
      'TypeScript',
      'Tailwind CSS',
      'Java',
      'Node.js',
    ],
    status: 'Prototype',
    github: null,
    demo: 'https://agri-mocha.vercel.app/',
    palette: {
      from: '#03150f',
      via: '#0d5a40',
      to: '#050a08',
      accent: '#46e3a8',
    },
  },
];


export type Certification = {
  id: string;
  issuer: string;
  /** Exact certificate title, or null until you add it. */
  title: Field;
  /** 'Completed' only where you have confirmed it. null = not stated yet. */
  status: Field;
  /** Completion date, e.g. 'March 2026'. */
  date: Field;
  /** Credential / verification URL. */
  link: Field;
};

export const certifications: Certification[] = [
  { id: 'nasscom', issuer: 'NASSCOM', title: 'Exploratory Data Analysis', status: 'Completed', date: '23 August 2026', link: 'https://lnkd.in/p/dY4mavDP', },
  { id: 'google', issuer: 'Google', title: 'AI-Powered Performance Ads Certification', status: 'Completed', date: '23 August 2026', link: 'https://lnkd.in/p/dPSqVjyk', },
  { id: 'deloitte', issuer: 'Deloitte', title: 'Cyber Job Simulation', status: 'Completed', date: '23 August 2026', link: 'https://lnkd.in/p/d8jQ9izG',  },
  { id: 'ibm', issuer: 'IBM SkillsBuild', title: 'AI Level Up', status: 'Completed', date: '17 September 2026', link: 'https://lnkd.in/p/dbm3aR-a',},
];

export type Skill = { name: string; mono: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'React', mono: 'Re' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Storing & querying data',
    skills: [{ name: 'SQL', mono: 'Sq' }],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    subtitle: 'My degree specialisation',
    skills: [
      { name: 'Artificial Intelligence', mono: 'AI' },
      { name: 'Machine Learning', mono: 'ML' },
    ],
  },
];

/** Slides for the "▶ Play Intro" cinematic sequence. Built only from facts on this page. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · AI & ML',
    lines: [education.college, `${education.branch} · ${education.year}`],
  },
  {
    kicker: 'Skills',
    title: 'The toolkit',
    lines: ['Java, Python · HTML, CSS, JavaScript, React', 'SQL · Artificial Intelligence & Machine Learning'],
    chips: ['Java', 'Python', 'React', 'SQL'],
  },
  {
    kicker: 'Projects',
    title: 'Four Originals',
    lines: projects.map((p) => p.title),
  },
  {
    kicker: 'Credentials',
    title: 'Certified',
    lines: ['IBM SkillsBuild — AI Level Up (completed)', 'NASSCOM · Google · Deloitte'],
  },
  {
    kicker: 'Next episode',
    title: 'Open to opportunities',
    lines: ['Internships and entry-level software roles'],
  },
];

export type ProfileId = 'harshini' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'skills' | 'originals' | 'education' | 'experience' | 'certs';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'harshini',
    name: 'Harshini',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'skills', 'originals', 'education', 'experience', 'certs'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Education, credentials & skills first',
    color: '#4cc9ff',
    order: ['education', 'experience', 'certs', 'skills', 'originals', 'about'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'about', 'education', 'experience', 'certs'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story & projects first',
    color: '#ffb547',
    order: ['about', 'originals', 'skills', 'education', 'experience', 'certs'],
  },
];

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Who I am', palette: violet },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  education: { nav: 'Education', card: 'Education', meta: `${education.year} • B.Tech`, palette: amber },
  experience: { nav: 'Experience', card: 'Experience', meta: 'Full Stack Engineer Intern', palette: ocean },
  certs: { nav: 'Credentials', card: 'Certifications', meta: `${certifications.length} Credentials`, palette: jade },
};
