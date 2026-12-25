import type { JSX } from 'react'
import GitHub from './svg/GitHub'
import LinkedIn from './svg/LinkedIn'

export const fullName = 'Brendon Hablutzel'

export const pages = [
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
]

export interface Position {
  name: string
  url?: string
}

export const currentPositions: Position[] = [
  {
    name: 'SWE @ Lucid',
    url: 'https://lucid.co',
  },
  {
    name: 'CS @ NC State',
    url: 'https://csc.ncsu.edu',
  },
]

export type SocialType = 'GitHub' | 'LinkedIn'

export interface Social {
  type: SocialType
  url: string
  iconComponent: JSX.Element
}

export const socials: Social[] = [
  {
    type: 'GitHub',
    url: 'https://github.com/Brendon-Hablutzel',
    iconComponent: <GitHub />,
  },
  {
    type: 'LinkedIn',
    url: 'https://linkedin.com/in/brendon-hablutzel',
    iconComponent: <LinkedIn />,
  },
]

export interface Project {
  name: string
  url: string
  description: string
  tags: string[]
}

export const projects: Project[] = [
  {
    name: 'NC State Library Busyness Tracker',
    url: 'https://lib-occupancy.brendonhab.com/',
    description:
      'Full stack web app for monitoring and predicting occupancy at the NC state libraries',
    tags: ['AWS', 'TypeScript', 'React', 'Python', 'Tailwindcss'],
  },
  {
    name: 'Rust Crate for Sonos Speakers',
    url: 'https://crates.io/crates/rusty-sonos',
    description:
      'Rust crate that allows users to directly interact with Sonos speakers via the API they expose to the local network',
    tags: ['Rust'],
  },
  {
    name: 'Tally',
    url: 'https://tally.brendonhab.com',
    description:
      'A dashboard for visualizing and summarizing personal NC State dining plan usage',
    tags: ['TypeScript', 'React', 'Tailwindcss'],
  },
  {
    name: 'Seg UI',
    url: 'https://seg-ui.brendonhab.com/',
    description: 'Full stack web app for general asynchronous image processing',
    tags: [
      'AWS',
      'TypeScript',
      'React',
      'Python',
      'Next.js',
      'Tailwindcss',
      'Docker',
    ],
  },
  {
    name: 'Raspberry Pi E-Ink Dashboard',
    url: 'https://github.com/Brendon-Hablutzel/rpi-eink-dashboard',
    description:
      'Python application that fetches and aggregates data, then renders it on an E-Ink dashboard via a Raspberry Pi',
    tags: ['Python'],
  },
  {
    name: 'Argus',
    url: 'https://chromewebstore.google.com/detail/argus/cimaimabdfdmmmoncbjoolchanmmellc',
    description: 'A chrome extension for monitoring website usage',
    tags: ['Scala', 'React', 'TypeScript', 'Docker'],
  },
  {
    name: 'Hermes',
    url: 'https://github.com/Brendon-Hablutzel/hermes',
    description: 'Full stack web app for real-time infrastructure monitoring',
    tags: [
      'Go',
      'Docker',
      'Kubernetes',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwindcss',
    ],
  },
  {
    name: 'NCSUGuessr',
    url: 'https://github.com/NCSU-App-Development-Club/ncsuguessr',
    description:
      'React Native-based, geoguessr-inspired mobile game for locations at NC State',
    tags: ['TypeScript', 'React Native', 'AWS'],
  },
  {
    name: 'Rust Crate for wit.ai',
    url: 'https://crates.io/crates/wit_ai_rs',
    description:
      'Rust crate that provides access to the API for wit.ai, a cloud-based NLP service by Meta',
    tags: ['Rust'],
  },
  {
    name: 'Python Library for NC State Courses',
    url: 'https://pypi.org/project/ncsu-courses/',
    description:
      "Python library that scrapes NC State's website to provide data about current and past course offerings",
    tags: ['Python'],
  },
]

export interface Role {
  title: string
  dateRange?: string
  description?: string
  tags: string[]
}

export interface Experience {
  organization: string
  url: string
  // newest first
  roles: Role[]
}

export const experiences: Experience[] = [
  {
    organization: 'Lucid Software',
    url: 'https://lucid.co',
    roles: [
      {
        title: 'Software Engineer I',
        dateRange: 'August 2025 - Present',
        description:
          'Cleaning up more tech debt on the backend, modernizing e2e tests, and improving the build pipeline',
        tags: ['Scala', 'TypeScript'],
      },
      {
        title: 'Software Engineer Intern',
        dateRange: 'May 2025 - August 2025',
        description: 'Worked on cleaning up tech debt on the backend',
        tags: ['Scala'],
      },
    ],
  },
  {
    organization: 'NC State Computer Science Department',
    url: 'https://csc.ncsu.edu',
    roles: [
      {
        title: 'Lead Teaching Assistant',
        dateRange: 'Jan 2025 - Dec 2026',
        description:
          'Coordinated TAs, designed assignments, and created grading materials for multiple sections of an introductory Java-based course',
        tags: ['Java'],
      },
      {
        title: 'Teaching Assistant',
        dateRange: 'Aug 2024 - Jan 2025',
        description:
          'Graded assignments, held office hours, and provided guidance for students in an introductory Java-based course',
        tags: ['Java'],
      },
    ],
  },
  {
    organization: 'Epic Hire',
    url: 'https://epichire.com',
    roles: [
      {
        title: 'Fullstack Software Engineer Intern',
        dateRange: 'Jan 2025 - Apr 2025',
        description: 'Worked across the stack to develop user-facing features',
        tags: ['TypeScript', 'React', 'Next.js', 'Java', 'Spring Boot'],
      },
    ],
  },
  {
    organization: 'Carpool.School',
    url: 'https://carpool.school',
    roles: [
      {
        title: 'Backend Software Engineer Intern',
        dateRange: 'May 2024 - Aug 2024',
        description:
          'Worked with AWS backend infrastructure to build out analytics and billing features',
        tags: ['AWS', 'TypeScript'],
      },
    ],
  },
  {
    organization: 'NC State ArgLab',
    url: 'https://research.csc.ncsu.edu/arglab/',
    roles: [
      {
        title: 'Software Development Researcher',
        dateRange: 'Jan 2024 - Dec 2024',
        description:
          'Worked on improving performance for the Python backend for a real-time system',
        tags: ['Python'],
      },
    ],
  },
  {
    organization: 'NC State App Development Club',
    url: 'https://appdevncsu.notion.site/',
    roles: [
      {
        title: 'Member',
        dateRange: 'Aug 2026 - Dec 2026',
        description: 'Developed mobile apps using React Native',
        tags: ['TypeScript', 'React Native'],
      },
      {
        title: 'President',
        dateRange: 'Aug 2025 - Aug 2026',
        description:
          'Planned meetings, performed administrative tasks, and facilitated deployment of apps by setting up and maintaining infrastructure',
        tags: [],
      },
      {
        title: 'Treasurer',
        dateRange: 'Aug 2024 - Aug 2025',
        description: 'Managed club finances and documents',
        tags: [],
      },
      {
        title: 'Member',
        dateRange: 'Jan 2024 - Aug 2024',
        description:
          'Developed mobile apps for Android using Kotlin and Jetpack Compose',
        tags: ['Kotlin'],
      },
    ],
  },
]

export const tags = [
  'TypeScript',
  'React',
  'Python',
  'AWS',
  'Go',
  'Rust',
  'Scala',
  'React Native',
  'Next.js',
  'Tailwindcss',
  'Kubernetes',
  'Docker',
]
