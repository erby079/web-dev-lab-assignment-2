export type ProjectCategory = 'All' | 'Frontend' | 'Full Stack' | 'Systems';

export interface SkillItem {
  id: string;
  name: string;
  level: string;
  category: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  details: string;
  stack: string;
  repoUrl: string;
  imageKey: 'project-foodie' | 'project-quizzer' | 'project-portfolio' | 'project-api';
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface Lab3RubricItem {
  id: string;
  criterion: string;
  marks: number;
  detail: string;
  passed: boolean;
}

export const PORTFOLIO_SKILLS: SkillItem[] = [
  {
    id: 'skill-html',
    name: 'HTML5 & Semantics',
    level: 'Advanced',
    category: 'Markup',
    summary: 'Accessible landmarks, forms, skip links, and structured document outlines.',
  },
  {
    id: 'skill-css',
    name: 'CSS3 Flexbox & Grid',
    level: 'Advanced',
    category: 'Layout',
    summary: 'Mobile-first responsive layouts, relative units (rem, %, vw/vh), and keyframes.',
  },
  {
    id: 'skill-js',
    name: 'JavaScript (ES6+)',
    level: 'Proficient',
    category: 'Language',
    summary: 'Modular functions, DOM interactivity, array pipelines, and browser APIs.',
  },
  {
    id: 'skill-react',
    name: 'React & TypeScript',
    level: 'Proficient',
    category: 'Frontend',
    summary: 'Typed component architecture, state management, and responsive interfaces.',
  },
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    level: 'Advanced',
    category: 'Workflow',
    summary: 'Clean commit history, branching, pull requests, and GitHub Pages deployment.',
  },
  {
    id: 'skill-linux',
    name: 'Linux & REST APIs',
    level: 'Intermediate',
    category: 'Backend',
    summary: 'Shell scripting, HTTP endpoints, JSON data workflows, and developer tooling.',
  },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-foodie',
    title: 'Foodie — Responsive Food Delivery App',
    category: 'Frontend',
    year: '2026',
    summary: 'Multi-section restaurant discovery and menu ordering interface built with CSS Grid and Flexbox.',
    details: 'Designed for Web Dev I Lab Assignment 5 with a responsive category bar, featured partner kitchens, dietary sidebar filters, promo codes, and a live order bag across mobile, tablet, and desktop breakpoints.',
    stack: 'HTML5 · CSS3 Grid · Flexbox · Responsive Design',
    repoUrl: 'https://github.com/erby079/food-delivery-app-',
    imageKey: 'project-foodie',
  },
  {
    id: 'proj-quizzer',
    title: 'Prompt Quizzer — Console Quiz Engine',
    category: 'Full Stack',
    year: '2026',
    summary: 'Interactive browser-console JavaScript quiz game featuring normalized input validation and high-score tracking.',
    details: 'Built for Web Dev I Lab Assignment 4 using structured quizQuestions arrays, for-loop iteration, toLowerCase().trim() normalization, immediate feedback alerts, and persistent localStorage best scores.',
    stack: 'JavaScript · Browser Console · localStorage · Unit Tests',
    repoUrl: 'https://github.com/erby079/web-dev-lab-assignment-4',
    imageKey: 'project-quizzer',
  },
  {
    id: 'proj-portfolio',
    title: 'DeveloperPortfolio Capstone Suite',
    category: 'Full Stack',
    year: '2026',
    summary: 'Personal engineering showcase combining semantic portfolio pages, resume layout, and career workflow docs.',
    details: 'Created for CS Fundamentals & Career Pathways with structured repository architecture, clean documentation, and responsive print-ready resume formatting.',
    stack: 'HTML5 · CSS3 · Git · GitHub Pages',
    repoUrl: 'https://github.com/erby079/DeveloperPortfolio',
    imageKey: 'project-portfolio',
  },
  {
    id: 'proj-api',
    title: 'Campus Systems & Linux Lab Toolkit',
    category: 'Systems',
    year: '2026',
    summary: 'Shell automation scripts and REST endpoint diagnostics built for clean developer workflows.',
    details: 'Automates repository scaffolding, environment checks, and structured JSON API payload inspection using portable Bash utilities and semantic error reporting.',
    stack: 'Bash · Linux CLI · REST · JSON',
    repoUrl: 'https://github.com/erby079/web-dev-assignment-lab-3',
    imageKey: 'project-api',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Frontend',
  'Full Stack',
  'Systems',
];

export function filterPortfolioProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactMessage(input: ContactFormInput): {
  valid: boolean;
  error: string | null;
} {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Please enter your name (at least 2 characters).' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (input.message.trim().length < 10) {
    return {
      valid: false,
      error: 'Please write a short message (at least 10 characters).',
    };
  }
  return { valid: true, error: null };
}

export function evaluateLab3Rubric(
  htmlSource: string,
  cssSource: string,
  readmeSource: string
): Lab3RubricItem[] {
  const hasFlexAndGrid =
    /display\s*:\s*flex/.test(cssSource) &&
    /display\s*:\s*grid/.test(cssSource);

  const mediaMatches = cssSource.match(/@media\s*\(/g) ?? [];
  const hasResponsiveMedia = mediaMatches.length >= 2;

  const hasRelativeUnits =
    /\b\d*\.?\d+rem\b/.test(cssSource) &&
    /\d+%/.test(cssSource) &&
    (/\b\d*\.?\d+vw\b/.test(cssSource) || /\b\d*\.?\d+vh\b/.test(cssSource));

  const hasAnimationsAndEffects =
    /@keyframes\s+/.test(cssSource) &&
    /transition\s*:/.test(cssSource) &&
    /transform\s*:/.test(cssSource);

  const hasAllSectionsAndReadme =
    /<header[\s>]/.test(htmlSource) &&
    /id="about"/.test(htmlSource) &&
    /id="skills"/.test(htmlSource) &&
    /id="projects"/.test(htmlSource) &&
    /id="contact"/.test(htmlSource) &&
    /<footer[\s>]/.test(htmlSource) &&
    /Breakpoints Tested/i.test(readmeSource);

  return [
    {
      id: 'lab3-r1',
      criterion: 'Flexbox & Grid Usage',
      marks: 1,
      detail: 'Uses Flexbox in header/hero and CSS Grid for Skills and Projects cards.',
      passed: hasFlexAndGrid,
    },
    {
      id: 'lab3-r2',
      criterion: 'Responsive Design',
      marks: 1,
      detail: 'Mobile-first CSS media queries adapting across mobile (390px), tablet (768px), and desktop (1440px).',
      passed: hasResponsiveMedia,
    },
    {
      id: 'lab3-r3',
      criterion: 'Relative Units',
      marks: 1,
      detail: 'Uses rem, em, %, vw, and vh for scalable typography, spacing, and container proportions.',
      passed: hasRelativeUnits,
    },
    {
      id: 'lab3-r4',
      criterion: 'Animations & Effects',
      marks: 1,
      detail: 'Includes @keyframes color-changing hero title, fade-in entrance, smooth transitions, and hover transforms.',
      passed: hasAnimationsAndEffects,
    },
    {
      id: 'lab3-r5',
      criterion: 'Code Quality',
      marks: 1,
      detail: 'Clean semantic HTML5 sections, well-commented style.css, and README.md with breakpoints documented.',
      passed: hasAllSectionsAndReadme,
    },
  ];
}
