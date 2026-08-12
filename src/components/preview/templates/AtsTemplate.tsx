import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'

const ATS_FONT = `'Noto Sans', 'Inter', 'Roboto', Arial, Helvetica, sans-serif`

export default function AtsTemplate({ data, customization }: TemplateProps) {
  const density = getDensity(customization.density)
  const c = data.contact
  const ordered = customization.sectionOrder

  const contactItems = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontSize: density.headingSize, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, color: '#000', margin: 0 }}>
      {children}
    </h3>
  )

  const SectionRule = () => <div style={{ borderBottom: '1.5px solid #000', margin: '3px 0 8px' }} />

  const renderSection = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Professional Summary</SectionHeading>
          <SectionRule />
          <Paragraph text={data.summary} color="#000" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Work Experience</SectionHeading>
          <SectionRule />
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</div>
                <div style={{ fontSize: density.baseFont - 1, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 0.5, fontWeight: 600 }}>
                {[e.company, e.location].filter(Boolean).join(', ')}
              </div>
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#000" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {e.achievements && (
                <div style={{ marginTop: 2 }}>
                  <Bullets text={e.achievements} color="#000" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
          <SectionRule />
          {data.education.map((ed) => (
            <div key={ed.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{ed.degree}</div>
                <div style={{ fontSize: density.baseFont - 1, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(ed.startDate, ed.endDate, false)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 0.5, fontWeight: 600 }}>
                {[ed.institution, ed.location].filter(Boolean).join(', ')}
              </div>
              {ed.grade && <div style={{ fontSize: density.baseFont - 1 }}>Grade / GPA: {ed.grade}</div>}
              {ed.description && (
                <Paragraph text={ed.description} color="#000" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
          <SectionRule />
          <div style={{ fontSize: density.baseFont - 0.5, color: '#000', lineHeight: density.lineHeight + 0.2 }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => s.name)
              .join(', ')}
          </div>
        </section>
      )
    }
    if (id === 'projects' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Projects</SectionHeading>
          <SectionRule />
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 700, fontSize: density.baseFont }}>{p.name}</div>
              {p.description && (
                <Paragraph text={p.description} color="#000" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {(p.technologies || p.link || p.github) && (
                <div style={{ fontSize: density.baseFont - 1 }}>
                  {[p.technologies, p.link, p.github].filter(Boolean).join(' | ')}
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
          <SectionRule />
          {data.certifications.map((cer) => (
            <div key={cer.id} style={{ marginBottom: density.itemGap, fontSize: density.baseFont - 0.5 }}>
              <span style={{ fontWeight: 700 }}>{cer.name}</span>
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
          <SectionRule />
          {data.achievements.map((a) => (
            <div key={a.id} style={{ marginBottom: density.itemGap, fontSize: density.baseFont - 0.5 }}>
              <span style={{ fontWeight: 700 }}>{a.title}</span>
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
          <SectionRule />
          <div style={{ fontSize: density.baseFont - 0.5 }}>
            {data.languages
              .map((l) => (l.proficiency ? `${l.language} (${l.proficiency})` : l.language))
              .join(', ')}
          </div>
        </section>
      )
    }
    if (id === 'interests' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Interests</SectionHeading>
          <SectionRule />
          <div style={{ fontSize: density.baseFont - 0.5 }}>
            {data.interests
              .filter((i) => i.interest)
              .map((i) => i.interest)
              .join(', ')}
          </div>
        </section>
      )
    }
    return null
  }

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: ATS_FONT, color: '#000', display: 'flex', flexDirection: 'column' }}>
        <header style={{ padding: '36px 48px 18px', borderBottom: '2px solid #000' }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{c.fullName || 'Your Name'}</h1>
          <p style={{ fontSize: 13.5, fontWeight: 600, margin: '4px 0 8px' }}>{c.title || 'Professional Title'}</p>
          {contactItems.length > 0 && (
            <div style={{ fontSize: 11, display: 'flex', flexWrap: 'wrap', gap: '3px 0' }}>
              {contactItems.map((item, i) => (
                <span key={i} style={{ marginRight: 8 }}>
                  {item}
                  {i < contactItems.length - 1 ? '  |' : ''}
                </span>
              ))}
            </div>
          )}
        </header>

        <main style={{ flex: '1 1 auto', padding: '20px 48px 28px', overflow: 'visible' }}>
          {ordered.map(renderSection)}
          <p style={{ fontSize: 0.1, color: 'transparent' }}>·</p>
        </main>
      </div>
    </TemplateBase>
  )
}