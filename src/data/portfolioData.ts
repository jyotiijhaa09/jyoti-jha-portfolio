export interface CoordinateStat {
  id: string;
  displayValue: string;
  numericValue?: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
  accent: 'purple' | 'gold' | 'silver';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  meta: string;
  isCurrent?: boolean;
  description: string;
  skills: string[];
  link?: { label: string; url: string };
}

export type ProjectCategory =
  | 'All'
  | 'AI & Full-Stack'
  | 'Data & Analytics'
  | 'Blockchain & Security'
  | 'Web Apps';

export interface ProjectItem {
  id: string;
  title: string;
  yearOrTag: string;
  context: string;
  badge?: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  problemSolved: string;
  contribution: string;
  technologies: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  accentTone: 'purple' | 'gold' | 'silver';
}

export interface SkillCluster {
  id: 'languages' | 'analytics' | 'development' | 'concepts';
  code: string;
  title: string;
  subtitle: string;
  accentColor: string;
  nodes: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  tag: string;
  title: string;
  issuer: string;
  details: string;
}

export interface AchievementItem {
  id: string;
  date: string;
  title: string;
  context: string;
  highlight?: string;
}

export const PROFILE = {
  name: 'Jyoti Jha',
  eyebrow: 'CSE (DATA SCIENCE) · AI INTERN · NAVI MUMBAI',
  roleLine: 'CSE (Data Science) Student | AI Intern | Aspiring Data Analyst',
  tagline: "Numbers are everywhere. I'm interested in the stories behind them.",
  heroSummary:
    "I'm a third-year Computer Science (Data Science) student building toward a career in data analytics. I work in Python, SQL and Java, and I'm currently an AI Intern at The Entrepreneurship Network.",
  location: 'Navi Mumbai, Maharashtra, India',
  email: 'jyotiijhaa09@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jyoti-jha-a72153381/',
  github: 'https://github.com/jyotiijhaa09',
  heroPhoto: '/images/jyoti-hero.png',
  aboutPhoto: '/images/jyoti-about.jpg',
  purpleBlackHole: '/images/purple-black-hole.jpg',
  goldenBlackHole: '/images/golden-black-hole.jpg',
} as const;

export const NAV_ITEMS = [
  { id: 'hero', code: '01', label: 'Portal' },
  { id: 'coordinates', code: '02', label: 'Coordinates' },
  { id: 'about', code: '03', label: 'About' },
  { id: 'experience', code: '04', label: 'Experience' },
  { id: 'projects', code: '05', label: 'Projects' },
  { id: 'skills', code: '06', label: 'Skills' },
  { id: 'credentials', code: '07', label: 'Credentials' },
  { id: 'contact', code: '08', label: 'Contact' },
] as const;

export const COORDINATES: CoordinateStat[] = [
  {
    id: 'cgpa',
    displayValue: '8.13',
    numericValue: 8.13,
    decimals: 2,
    label: 'CGPA, B.E. Data Science',
    detail: 'MGM College of Engineering & Technology (2024–2028)',
    accent: 'purple',
  },
  {
    id: 'diploma',
    displayValue: '96%',
    numericValue: 96,
    decimals: 0,
    suffix: '%',
    label: 'Advance Diploma in Software Programming',
    detail: 'Disha Computer Institute · Credential ID 43148',
    accent: 'gold',
  },
  {
    id: 'sih',
    displayValue: 'Top 10',
    label: 'Smart India Hackathon 2026',
    detail: 'Internal Round · MGMCET Team',
    accent: 'silver',
  },
  {
    id: 'poster',
    displayValue: '1st Rank',
    label: 'Poster Presentation',
    detail: 'Mangalam 2025 · MGMCET',
    accent: 'purple',
  },
];

export const ABOUT_CONTENT = {
  storyParagraphs: [
    'I study Computer Science and Engineering (Data Science) at MGM College of Engineering & Technology in Navi Mumbai, with an 8.13 CGPA. Alongside my degree I completed an Advance Diploma in Software Programming at Disha Computer Institute, covering Python, Java, C and C++, and finished with 96%.',
    'I learn by building. SQL and data analytics are my current focus, and I practise through projects and small dashboards. I like turning a concept into something that works, and seeing how data can help solve a real problem.',
    "On campus I'm on the event team of E-Cell and Documentation Co-Head of the Training & Placement Cell.",
  ],
  aspirations: [
    {
      title: 'Become a Data Analyst',
      description:
        "This is my main goal. I'm building toward it with SQL, Python, Excel and Power BI, and I practise on real datasets and dashboards.",
    },
    {
      title: 'Explore AI Widely',
      description:
        "I want to try as much of AI as I can. I'm doing that through my AI internship, a Gen AI and Agentic AI course, and projects that put AI into working products.",
    },
  ],
  drivesMe:
    "Numbers are everywhere, and I'm inspired by the stories they hold: what is working, what isn't, and what to do next. I'm equally driven by building, taking a concept and turning it into something people can open and use, from a first Power BI dashboard to apps deployed on Vercel and Render. Winning first rank in a poster presentation and working with campus teams has shown me that ideas land when they are explained clearly. AI is the next thing I want to explore, and I'm still learning, still experimenting and just getting started.",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ten-ai-intern',
    role: 'AI Intern',
    organization: 'The Entrepreneurship Network',
    period: '17 Nov 2026 – 15 Feb 2027',
    meta: 'Remote · 3 months',
    isCurrent: true,
    description:
      'I complete weekly tasks in artificial intelligence, work with an assigned coordinator, and keep my notebooks on GitHub. My first task was building this portfolio.',
    skills: ['Artificial Intelligence', 'Python', 'Jupyter'],
    link: {
      label: 'ai-internship-tasks',
      url: 'https://github.com/jyotiijhaa09/ai-internship-tasks',
    },
  },
  {
    id: 'ecell-core',
    role: 'Core Member, Event Team',
    organization: 'E-Cell, MGM College of Engineering & Technology',
    period: 'Aug 2026 – Present',
    meta: 'On campus · Part-time',
    isCurrent: true,
    description:
      'I plan and run entrepreneurship events, workshops and competitions.',
    skills: ['Event management', 'Event planning'],
  },
  {
    id: 'tnp-doc',
    role: 'Documentation Co-Head',
    organization: 'Training & Placement Cell, MGMCET',
    period: 'On campus',
    meta: 'Campus Leadership',
    isCurrent: true,
    description: 'I co-lead documentation for the cell.',
    skills: ['Documentation', 'Team coordination'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Full-Stack',
  'Data & Analytics',
  'Blockchain & Security',
  'Web Apps',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sih-smart-education',
    title: 'SIH Smart Education',
    yearOrTag: '2026',
    context: 'Smart India Hackathon · Team',
    badge: 'Top 10, internal round',
    category: 'AI & Full-Stack',
    shortDescription:
      "An AI-enabled learning and competency platform for India's Official Statistical System. It finds competency gaps among employees, runs assessments and recommends personalised training.",
    problemSolved:
      "Organisations in India's Official Statistical System lacked a unified platform to map employee competency gaps, administer role-specific assessments, and deliver tailored training recommendations.",
    contribution:
      'Set up the full-stack foundation: a React and Vite frontend, an Express REST backend with a health-check API, and Supabase Authentication. Secured user data with PostgreSQL Row Level Security keyed by user ID.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'Supabase'],
    liveDemoUrl: 'https://sih-smart-education.vercel.app/login',
    accentTone: 'purple',
  },
  {
    id: 'insightdeck',
    title: 'InsightDeck',
    yearOrTag: '2026',
    context: 'Individual project',
    badge: 'Deployed Full-Stack',
    category: 'AI & Full-Stack',
    shortDescription:
      'Upload Excel data and get interactive analytics and audit reports. Features a FastAPI backend with auto-generated API docs, a React frontend, and Firebase storage.',
    problemSolved:
      'Analysts and students working with raw Excel sheets spend repetitive time cleaning data and assembling summary audit insights manually.',
    contribution:
      'Built end-to-end as an individual project: React/Vite frontend deployed on Vercel, Python FastAPI backend deployed on Render with Swagger/OpenAPI docs, Firebase storage, and environment-isolated credentials.',
    technologies: ['React', 'Vite', 'Python', 'FastAPI', 'Firebase'],
    liveDemoUrl: 'https://insight-deck-updated.vercel.app',
    githubUrl: 'https://github.com/jyotiijhaa09/InsightDeck-Updated',
    accentTone: 'gold',
  },
  {
    id: 'face-blockchain',
    title: 'Face identification with blockchain verification',
    yearOrTag: '2026',
    context: 'HH Goa · Task 3 · Individual',
    badge: 'Tamper-Evident Pipeline',
    category: 'Blockchain & Security',
    shortDescription:
      'A pipeline that detects a face, searches for matches with reverse-image search, verifies the biometric match and records the result on a blockchain.',
    problemSolved:
      'Standard face-matching scripts are prone to look-alike false positives and lack an immutable audit trail proving verification records were not altered.',
    contribution:
      'Implemented a strict 0.45 face-distance threshold to reject look-alikes, hashed each verification result with SHA-256, stored it inside an Ethereum (Ganache) transaction via web3.py, and read it back to confirm integrity.',
    technologies: [
      'Python',
      'face_recognition',
      'web3.py',
      'Ethereum (Ganache)',
      'SHA-256',
    ],
    githubUrl: 'https://github.com/jyotiijhaa09/hh-goa-face-blockchain-verification',
    accentTone: 'purple',
  },
  {
    id: 'ecommerce-sales-dashboard',
    title: 'E-commerce Sales Dashboard',
    yearOrTag: '2026',
    context: 'Personal project',
    badge: 'First Power BI Build',
    category: 'Data & Analytics',
    shortDescription:
      'My first Power BI project. Cleaned raw sales data in Excel and built an interactive dashboard with KPI cards for Sales, Profit, Quantity and AOV.',
    problemSolved:
      'Raw e-commerce order spreadsheets hide revenue drivers, payment trends, and state-level profit patterns until structured into visual KPIs.',
    contribution:
      'Cleaned and prepared the dataset in Excel, then designed Power BI KPI cards (Sales, Profit, Quantity, AOV) alongside category, payment-mode, and state breakdowns with interactive slicers.',
    technologies: ['Power BI', 'Excel', 'Data Visualization'],
    accentTone: 'gold',
  },
  {
    id: 'dayscore',
    title: 'DayScore',
    yearOrTag: 'Jan 2026',
    context: 'GDG MGMCET TechRush Hackathon',
    badge: 'Certificate of Appreciation',
    category: 'AI & Full-Stack',
    shortDescription:
      'An AI-driven productivity and habit-tracking app that helps users track daily activities, monitor habits and improve productivity.',
    problemSolved:
      'Staying consistent with daily study and engineering habits requires simple friction-free logging paired with intelligent progress insights.',
    contribution:
      'Designed and built in TypeScript for the GDG MGMCET TechRush Hackathon, earning a Certificate of Appreciation.',
    technologies: ['TypeScript', 'AI'],
    githubUrl: 'https://github.com/jyotiijhaa09/dayscore',
    accentTone: 'silver',
  },
  {
    id: 'sparkfest',
    title: 'SparkFest',
    yearOrTag: 'Mini Project',
    context: 'Team',
    category: 'Web Apps',
    shortDescription:
      'A college event management platform that makes it easier to organise events and register participants, with an events calendar.',
    problemSolved:
      'College event organisers and students often rely on fragmented Google Forms and static notices instead of a central events calendar and registration flow.',
    contribution:
      'Contributed as part of the student team building the events calendar interface and participant registration workflow.',
    technologies: ['Web app', 'HTML', 'JavaScript'],
    accentTone: 'purple',
  },
  {
    id: 'healthpulse',
    title: 'HealthPulse',
    yearOrTag: 'Mini Project',
    context: 'ASDD course',
    category: 'Web Apps',
    shortDescription:
      'A healthcare & telemedicine portal mini project built for the ASDD course, featuring patient/doctor flows, vitals tracking, and appointment booking.',
    problemSolved:
      'Built to apply Agile Software Development & Design (ASDD) practices to a unified patient care, appointment, and clinical record portal.',
    contribution:
      'Built in JavaScript and Node.js with modular user-story workflows and automated acceptance checks for the ASDD course.',
    technologies: ['JavaScript', 'Node.js'],
    githubUrl: 'https://github.com/jyotiijhaa09/healthpulse-asdt',
    accentTone: 'silver',
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'languages',
    code: 'CLUSTER 01',
    title: 'Programming Languages',
    subtitle: 'Core logic, scripting & querying foundations',
    accentColor: '#8B35FF',
    nodes: ['Python', 'Java', 'SQL', 'C', 'C++', 'JavaScript', 'HTML'],
  },
  {
    id: 'analytics',
    code: 'CLUSTER 02',
    title: 'Data and Analytics',
    subtitle: 'Cleaning, querying & visual storytelling',
    accentColor: '#E5A34D',
    nodes: ['Power BI', 'Excel', 'MySQL', 'Data Visualisation'],
  },
  {
    id: 'development',
    code: 'CLUSTER 03',
    title: 'Development and Deployment',
    subtitle: 'Full-stack interfaces, APIs & cloud shipping',
    accentColor: '#C9A5FF',
    nodes: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'FastAPI',
      'Supabase (PostgreSQL)',
      'Firebase',
      'REST APIs',
      'Git & GitHub',
      'Vercel',
      'Render',
    ],
  },
  {
    id: 'concepts',
    code: 'CLUSTER 04',
    title: 'Technical Concepts',
    subtitle: 'Architecture, security & emerging AI',
    accentColor: '#C5CAD5',
    nodes: [
      'OOP',
      'Row Level Security',
      'Blockchain Basics',
      'Generative AI',
      'Agentic AI',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-cse',
    period: '2024 – 2028',
    degree: 'B.E., Computer Science & Engineering (Data Science)',
    institution: 'MGM College of Engineering & Technology, Navi Mumbai',
    details: 'CGPA 8.13 (Expected graduation 2028)',
  },
  {
    id: 'adv-diploma',
    period: 'Jul 2026',
    degree: 'Advance Diploma in Software Programming',
    institution: 'Disha Computer Institute',
    details: 'C, C++, Core Java, Advanced Java, Python · 96% · Credential ID 43148',
  },
  {
    id: 'hsc',
    period: 'HSC',
    degree: 'Higher Secondary Certificate, Science',
    institution: "Tilak Education Society's S K College of Science & Commerce, Nerul",
    details: 'Science stream foundation',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-diploma',
    tag: 'JUL 2026',
    title: 'Advance Diploma in Software Programming',
    issuer: 'Disha Computer Institute',
    details: 'Credential ID 43148 · 96%',
  },
  {
    id: 'cert-genai',
    tag: 'COURSE',
    title: 'Gen AI & Agentic AI',
    issuer: 'ExcelR EdTech',
    details: '30-hour live training',
  },
  {
    id: 'cert-jpmc',
    tag: 'FORAGE',
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co.',
    details: 'Java, Kafka, H2, REST APIs',
  },
  {
    id: 'cert-deloitte',
    tag: 'FORAGE',
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
    details: 'Coding and development task',
  },
  {
    id: 'cert-pillai',
    tag: 'FEB 2025',
    title: 'Web Application Development Using JavaScript',
    issuer: 'Pillai University',
    details: 'Alegria workshop',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-poster',
    date: 'MAR 2025',
    title: 'First Rank, Poster Presentation Competition',
    context: 'Mangalam 2025, MGMCET',
    highlight: 'Recognised for research, presentation and communication',
  },
  {
    id: 'ach-sih',
    date: '2026',
    title: 'Top 10 Team, Smart India Hackathon Internal Round',
    context: 'MGMCET',
    highlight: 'SIH Smart Education full-stack & AI competency platform',
  },
  {
    id: 'ach-techrush',
    date: 'JAN 2026',
    title: 'Certificate of Appreciation',
    context: 'GDG MGMCET TechRush Hackathon',
    highlight: 'Awarded for DayScore habit-tracking & productivity app',
  },
  {
    id: 'ach-hhgoa',
    date: '2026',
    title: 'HH Goa 2026 Participant',
    context: 'Task 3 · Individual Submission',
    highlight: 'Face identification with Ethereum (Ganache) blockchain verification',
  },
];
