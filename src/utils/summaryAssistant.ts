import type { ResumeData } from '../types/resume'

const ACTION_WORDS = [
  'delivered', 'led', 'built', 'designed', 'improved', 'increased', 'optimized', 'launched',
  'automated', 'streamlined', 'drove', 'achieved', 'created', 'developed', 'managed', 'mentored',
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateSummarySuggestion(data: ResumeData): string {
  const c = data.contact
  const name = c.fullName.split(' ')[0] || 'I'
  const title = c.title || 'professional'
  const years = data.experience.length
  const topSkill = data.skills.find((s) => s.name)?.name
  const skills = data.skills
    .filter((s) => s.name)
    .slice(0, 4)
    .map((s) => s.name)
  const topCompany = data.experience.find((e) => e.company)?.company
  const domain = topCompany ? `, including ${topCompany}` : ''

  const experienceBit =
    years === 0
      ? 'Recent graduate with strong academic grounding and hands-on project experience'
      : `${years} year${years > 1 ? 's' : ''} of professional experience${domain}`

  const skillBit = skills.length > 0 ? ` Skilled in ${skills.join(', ')}.` : ''
  const valueBit = data.projects.length > 0 ? ` Delivered measurable impact across ${data.projects.length} project${data.projects.length > 1 ? 's' : ''}.` : ''

  const templates = [
    `${name} is a ${title} with ${experienceBit}. Known for a methodical, results-driven approach and strong communication skills${skillBit}${valueBit} Committed to continuous growth and delivering high-quality work.`,
    `Driven ${title} with a proven ability to ${pick(ACTION_WORDS)} outcomes that matter. ${experienceBit.charAt(0).toUpperCase() + experienceBit.slice(1)}${skillBit}${valueBit} Seeking to contribute energy, expertise and initiative to a fast-paced team.`,
    `${title} with ${experienceBit}${domain}. Combines ${skills.length ? `strong ${skills.slice(0, 2).join(' and ')} capabilities` : 'strong analytical skills'} with attention to detail${valueBit} Dedicated to solving complex problems and adding value from day one.`,
  ]

  if (topSkill && topSkill.toLowerCase() === 'design') {
    templates.push(
      `${name} is a ${title} who turns user insights into elegant, intuitive experiences. ${experienceBit}${skillBit} With a portfolio of work that balances creativity and usability, ${name} thrives in collaborative, cross-functional environments.`
    )
  }

  return pick(templates)
}

export function improveSummary(current: string, data: ResumeData): string {
  const suggestion = generateSummarySuggestion(data)
  if (current.trim().length < 60) return suggestion
  return `${current.trim()}\n\n${suggestion}`
}
