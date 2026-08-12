export interface ContactInfo {
  fullName: string
  title: string
  phone: string
  email: string
  location: string
  linkedin: string
  github: string
  portfolio: string
  photo: string
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  location: string
  startDate: string
  endDate: string
  grade: string
  description: string
}

export interface ExperienceEntry {
  id: string
  jobTitle: string
  company: string
  location: string
  startDate: string
  endDate: string
  currentlyWorking: boolean
  responsibilities: string
  achievements: string
}

export interface SkillEntry {
  id: string
  name: string
  level: number
}

export interface ProjectEntry {
  id: string
  name: string
  description: string
  technologies: string
  link: string
  github: string
}

export interface CertificationEntry {
  id: string
  name: string
  organization: string
  issueDate: string
  credentialId: string
  credentialUrl: string
}

export interface LanguageEntry {
  id: string
  language: string
  proficiency: string
}

export interface AchievementEntry {
  id: string
  title: string
  detail: string
}

export interface InterestEntry {
  id: string
  interest: string
}

export interface ResumeData {
  contact: ContactInfo
  summary: string
  education: EducationEntry[]
  experience: ExperienceEntry[]
  skills: SkillEntry[]
  projects: ProjectEntry[]
  certifications: CertificationEntry[]
  languages: LanguageEntry[]
  achievements: AchievementEntry[]
  interests: InterestEntry[]
}

export type FontKey =
  | 'Inter'
  | 'Roboto'
  | 'Lato'
  | 'Open Sans'
  | 'Poppins'
  | 'Merriweather'
  | 'Playfair Display'
  | 'Source Serif 4'
  | 'Raleway'
  | 'Noto Sans'

export type LayoutDensity = 'compact' | 'balanced' | 'spacious'

export interface Customization {
  templateId: string
  color: string
  font: FontKey
  density: LayoutDensity
  sectionOrder: SectionId[]
}

export type SectionId =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'languages'
  | 'interests'

export const SECTION_LABELS: Record<SectionId, string> = {
  summary: 'Professional Summary',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  achievements: 'Achievements',
  languages: 'Languages',
  interests: 'Interests',
}

export const DEFAULT_SECTION_ORDER: SectionId[] = [
  'summary',
  'experience',
  'education',
  'skills',
  'projects',
  'certifications',
  'achievements',
  'languages',
  'interests',
]

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  text: string
}

export const emptyContact: ContactInfo = {
  fullName: '',
  title: '',
  phone: '',
  email: '',
  location: '',
  linkedin: '',
  github: '',
  portfolio: '',
  photo: '',
}

export function createEmptyResume(): ResumeData {
  return {
    contact: { ...emptyContact },
    summary: '',
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    achievements: [],
    interests: [],
  }
}
