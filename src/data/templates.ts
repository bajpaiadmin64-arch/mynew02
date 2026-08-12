export type TemplateCategory = 'modern' | 'corporate' | 'creative' | 'students' | 'experienced'

export interface TemplateMeta {
  id: string
  name: string
  description: string
  atsFriendly: boolean
  accent: string
  bestFor: string
  category: TemplateCategory
}

export const CATEGORY_LABELS: Record<TemplateCategory, string> = {
  modern: 'Modern',
  corporate: 'Corporate',
  creative: 'Creative',
  students: 'Students',
  experienced: 'Experienced',
}

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'executive',
    name: 'Executive Pro',
    description: 'Bold header band with refined serif headings. Ideal for senior roles and leadership positions.',
    atsFriendly: false,
    accent: '#1e3a5f',
    bestFor: 'Senior & leadership roles',
    category: 'experienced',
  },
  {
    id: 'modern',
    name: 'Modern Sidebar',
    description: 'Colorful sidebar with photo and skill bars. A contemporary two-column design that stands out.',
    atsFriendly: false,
    accent: '#2450e2',
    bestFor: 'Creatives, marketers & product',
    category: 'modern',
  },
  {
    id: 'minimal',
    name: 'Premium Clean',
    description: 'A clean, airy single-column layout with thin rules and generous whitespace.',
    atsFriendly: true,
    accent: '#334155',
    bestFor: 'Designers & writers',
    category: 'modern',
  },
  {
    id: 'corporate',
    name: 'Corporate Elite',
    description: 'A classic centered header with understated section rules. Trusted, familiar and safe.',
    atsFriendly: true,
    accent: '#0f4c81',
    bestFor: 'Finance, consulting & banking',
    category: 'corporate',
  },
  {
    id: 'elegant',
    name: 'Elegant Classic',
    description: 'Serif typography with a refined accent band. Sophisticated and understated.',
    atsFriendly: false,
    accent: '#7c2d12',
    bestFor: 'Legal, editorial & luxury',
    category: 'experienced',
  },
  {
    id: 'creative',
    name: 'Creative Professional',
    description: 'An asymmetric layout with bold accent blocks and skill tags. Stands out with taste.',
    atsFriendly: false,
    accent: '#7c3aed',
    bestFor: 'Agencies & startups',
    category: 'creative',
  },
  {
    id: 'professional',
    name: 'Professional Two-Column',
    description: 'A balanced two-column layout with a clean sidebar. Versatile across industries.',
    atsFriendly: false,
    accent: '#0e7490',
    bestFor: 'General professional use',
    category: 'corporate',
  },
  {
    id: 'ats',
    name: 'ATS Simple',
    description: 'Optimized for applicant tracking systems: single column, standard headings, zero graphics.',
    atsFriendly: true,
    accent: '#111827',
    bestFor: 'Recruiters & ATS systems',
    category: 'corporate',
  },
  {
    id: 'student',
    name: 'Student Pro',
    description: 'Education-first layout with projects and achievements. Perfect for freshers and graduates.',
    atsFriendly: true,
    accent: '#0f766e',
    bestFor: 'Students & freshers',
    category: 'students',
  },
  {
    id: 'tech',
    name: 'Tech Professional',
    description: 'Sidebar skills with progress bars and a modern mono-accent header. Built for developers.',
    atsFriendly: false,
    accent: '#2563eb',
    bestFor: 'Developers & engineers',
    category: 'modern',
  },
  {
    id: 'minimal-black',
    name: 'Minimal Black',
    description: 'Bold monochrome single-column layout. Black type, hairline rules and striking contrast.',
    atsFriendly: true,
    accent: '#0a0a0a',
    bestFor: 'Minimalists & design-led roles',
    category: 'modern',
  },
  {
    id: 'navy-executive',
    name: 'Navy Executive',
    description: 'A commanding navy header band with a clean single-column body. Authoritative and refined.',
    atsFriendly: false,
    accent: '#0d1729',
    bestFor: 'Management & leadership',
    category: 'corporate',
  },
  {
    id: 'modern-professional',
    name: 'Modern Professional',
    description: 'Contemporary single column with accent section markers and pill-style skill tags.',
    atsFriendly: false,
    accent: '#2450e2',
    bestFor: 'Mid-level & cross-industry roles',
    category: 'modern',
  },
  {
    id: 'business-executive',
    name: 'Business Executive',
    description: 'Classic centered header with serif name and a two-column body. Built for business credibility.',
    atsFriendly: false,
    accent: '#1e3a5f',
    bestFor: 'Business, sales & operations',
    category: 'corporate',
  },
  {
    id: 'fresh-graduate',
    name: 'Fresh Graduate',
    description: 'A friendly, education-first layout with skill bars and project highlights for new grads.',
    atsFriendly: false,
    accent: '#0d9488',
    bestFor: 'Recent graduates & internships',
    category: 'students',
  },
]

export function getTemplate(id: string): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]
}

export type TemplateFilterId = 'all' | 'ats' | TemplateCategory

export const TEMPLATE_FILTERS: { id: TemplateFilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ats', label: 'ATS Friendly' },
  { id: 'modern', label: 'Modern' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'creative', label: 'Creative' },
  { id: 'students', label: 'Students' },
  { id: 'experienced', label: 'Experienced' },
]

export function filterTemplates(filter: TemplateFilterId, query: string): TemplateMeta[] {
  const q = query.trim().toLowerCase()
  return TEMPLATES.filter((t) => {
    if (filter === 'ats' && !t.atsFriendly) return false
    if (filter !== 'all' && filter !== 'ats' && t.category !== filter) return false
    if (!q) return true
    const haystack = `${t.name} ${t.description} ${t.bestFor} ${CATEGORY_LABELS[t.category]} ${t.atsFriendly ? 'ATS friendly' : ''}`.toLowerCase()
    return haystack.includes(q)
  })
}
