import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'

export default function CorporateTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contactItems = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <div style={{ marginBottom: density.headingMargin }}>
      <h3 style={{ fontSize: density.headingSize, fontWeight: 700, letterSpacing: 1.4, textTransform: 'uppercase', color: '#111827', margin: 0 }}>
        {children}
      </h3>
      <div style={{ height: 2, background: accent, marginTop: 5, width: 48 }} />
    </div>
  )

  const renderSection = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Professional Summary</SectionHeading>
          <Paragraph text={data.summary} color="#333333" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Work Experience</SectionHeading>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 5, borderBottom: '1px solid #e5e7eb', paddingBottom: density.itemGap + 2 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</span>
                  <span style={{ color: '#4b5563', fontSize: density.baseFont - 0.5 }}>{e.company ? `  ·  ${e.company}` : ''}</span>
                </div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              {e.location && <div style={{ fontSize: density.baseFont - 1.5, color: '#6b7280', marginTop: 1 }}>{e.location}</div>}
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#333333" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
                {[ed.institution, ed.location, ed.grade].filter(Boolean).join(' · ')}
              </div>
              {ed.description && (
                <Paragraph text={ed.description} color="#333333" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 24px' }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: density.baseFont - 0.5 }}>
                  <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: 2, background: accent }} />
                  <span style={{ flex: '1 1 auto', color: '#333333', fontWeight: 500 }}>{s.name}</span>
                </div>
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
                <Paragraph text={p.description} color="#333333" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
            <div key={cer.id} style={{ marginBottom: density.itemGap, display: 'flex', gap: 8 }}>
              <span style={{ color: accent, fontWeight: 700 }}>›</span>
              <div>
                <span style={{ fontWeight: 600, fontSize: density.baseFont }}>{cer.name}</span>
                <span style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>
                  {` — ${[cer.organization, cer.issueDate, cer.credentialId].filter(Boolean).join(' · ')}`}
                </span>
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
            <div key={a.id} style={{ marginBottom: density.itemGap, display: 'flex', gap: 8 }}>
              <span style={{ color: accent, fontWeight: 700 }}>›</span>
              <div>
                <span style={{ fontWeight: 600, fontSize: density.baseFont }}>{a.title}</span>
                {a.detail ? <span style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>{` — ${a.detail}`}</span> : null}
              </div>
            </div>
          ))}
        </section>
      )
    }
    if (id === 'languages' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Languages</SectionHeading>
          <div style={{ display: 'flex', gap: 24 }}>
            {data.languages.map((l) => (
              <span key={l.id} style={{ fontSize: density.baseFont - 0.5 }}>
                <span style={{ fontWeight: 600 }}>{l.language}</span>
                {l.proficiency ? <span style={{ color: '#6b7280' }}>{` — ${l.proficiency}`}</span> : null}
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
                <span key={i.id} style={{ fontSize: density.baseFont - 1, color: '#333333' }}>{i.interest}</span>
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
        <header style={{ padding: '44px 56px 20px', textAlign: 'center', borderBottom: `3px solid ${accent}`, margin: '0 56px 0' }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, color: '#111827', letterSpacing: 0.3 }}>{c.fullName || 'Your Name'}</h1>
          <p style={{ fontSize: 13.5, color: accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, margin: '6px 0 12px' }}>
            {c.title || 'Professional Title'}
          </p>
          {contactItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px 14px', fontSize: 11.5, color: '#4b5563' }}>
              {contactItems.map((item, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  {item}
                  {i < contactItems.length - 1 && <span style={{ color: '#cbd5e1' }}>|</span>}
                </span>
              ))}
            </div>
          )}
        </header>

        <main style={{ flex: '1 1 auto', padding: '26px 56px 34px', overflow: 'visible' }}>{ordered.map(renderSection)}</main>
      </div>
    </TemplateBase>
  )
}