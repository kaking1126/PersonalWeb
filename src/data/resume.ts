export const PROFILE = {
  name: 'Vincent Chow',
  monogram: 'VC',
  role: 'Software Engineer',
  location: 'Hong Kong',
  email: 'kakingchow33@gmail.com',
  githubUrl: 'https://github.com/kaking1126',
  githubHandle: '@kaking1126',
  resumeFileName: 'Vincent-Chow-Resume.pdf',
  summary:
    'Software Engineer building scalable enterprise platforms, smart facility systems, and AI-enabled products with .NET, React, and Flutter since 2021.',
  availabilityLabel: 'Hong Kong · Available for engineering roles',
} as const;

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export const METRICS: MetricItem[] = [
  {
    value: '500+',
    label: 'Enterprise Users',
    detail: 'Hong Kong Science Park platform',
  },
  {
    value: '700+',
    label: 'Integrated Cameras',
    detail: 'Dahua, Hikvision & AgileCore VMS',
  },
  {
    value: '50+',
    label: 'NGO Service Units',
    detail: 'Social smart service CMS',
  },
  {
    value: 'Since 2021',
    label: 'Production Experience',
    detail: 'Smart City, FinTech, Gov & NGO',
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  domain: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'centurion',
    role: 'Software Engineer',
    company: 'Centurion Technology Limited',
    period: 'Jul 2024 – Present',
    current: true,
    domain: 'Smart Facility & IoT',
    highlights: [
      'Developed a Smart Facility Management Platform in React and .NET featuring Virtual Patrol and Video Analytics for 500 users at Hong Kong Science Park.',
      'Built an in-house mobile application in Flutter to digitalize the employee Clock-In/Out workflow.',
      'Executed third-party video management system (VMS) integration covering 700+ cameras from Dahua, Hikvision, and AgileCore.',
      'Collaborated with engineering teams in Singapore and Sri Lanka on feature delivery and ongoing system maintenance.',
      'Performed quality assurance checks ahead of production releases and patches.',
    ],
    stack: ['React', '.NET', 'Flutter', 'Video Analytics', 'Dahua', 'Hikvision', 'AgileCore'],
  },
  {
    id: 'growthops',
    role: 'Analyst Programmer',
    company: 'GrowthOps Asia',
    period: 'Nov 2023 – Jul 2024',
    domain: 'FinTech & Banking',
    highlights: [
      'Developed and integrated a regulatory reporting system for FX Option Transaction and Valuation using .NET, WinForm, and FENICS for a leading Japanese investment bank.',
      'Delivered system enhancements on a SWAP Management platform built with .NET and DevExpress.',
      'Implemented application enhancements and test migrations on ServiceNow using AES and ATF.',
    ],
    stack: ['.NET', 'WinForm', 'FENICS', 'DevExpress', 'ServiceNow', 'AES', 'ATF'],
  },
  {
    id: 'asl',
    role: 'Programmer',
    company: 'Automated System Limited',
    period: 'Jun 2022 – Apr 2023',
    domain: 'Public Sector & Enterprise',
    highlights: [
      'Implemented Blazor WebAssembly frontends and RESTful Web APIs on the .NET platform.',
      'Built multi-workflow CMS features for a Personal Licensing Information System using ASP.NET MVC.',
      'Incorporated the repository pattern to improve maintainability and testability across the web application.',
      'Collaborated closely with distributed developers in the China branch via Slack.',
    ],
    stack: ['Blazor WebAssembly', '.NET', 'ASP.NET MVC', 'Web API', 'Repository Pattern'],
  },
  {
    id: 'mouxidea',
    role: 'Back End Developer',
    company: 'Mouxidea',
    period: 'Jun 2021 – Mar 2022',
    domain: 'Social Impact & Computer Vision',
    highlights: [
      'Built a Content Management System (CMS) for a social smart service platform serving 50+ NGO service units using .NET and React in Agile sprints.',
      'Developed a face recognition service using OpenCV in Python, Flask, and Amazon Rekognition.',
      'Engineered RESTful APIs in .NET Web API with NUnit under Clean Architecture and Bitbucket CI/CD pipelines.',
      'Built a .NET console utility for structured legacy data migration and partnered with frontend developers via Jira.',
    ],
    stack: ['.NET Web API', 'React', 'Clean Architecture', 'Python', 'OpenCV', 'Flask', 'Amazon Rekognition', 'NUnit'],
  },
];

export type ProjectCategory = 'All' | 'Full-Stack' | 'FinTech & Backend' | 'AI & Vision' | 'Mobile';

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  scaleBadge: string;
  summary: string;
  overview: string;
  responsibilities: string[];
  outcome: string;
  stack: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'FinTech & Backend',
  'AI & Vision',
  'Mobile',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hkstp-smart-facility',
    title: 'Smart Facility Management Platform',
    organization: 'Centurion Technology · HK Science Park',
    period: '2024 – Present',
    category: 'Full-Stack',
    scaleBadge: '500 users',
    summary:
      'Enterprise web platform delivering Virtual Patrol and Video Analytics operations for Hong Kong Science Park.',
    overview:
      'Designed and built core modules for a large-scale smart facility management platform combining live operational workflows with automated video intelligence across campus facilities.',
    responsibilities: [
      'Developed responsive React interfaces and backing .NET services for Virtual Patrol scheduling and monitoring.',
      'Integrated Video Analytics event streams into operational dashboards for real-time situational awareness.',
      'Collaborated across Hong Kong, Singapore, and Sri Lanka teams with structured QA verification before releases.',
    ],
    outcome: 'Supports daily facility operations for 500 enterprise users across Hong Kong Science Park.',
    stack: ['React', '.NET', 'RESTful APIs', 'Video Analytics', 'QA'],
  },
  {
    id: 'vms-integration-hub',
    title: 'Multi-Vendor VMS Integration Hub',
    organization: 'Centurion Technology Limited',
    period: '2024 – Present',
    category: 'FinTech & Backend',
    scaleBadge: '700+ cameras',
    summary:
      'Unified third-party video management integration spanning Dahua, Hikvision, and AgileCore camera ecosystems.',
    overview:
      'Bridged heterogeneous third-party video management systems under a consistent platform integration layer so operators manage streams and events from one place.',
    responsibilities: [
      'Executed third-party VMS integrations across Dahua, Hikvision, and AgileCore hardware and APIs.',
      'Standardized camera metadata, patrol workflows, and patching validation across regional teams.',
      'Maintained reliability and release readiness through pre-deployment quality assurance.',
    ],
    outcome: 'Consolidated monitoring across 700+ live cameras spanning three distinct vendor platforms.',
    stack: ['.NET', 'Dahua', 'Hikvision', 'AgileCore', 'API Integration'],
  },
  {
    id: 'fx-regulatory-reporting',
    title: 'FX Option Regulatory Reporting System',
    organization: 'GrowthOps Asia · Investment Bank Client',
    period: '2023 – 2024',
    category: 'FinTech & Backend',
    scaleBadge: 'Investment Banking',
    summary:
      'Regulatory transaction and valuation reporting pipeline integrated with FENICS for a leading Japanese investment bank.',
    overview:
      'Delivered mission-critical financial reporting and enhancement work in a tightly regulated banking environment alongside SWAP management and ServiceNow modernization.',
    responsibilities: [
      'Developed and integrated an FX Option Transaction and Valuation regulatory reporting system using .NET, WinForm, and FENICS.',
      'Enhanced an existing SWAP Management platform built with .NET and DevExpress.',
      'Executed ServiceNow enhancements and test migrations leveraging App Engine Studio (AES) and Automated Test Framework (ATF).',
    ],
    outcome: 'Streamlined accurate regulatory reporting and automated regression testing workflows.',
    stack: ['.NET', 'WinForm', 'FENICS', 'DevExpress', 'ServiceNow', 'AES', 'ATF'],
  },
  {
    id: 'face-recognition-service',
    title: 'Face Recognition Service',
    organization: 'Mouxidea',
    period: '2021 – 2022',
    category: 'AI & Vision',
    scaleBadge: 'OpenCV + AWS',
    summary:
      'Computer vision backend combining Python, OpenCV, Flask, and Amazon Rekognition for automated identity matching.',
    overview:
      'Built an end-to-end facial recognition service integrating local image preprocessing with cloud-managed deep learning recognition APIs.',
    responsibilities: [
      'Implemented frame processing and computer vision pipelines with Python and OpenCV.',
      'Exposed lightweight prediction and verification endpoints via Flask.',
      'Integrated Amazon Rekognition for scalable, accurate facial matching and storage.',
    ],
    outcome: 'Delivered a production-ready AI vision microservice integrated with enterprise backend systems.',
    stack: ['Python', 'OpenCV', 'Flask', 'Amazon Rekognition', 'AWS'],
  },
  {
    id: 'clock-in-mobile',
    title: 'Mobile Clock-In/Out Workforce App',
    organization: 'Centurion Technology Limited',
    period: '2024 – Present',
    category: 'Mobile',
    scaleBadge: 'Flutter',
    summary:
      'In-house cross-platform mobile application digitalizing staff attendance and clock-in/out workflows.',
    overview:
      'Replaced manual time-tracking processes with a focused internal Flutter application built for fast, reliable daily check-ins.',
    responsibilities: [
      'Architected and developed the cross-platform mobile UI and attendance flows in Flutter and Dart.',
      'Connected mobile check-in actions to backend enterprise services for accurate record keeping.',
      'Verified release builds through pre-patch QA testing cycles.',
    ],
    outcome: 'Digitalized internal staff attendance tracking into a streamlined mobile workflow.',
    stack: ['Flutter', 'Dart', 'RESTful APIs', 'Mobile UX'],
  },
  {
    id: 'ngo-smart-cms',
    title: 'NGO Social Smart Service CMS',
    organization: 'Mouxidea',
    period: '2021 – 2022',
    category: 'Full-Stack',
    scaleBadge: '50+ NGO units',
    summary:
      'Clean Architecture .NET & React content management system powering social service operations across 50+ NGO units.',
    overview:
      'Delivered modular CMS capabilities, automated API testing, CI/CD practices, and a dedicated data migration utility for a multi-unit social services network.',
    responsibilities: [
      'Built CMS features with .NET Web API and React within Agile sprint cycles.',
      'Applied Clean Architecture, NUnit testing, and Bitbucket CI/CD pipelines for reliable delivery.',
      'Created a .NET console application to migrate legacy datasets cleanly into the new schema.',
    ],
    outcome: 'Unified content and service management for more than 50 NGO service units.',
    stack: ['.NET Web API', 'React', 'Clean Architecture', 'NUnit', 'Bitbucket CI/CD'],
  },
];

export interface HostedProjectItem {
  id: 'facial-recognition' | 'travel-planner';
  title: string;
  subtitle: string;
  tag: string;
  liveUrl: string;
  repoUrl: string;
  displayUrl: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export const HOSTED_PROJECTS: HostedProjectItem[] = [
  {
    id: 'facial-recognition',
    title: 'Rangefinder — Face Reading',
    subtitle: 'On-Device Computer Vision App',
    tag: 'AI & Browser ML',
    liveUrl: 'https://kaking1126.github.io/facialRecognition/',
    repoUrl: 'https://github.com/kaking1126/facialRecognition',
    displayUrl: 'kaking1126.github.io/facialRecognition',
    description:
      'Live, privacy-first facial analysis running directly in the browser with Human.js — no backend upload required. Detects faces in real time and displays bounding boxes, estimated age, and detected emotions.',
    highlights: [
      'Real-time webcam face detection with crisp square bounding overlays',
      'Client-side age estimation and emotion classification via @vladmandic/human',
      '100% in-browser inference deployed statically on GitHub Pages',
    ],
    stack: ['React 19', 'TypeScript', 'Human.js', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'travel-planner',
    title: 'TravelPlanner',
    subtitle: 'Global Trip & Itinerary Planner',
    tag: 'Interactive Web App',
    liveUrl: 'https://kaking1126.github.io/TravelPlanner/',
    repoUrl: 'https://github.com/kaking1126/TravelPlanner',
    displayUrl: 'kaking1126.github.io/TravelPlanner',
    description:
      'Interactive global trip and itinerary planning web app combining destination discovery, live weather, tourist spot suggestions, flight planning, and flexible timeslot scheduling on a visual map.',
    highlights: [
      'World destination search paired with live weather and tourist spot suggestions',
      'Flexible timeslot scheduling with drag-and-drop itinerary organization',
      'Interactive route minimap and 3D globe powered by Leaflet & react-globe.gl',
    ],
    stack: ['React', 'TypeScript', 'Ant Design', 'Tailwind CSS', 'Leaflet', 'Framer Motion'],
  },
];

export interface SkillGroup {
  title: string;
  icon: 'code' | 'layout' | 'server' | 'brain' | 'cloud' | 'wrench';
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    icon: 'code',
    items: ['C#', 'Python', 'JavaScript', 'TypeScript', 'Dart', 'C++', 'Java', 'PHP'],
  },
  {
    title: 'Frontend & Mobile',
    icon: 'layout',
    items: ['React', 'MUI', 'Ant Design', 'Blazor', 'Tailwind CSS', 'Flutter'],
  },
  {
    title: 'Backend & Architecture',
    icon: 'server',
    items: ['ASP.NET Core', 'Entity Framework Core', 'LINQ', 'Dapper', 'Flask', 'FastAPI', 'RESTful APIs'],
  },
  {
    title: 'AI & Data Science',
    icon: 'brain',
    items: ['TensorFlow', 'Hugging Face (Transformers, BERT)', 'OpenCV', 'scikit-learn', 'pandas', 'Amazon Rekognition'],
  },
  {
    title: 'Cloud, DevOps & Databases',
    icon: 'cloud',
    items: ['AWS', 'Azure', 'Docker', 'GitLab / Bitbucket CI/CD', 'MSSQL', 'MySQL', 'Oracle', 'SQLite'],
  },
  {
    title: 'Tools & Testing',
    icon: 'wrench',
    items: ['NUnit', 'Moq', 'AutoMapper', 'FluentValidation', 'DevExpress', 'IIS', 'Jira', 'Figma'],
  },
];

export const EDUCATION = {
  degree: 'BSc (Hons) Computing',
  institution: 'The Hong Kong Polytechnic University',
  period: '2018 – 2022',
  location: 'Hong Kong',
} as const;
