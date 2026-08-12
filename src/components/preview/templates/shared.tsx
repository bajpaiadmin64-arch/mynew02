import React from 'react'
import type { Customization, ResumeData, SectionId } from '../../../types/resume'
import { splitLines, parseTags } from '../../../utils/format'

export interface DensityScale {
  sectionGap: number
  itemGap: number
  lineHeight: number
  baseFont: number
  headingSize: number
  headingMargin: number
}

export function getDensity(density: Customization['density']): DensityScale {
  switch (density) {
    case 'compact':
      return { sectionGap: 14, itemGap: 6, lineHeight: 1.35, baseFont: 12.5, headingSize: 13, headingMargin: 4 }
    case 'spacious':
      return { sectionGap: 26, itemGap: 12, lineHeight: 1.6, baseFont: 13.5, headingSize: 14.5, headingMargin: 8 }
    default:
      return { sectionGap: 20, itemGap: 9, lineHeight: 1.5, baseFont: 13, headingSize: 13.5, headingMargin: 6 }
  }
}

export function sectionHasContent(data: ResumeData, id: SectionId): boolean {
  switch (id) {
    case 'summary':
      return data.summary.trim().length > 0
    case 'experience':
      return data.experience.some((e) => e.jobTitle || e.company)
    case 'education':
      return data.education.some((e) => e.degree || e.institution)
    case 'skills':
      return data.skills.some((s) => s.name)
    case 'projects':
      return data.projects.some((p) => p.name)
    case 'certifications':
      return data.certifications.some((c) => c.name)
    case 'achievements':
      return data.achievements.some((a) => a.title)
    case 'languages':
      return data.languages.some((l) => l.language)
    case 'interests':
      return data.interests.some((i) => i.interest)
    default:
      return false
  }
}

export function Bullets({ text, color = '#334155', size = 12.5, lineHeight = 1.5 }: { text: string; color?: string; size?: number; lineHeight?: number }) {
  const items = splitLines(text)
  if (items.length === 0) return null
  return (
    <div style={{ marginTop: 2 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', gap: 7, marginBottom: 3 }}>
          <span style={{ color, flexShrink: 0, fontSize: size, lineHeight }}>•</span>
          <span style={{ color, fontSize: size, lineHeight, flex: 1 }}>{item}</span>
        </div>
      ))}
    </div>
  )
}

export function Paragraph({ text, color = '#334155', size = 12.5, lineHeight = 1.5 }: { text: string; color?: string; size?: number; lineHeight?: number }) {
  const items = splitLines(text)
  if (items.length === 0) return null
  return (
    <div style={{ marginTop: 2 }}>
      {items.map((p, i) => (
        <p key={i} style={{ color, fontSize: size, lineHeight, margin: 0, marginBottom: i < items.length - 1 ? 6 : 0 }}>
          {p}
        </p>
      ))}
    </div>
  )
}

export function Tags({ text, color, textColor = '#ffffff', size = 11 }: { text: string; color: string; textColor?: string; size?: number }) {
  const items = parseTags(text)
  if (items.length === 0) return null
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
      {items.map((t, i) => (
        <span
          key={i}
          style={{
            background: color,
            color: textColor,
            fontSize: size,
            padding: '2px 8px',
            borderRadius: 4,
            fontWeight: 500,
          }}
        >
          {t}
        </span>
      ))}
    </div>
  )
}

export const TemplateBase: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="resume-page">{children}</div>
}
