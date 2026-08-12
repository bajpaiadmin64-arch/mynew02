import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha } from '../../../utils/color'

export default function MinimalTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contactItems = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <h3
      style={{
        fontSize: density.headingSize,
        fontWeight: 700,
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        color: '#111827',
        marginBottom: density.headingMargin,
        paddingBottom: density.headingMargin,
        borderBottom: '1px solid #e5e7eb',
      }}
    >
      {children}
    </h3>
  )

  const renderSection = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Summary</SectionHeading>
          <Paragraph text={data.summary} color="#374151" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Experience</SectionHeading>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#4b5563', marginBottom: 3 }}>
                {[e.company, e.location].filter(Boolean).join(' · ')}
              </div>
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {e.achievements && (
                <div style={{ marginTop: 3 }}>
                  <Bullets text={e.achievements} color={accent} size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
                </div>
              )}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'education' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Education</SectionHeading>
          {data.education.map((ed) => (
            <div key={ed.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{ed.degree}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(ed.startDate, ed.endDate, false)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#4b5563' }}>
                {[ed.institution, ed.location].filter(Boolean).join(' · ')}
                {ed.grade ? ` — ${ed.grade}` : ''}
              </div>
              {ed.description && (
                <Paragraph text={ed.description} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'skills' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Skills</SectionHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => (
                <span
                  key={s.id}
                  style={{
                    fontSize: density.baseFont - 1,
                    padding: '4px 12px',
                    borderRadius: 999,
                    border: `1px solid ${withAlpha(accent, 0.3)}`,
                    color: accent,
                    fontWeight: 600,
                    background: withAlpha(accent, 0.05),
                  }}
                >
                  {s.name}
                </span>
              ))}
          </div>
        </section>
      )
    }
    if (id === 'projects' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Projects</SectionHeading>
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{p.name}</div>
              {p.description && (
                <Paragraph text={p.description} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {(p.technologies || p.link || p.github) && (
                <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563', marginTop: 3 }}>
                  {[p.technologies, p.link, p.github].filter(Boolean).join(' · ')}
                </div>
              )}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'certifications' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Certifications</SectionHeading>
          {data.certifications.map((cer) => (
            <div key={cer.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 600, fontSize: density.baseFont }}>{cer.name}</div>
              <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>
                {[cer.organization, cer.issueDate, cer.credentialId].filter(Boolean).join(' · ')}
              </div>
            </div>
          ))}
        </section>
      )
    }
    if (id === 'achievements' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Achievements</SectionHeading>
          {data.achievements.map((a) => (
            <div key={a.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 600, fontSize: density.baseFont }}>{a.title}</div>
              {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>{a.detail}</div>}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'languages' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Languages</SectionHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {data.languages.map((l) => (
              <span key={l.id} style={{ fontSize: density.baseFont - 0.5 }}>
                <span style={{ fontWeight: 600, color: '#111827' }}>{l.language}</span>
                <span style={{ color: '#6b7280' }}>{l.proficiency ? ` — ${l.proficiency}` : ''}</span>
              </span>
            ))}
          </div>
        </section>
      )
    }
    if (id === 'interests' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Interests</SectionHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {data.interests
              .filter((i) => i.interest)
              .map((i) => (
                <span key={i.id} style={{ fontSize: density.baseFont - 1, color: '#374151' }}>
                  {i.interest}
                </span>
              ))}
          </div>
        </section>
      )
    }
    return null
  }

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
        <header style={{ padding: '46px 56px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 30, fontWeight: 700, margin: 0, color: '#111827', letterSpacing: 0.2 }}>{c.fullName || 'Your Name'}</h1>
          <p style={{ fontSize: 14, color: accent, fontWeight: 600, margin: '6px 0 14px' }}>{c.title || 'Professional Title'}</p>
          {contactItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px 14px', fontSize: 11.5, color: '#4b5563' }}>
              {contactItems.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          )}
          <div style={{ height: 1, background: '#e5e7eb', marginTop: 22 }} />
        </header>

        <main style={{ flex: '1 1 auto', padding: '24px 56px 32px', overflow: 'visible' }}>{ordered.map(renderSection)}</main>
      </div>
    </TemplateBase>
  )
}
