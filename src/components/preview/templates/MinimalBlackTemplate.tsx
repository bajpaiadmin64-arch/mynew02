import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'

export default function MinimalBlackTemplate({ data, customization }: TemplateProps) {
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
        letterSpacing: 2.4,
        textTransform: 'uppercase',
        color: '#000',
        margin: 0,
        marginBottom: density.headingMargin,
      }}
    >
      {children}
    </h3>
  )

  const Rule = ({ thick = false }: { thick?: boolean }) => (
    <div style={{ borderTop: `${thick ? 3 : 1}px solid #111111`, margin: `${thick ? 14 : 8}px 0 12px` }} />
  )

  const renderSection = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Summary</SectionHeading>
          <Rule />
          <Paragraph text={data.summary} color="#111111" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Experience</SectionHeading>
          <Rule />
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, color: '#000' }}>{e.jobTitle}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563', whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: accent, fontWeight: 600, marginBottom: 3 }}>
                {[e.company, e.location].filter(Boolean).join(' · ')}
              </div>
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#111111" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
          <Rule />
          {data.education.map((ed) => (
            <div key={ed.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, color: '#000' }}>{ed.degree}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563', whiteSpace: 'nowrap' }}>
                  {formatDateRange(ed.startDate, ed.endDate, false)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#374151' }}>
                {[ed.institution, ed.location].filter(Boolean).join(' · ')}
                {ed.grade ? ` — ${ed.grade}` : ''}
              </div>
              {ed.description && (
                <Paragraph text={ed.description} color="#111111" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
          <Rule />
          <div style={{ fontSize: density.baseFont - 0.5, color: '#111111', lineHeight: density.lineHeight + 0.3 }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => s.name)
              .join('  /  ')}
          </div>
        </section>
      )
    }
    if (id === 'projects' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Projects</SectionHeading>
          <Rule />
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, color: '#000' }}>{p.name}</div>
              {p.description && (
                <Paragraph text={p.description} color="#111111" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
          <Rule />
          {data.certifications.map((cer) => (
            <div key={cer.id} style={{ marginBottom: density.itemGap, fontSize: density.baseFont - 0.5 }}>
              <span style={{ fontWeight: 700, color: '#000' }}>{cer.name}</span>
              {` — ${[cer.organization, cer.issueDate, cer.credentialId].filter(Boolean).join(', ')}`}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'achievements' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Achievements</SectionHeading>
          <Rule />
          {data.achievements.map((a) => (
            <div key={a.id} style={{ marginBottom: density.itemGap, fontSize: density.baseFont - 0.5, color: '#111111' }}>
              <span style={{ fontWeight: 700, color: '#000' }}>{a.title}</span>
              {a.detail ? ` — ${a.detail}` : ''}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'languages' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Languages</SectionHeading>
          <Rule />
          <div style={{ fontSize: density.baseFont - 0.5, color: '#111111' }}>
            {data.languages.map((l) => (l.proficiency ? `${l.language} (${l.proficiency})` : l.language)).join('  /  ')}
          </div>
        </section>
      )
    }
    if (id === 'interests' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Interests</SectionHeading>
          <Rule />
          <div style={{ fontSize: density.baseFont - 0.5, color: '#111111' }}>
            {data.interests
              .filter((i) => i.interest)
              .map((i) => i.interest)
              .join('  /  ')}
          </div>
        </section>
      )
    }
    return null
  }

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#111111', display: 'flex', flexDirection: 'column' }}>
        <header style={{ padding: '52px 60px 26px' }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, margin: 0, color: '#000', letterSpacing: -0.5, textTransform: 'uppercase' }}>
            {c.fullName || 'Your Name'}
          </h1>
          <p style={{ fontSize: 14, color: accent, fontWeight: 700, margin: '8px 0 16px', textTransform: 'uppercase', letterSpacing: 2 }}>
            {c.title || 'Professional Title'}
          </p>
          {contactItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', fontSize: 11.5, color: '#4b5563' }}>
              {contactItems.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          )}
          <Rule thick />
        </header>
        <main style={{ flex: '1 1 auto', padding: '6px 60px 36px', overflow: 'visible' }}>{ordered.map(renderSection)}</main>
      </div>
    </TemplateBase>
  )
}