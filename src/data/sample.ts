import type { ResumeData, ExperienceEntry, EducationEntry, ProjectEntry } from '../types/resume'

export const sampleExperience: ExperienceEntry[] = [
  {
    id: 'exp-1',
    jobTitle: 'Product Designer',
    company: 'Nova Labs',
    location: 'San Francisco, CA',
    startDate: '2022-03',
    endDate: '2025-01',
    currentlyWorking: false,
    responsibilities:
      'Led end-to-end design for a B2B analytics platform serving 40,000+ users.\nCollaborated with engineering to ship 12 major releases.\nEstablished a design system adopted across 3 product teams.',
    achievements:
      'Increased activation rate by 34% through onboarding redesign.\nReduced design-review time by 40% with new workflow tooling.',
  },
  {
    id: 'exp-2',
    jobTitle: 'UX Designer',
    company: 'Brightwave',
    location: 'Remote',
    startDate: '2020-06',
    endDate: '2022-02',
    currentlyWorking: false,
    responsibilities:
      'Designed mobile-first experiences for a fintech app with 200k downloads.\nRan 60+ usability tests and translated insights into actionable prototypes.',
    achievements: '',
  },
]

export const sampleEducation: EducationEntry[] = [
  {
    id: 'edu-1',
    degree: 'B.Des. in Interaction Design',
    institution: 'University of Design',
    location: 'Boston, MA',
    startDate: '2016-09',
    endDate: '2020-05',
    grade: 'GPA 3.8 / 4.0',
    description:
      'Graduated with honors. Focus on human-centered design, prototyping and research methods.',
  },
]

export const sampleProjects: ProjectEntry[] = [
  {
    id: 'prj-1',
    name: 'FitTrack Mobile App',
    description: 'A habit-tracking app concept built and validated with 5,000 test users.',
    technologies: 'Figma, React Native, Firebase',
    link: 'https://fittrack.example.com',
    github: 'https://github.com/example/fittrack',
  },
]

export const sampleData: ResumeData = {
  contact: {
    fullName: 'Alexandra Morgan',
    title: 'Senior Product Designer',
    phone: '+1 (415) 555-0132',
    email: 'alex.morgan@email.com',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexmorgan',
    github: 'github.com/alexmorgan',
    portfolio: 'alexmorgan.design',
    photo: '',
  },
  summary:
    'Senior Product Designer with 7+ years of experience crafting intuitive digital products. Proven track record of turning complex problems into elegant, business-impacting solutions across SaaS and fintech. Passionate about design systems, accessibility and data-informed decision-making.',
  education: sampleEducation,
  experience: sampleExperience,
  skills: [
    { id: 'sk-1', name: 'Product Design', level: 5 },
    { id: 'sk-2', name: 'UX Research', level: 4 },
    { id: 'sk-3', name: 'Design Systems', level: 5 },
    { id: 'sk-4', name: 'Prototyping', level: 4 },
    { id: 'sk-5', name: 'Figma', level: 5 },
    { id: 'sk-6', name: 'Usability Testing', level: 4 },
  ],
  projects: sampleProjects,
  certifications: [
    {
      id: 'cer-1',
      name: 'Certified Usability Analyst',
      organization: 'HFI',
      issueDate: '2021-08',
      credentialId: 'CUA-88213',
      credentialUrl: 'https://cua.example.com/verify',
    },
  ],
  languages: [
    { id: 'lang-1', language: 'English', proficiency: 'Native' },
    { id: 'lang-2', language: 'Spanish', proficiency: 'Professional' },
    { id: 'lang-3', language: 'French', proficiency: 'Conversational' },
  ],
  achievements: [
    { id: 'ach-1', title: 'Design Excellence Award', detail: 'Recognized among 300 designers for outstanding product work.' },
    { id: 'ach-2', title: 'Hackathon Winner', detail: 'First place, 48-hour design sprint with 60 teams.' },
  ],
  interests: [
    { id: 'int-1', interest: 'Photography' },
    { id: 'int-2', interest: 'Rock Climbing' },
    { id: 'int-3', interest: 'Open Source' },
  ],
}
