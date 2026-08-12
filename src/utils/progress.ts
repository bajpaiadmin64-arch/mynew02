import type { ResumeData } from '../types/resume'
import { sectionHasContent } from '../components/preview/templates/shared'

const SECTION_WEIGHTS: Record<string, number> = {
  contact: 20,
  summary: 10,
  experience: 15,
  education: 12,
  skills: 12,
  projects: 10,
  certifications: 7,
  languages: 6,
  achievements: 4,
  interests: 4,
}

export function computeProgress(data: ResumeData): number {
  let score = 0
  const c = data.contact
  const contactFields = [c.fullName, c.title, c.phone, c.email, c.location]
  const filled = contactFields.filter(Boolean).length
  score += (filled / contactFields.length) * SECTION_WEIGHTS.contact

  if (sectionHasContent(data, 'summary')) score += SECTION_WEIGHTS.summary
  if (sectionHasContent(data, 'experience')) score += SECTION_WEIGHTS.experience
  if (sectionHasContent(data, 'education')) score += SECTION_WEIGHTS.education
  if (sectionHasContent(data, 'skills')) score += SECTION_WEIGHTS.skills
  if (sectionHasContent(data, 'projects')) score += SECTION_WEIGHTS.projects
  if (sectionHasContent(data, 'certifications')) score += SECTION_WEIGHTS.certifications
  if (sectionHasContent(data, 'languages')) score += SECTION_WEIGHTS.languages
  if (sectionHasContent(data, 'achievements')) score += SECTION_WEIGHTS.achievements
  if (sectionHasContent(data, 'interests')) score += SECTION_WEIGHTS.interests

  return Math.min(100, Math.round(score))
}
