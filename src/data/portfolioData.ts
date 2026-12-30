export type StationId =
  | 'arrival'
  | 'about'
  | 'technology'
  | 'projects'
  | 'achievements'
  | 'experience'
  | 'contact';

export interface StationMeta {
  id: StationId;
  index: number;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  progress: number; // normalized [0..1] along spline
  accent: string;
  kmMark: string;
  zone: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  category: string;
  color: string;
  summary: string;
  skills: string[];
  /** Relative offset in the Technology Station plaza */
  position: [number, number, number];
  geometry: 'octa' | 'prism' | 'torus' | 'box' | 'dodeca' | 'cone' | 'ring';
}

export interface ProjectItem {
  id: 'astrix' | 'careerfit';
  name: string;
  tagline: string;
  role: string;
  category: string;
  accent: string;
  problem: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  status: string;
  side: 'left' | 'right';
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  role: string;
  period: string;
  metric: string;
  accent: string;
  highlights: string[];
}

export const OWNER = {
  name: 'ATHISTA K',
  tagline: 'THE JOURNEY',
  role: 'Building ideas. Exploring technology. Creating impact.',
  degree: 'Computer Science & Engineering Student',
  college: 'Francis Xavier Engineering College',
  bio: 'A Computer Science & Engineering student focused on AI Software Engineering, AI/ML, Generative AI, and building accessible, human-centered software systems.',
  interests: [
    'AI Software Engineering',
    'AI / Machine Learning',
    'Generative AI',
    'Software Development',
    'Computer Vision & Assistive Tech',
  ],
  academics: [
    { label: 'Semester I', value: '9.909 / 10', note: '1st Rank' },
    { label: 'Semester II', value: '10.00 / 10', note: 'Perfect CGPA' },
  ],
  /**
   * Portrait path. Uses the owner-supplied photograph.
   * Replace public/images/athista-portrait.jpg (or set to null) to update easily.
   */
  portraitUrl: '/images/athista-portrait.jpg' as string | null,
  email: 'athista.k2008@gmail.com',
  githubUrl: 'https://github.com/AthistaK',
  /** Replace null with the real LinkedIn profile URL once supplied. */
  linkedinUrl: null as string | null,
  linkedinPlaceholder: 'https://linkedin.com/in/your-profile-here',
};

export const STATIONS: StationMeta[] = [
  {
    id: 'arrival',
    index: 0,
    code: 'Station 01',
    label: 'The Arrival',
    title: 'THE ARRIVAL',
    subtitle: 'Heritage Sunset Terminal · Origin Concourse',
    progress: 0.0,
    accent: '#C97857',
    kmMark: 'KM 00.0',
    zone: 'ORIGIN',
  },
  {
    id: 'about',
    index: 1,
    code: 'Station 02',
    label: 'About',
    title: 'ABOUT',
    subtitle: 'Profile Pavilion · Francis Xavier Engineering College',
    progress: 0.16,
    accent: '#C97857',
    kmMark: 'KM 18.4',
    zone: 'PROFILE',
  },
  {
    id: 'technology',
    index: 2,
    code: 'Station 03',
    label: 'Technology',
    title: 'TECHNOLOGY',
    subtitle: 'Interactive 3D Skill Architecture',
    progress: 0.33,
    accent: '#85865C',
    kmMark: 'KM 42.0',
    zone: 'SYSTEMS',
  },
  {
    id: 'projects',
    index: 3,
    code: 'Station 04',
    label: 'Projects',
    title: 'PROJECTS',
    subtitle: 'Flagship Showcase · ASTRIX & CAREERFIT',
    progress: 0.52,
    accent: '#C97857',
    kmMark: 'KM 68.5',
    zone: 'BUILDS',
  },
  {
    id: 'achievements',
    index: 4,
    code: 'Station 05',
    label: 'Experience',
    title: 'EXPERIENCE',
    subtitle: 'Leadership & Global Exchange Timeline',
    progress: 0.69,
    accent: '#C97857',
    kmMark: 'KM 91.2',
    zone: 'LEADERSHIP',
  },
  {
    id: 'experience',
    index: 5,
    code: 'Station 06',
    label: 'My Journey',
    title: 'MY JOURNEY',
    subtitle: 'Milestones, Hackathons & Certifications',
    progress: 0.85,
    accent: '#85865C',
    kmMark: 'KM 114.0',
    zone: 'MILESTONES',
  },
  {
    id: 'contact',
    index: 6,
    code: 'Station 07',
    label: 'Contact',
    title: 'CONTACT',
    subtitle: 'Final Destination · Let’s Connect',
    progress: 1.0,
    accent: '#C97857',
    kmMark: 'KM 136.0',
    zone: 'DESTINATION',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    category: 'Languages',
    color: '#947B4F',
    summary: 'Core languages used for coursework, problem solving, and building software systems.',
    skills: ['C', 'C++', 'Python', 'Java', 'SQL'],
    position: [-10.5, 5.3, 5.5],
    geometry: 'octa',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    category: 'Interfaces',
    color: '#354B4B',
    summary: 'Modern web interface technologies for responsive, interactive applications.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    position: [10.5, 5.4, 5.5],
    geometry: 'torus',
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    category: 'APIs & Data',
    color: '#4E5659',
    summary: 'Server-side API development and relational data modeling.',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'SQL'],
    position: [-11.5, 7.6, -2.5],
    geometry: 'box',
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    category: 'Intelligence',
    color: '#947B4F',
    summary: 'Applied computer vision exploration, model integration, and structured prompting.',
    skills: ['Computer Vision', 'YOLO', 'AI Integration', 'Prompt Engineering'],
    position: [11.5, 7.6, -2.5],
    geometry: 'dodeca',
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    category: 'Workflow',
    color: '#354B4B',
    summary: 'Version control, analytics, prototyping, and productivity platforms.',
    skills: ['Git', 'GitHub', 'Google Workspace', 'Microsoft Excel', 'Arduino IDE', 'Power BI'],
    position: [-9.2, 2.8, -11.5],
    geometry: 'prism',
  },
  {
    id: 'core',
    title: 'Core Foundations',
    category: 'CS Fundamentals',
    color: '#4E5659',
    summary: 'Algorithmic thinking, foundational data structures, and cloud fundamentals.',
    skills: ['Data Structures & Algorithms', 'Arrays', 'Strings', 'Cloud Computing Fundamentals'],
    position: [9.2, 2.8, -11.5],
    geometry: 'cone',
  },
  {
    id: 'soft',
    title: 'Leadership & Soft Skills',
    category: 'Collaboration',
    color: '#252B2D',
    summary: 'Collaborative leadership demonstrated through campus ambassador work and hackathons.',
    skills: [
      'Leadership',
      'Public Speaking',
      'Team Management',
      'Event Coordination',
      'Problem Solving',
      'Adaptability',
    ],
    position: [0, 7.6, -2.5],
    geometry: 'ring',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'astrix',
    name: 'ASTRIX',
    tagline: 'AI-Powered Offline Wearable System',
    role: 'Team Leader',
    category: 'Assistive AI · Edge Vision · Hardware',
    accent: '#719D98',
    status: 'Active Development',
    side: 'left',
    problem:
      'Blind pedestrians often miss elevated chest-height and head-height obstacles that conventional canes cannot reliably detect, especially in areas with unreliable internet access.',
    summary:
      'Hands-free obstacle alerts for blind pedestrians — designed around accessibility, affordability, and dependable real-world usability without relying on cloud connectivity.',
    technologies: ['Computer Vision', 'YOLO', 'Offline AI Processing', 'Wearable Hardware', 'Voice Alerts'],
    highlights: [
      'Developing an AI-powered wearable system to detect chest-height and head-height obstacles.',
      'Exploring YOLO-based object detection and real-time computer vision pipelines.',
      'Working on offline AI processing paired with compact wearable hardware integration.',
      'Developing clear voice-based alerts for intuitive hands-free pedestrian guidance.',
      'Focused strongly on accessibility, affordability, and practical real-world usability.',
    ],
  },
  {
    id: 'careerfit',
    name: 'CAREERFIT',
    tagline: 'AI-Powered Resume Analyzer & Career Guidance Platform',
    role: 'Full-Stack & AI Developer',
    category: 'Full-Stack Web · AI Integration · Placement Tech',
    accent: '#C5A878',
    status: 'Platform Build',
    side: 'right',
    problem:
      'Students often struggle to identify skill gaps against real job descriptions, prepare confidently for interviews, and align resumes with placement requirements.',
    summary:
      'An end-to-end career readiness platform connecting resume intelligence, personalized roadmaps, mock interview practice, and placement team matching.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
    highlights: [
      'Resume analysis and structured job-description matching.',
      'Personalized career recommendations tailored to skills and goals.',
      'Actionable resume optimization insights and step-by-step career roadmaps.',
      'AI-powered mock interview experience for confident preparation.',
      'Placement dashboard for identifying students matching specific job descriptions.',
    ],
  },
];

export const ACHIEVEMENTS = {
  hackathons: [
    { name: 'Smart India Hackathon', status: 'Shortlisted', tier: 'National' },
    { name: 'Flipkart GRiD', status: 'Shortlisted', tier: 'National' },
    { name: 'MSME Hackathon', status: 'Shortlisted', tier: 'National' },
    { name: 'Adobe Hackathon', status: 'Shortlisted', tier: 'Industry' },
    { name: 'Yuva Yodha Internal Hackathon', status: 'Shortlisted', tier: 'Institutional' },
    { name: 'Tata Imagination Challenge 2026', status: 'Shortlisted', tier: 'National' },
  ],
  certifications: [
    { title: 'Microsoft Certified: Power BI Data Analyst', issuer: 'Microsoft' },
    { title: 'IBM Certified: Prompt Engineering for AI', issuer: 'IBM' },
    { title: 'Advanced Diploma in Programming — C, C++, Python', issuer: 'Diploma' },
    { title: 'Google Student Ambassador Certification 2026', issuer: 'Google' },
  ],
  academics: [
    { title: 'Semester I — 1st Rank', detail: 'CGPA 9.909 / 10' },
    { title: 'Semester II — Perfect CGPA', detail: 'CGPA 10.00 / 10' },
    { title: 'Academic First Award', detail: 'Collegiate Excellence' },
    { title: 'Outstanding Student Coordinator Award', detail: 'Leadership Honor' },
    { title: 'Special Prize — Smart Robotic Crane', detail: 'Engineering Project' },
    { title: '2nd Rank — 11th & 12th State Board', detail: '92% Score' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gsa',
    title: 'Google Student Ambassador 2026',
    organization: 'Google',
    role: 'Campus Representative',
    period: '2025 – Present',
    metric: '200+ Students',
    accent: '#C5A878',
    highlights: [
      'Organized workshops and awareness sessions on Google tools, AI, and digital productivity for 200+ students.',
      "Coordinated outreach between Google's student programs and the college community.",
      'Mentored peers on developer tools and Google Workspace workflows.',
    ],
  },
  {
    id: 'elitex',
    title: 'ELITEX 2026 — Elite Student Coordinators',
    organization: 'Francis Xavier Engineering College',
    role: 'Student Coordinator',
    period: '2026',
    metric: '150+ Students · 40+ Teams',
    accent: '#719D98',
    highlights: [
      'Supported technical hackathon organization and end-to-end event execution.',
      'Contributed to an event engaging 150+ students and 40+ teams in its initial phase.',
      'Supported selection activities, with 25 teams shortlisted for the final phase.',
    ],
  },
  {
    id: 'mahsa',
    title: 'International Mobility Program',
    organization: 'MAHSA University, Malaysia',
    role: 'Exchange Scholar & Intern',
    period: '2025',
    metric: 'Global Exchange',
    accent: '#AEB9C0',
    highlights: [
      'Participated in an international academic exchange program in Malaysia.',
      'Completed a one-week industry internship program.',
      'Collaborated with students from multiple countries on cross-cultural engineering perspectives.',
    ],
  },
];
