import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange, initials } from '../../../utils/format'
import { withAlpha } from '../../../utils/color'

export default function StudentTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contacts = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <div style={{ marginBottom: density.headingMargin }}>
      <h3 style={{ fontSize: density.headingSize, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: '#134e4a', margin: 0 }}>
        {children}
      </h3>
      <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${accent}, ${withAlpha(accent, 0.3)})`, marginTop: 4 }} />
    </div>
  )

  const renderSection = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Objective</SectionHeading>
          <Paragraph text={data.summary} color="#334155" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'education' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Education</SectionHeading>
          {data.education.map((ed) => (
            <div key={ed.id} style={{ marginBottom: density.itemGap + 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{ed.degree}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {formatDateRange(ed.startDate, ed.endDate, false)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#475569', marginBottom: 2 }}>
                {[ed.institution, ed.location].filter(Boolean).join(' · ')}
              </div>
              {ed.grade && (
                <span style={{ display: 'inline-block', fontSize: density.baseFont - 1.5, fontWeight: 700, color: accent, background: withAlpha(accent, 0.1), padding: '1px 8px', borderRadius: 4 }}>
                  {ed.grade}
                </span>
              )}
              {ed.description && (
                <Paragraph text={ed.description} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Experience & Internships</SectionHeading>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#475569', marginBottom: 3 }}>
                {[e.company, e.location].filter(Boolean).join(' · ')}
              </div>
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
            </div>
          ))}
        </section>
      )
    }
    if (id === 'projects' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Projects</SectionHeading>
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>
                {p.name}
                {p.github ? <span style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, marginLeft: 8 }}>{p.github}</span> : null}
              </div>
              {p.description && (
                <Paragraph text={p.description} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {p.technologies && (
                <div style={{ fontSize: density.baseFont - 1.5, color: '#475569', marginTop: 2 }}>
                  <span style={{ fontWeight: 700, color: accent }}>Tech: </span>
                  {p.technologies}
                </div>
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 20px' }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => (
                <div key={s.id} style={{ fontSize: density.baseFont - 0.5, color: '#334155', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: accent }}>✔</span>
                  <span style={{ flex: '1 1 auto', fontWeight: 500 }}>{s.name}</span>
                </div>
              ))}
          </div>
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
              <div style={{ fontSize: density.baseFont - 1.5, color: '#475569' }}>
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
              <div style={{ fontWeight: 600, fontSize: density.baseFont }}>
                <span style={{ color: accent }}>★</span> {a.title}
              </div>
              {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#475569', marginLeft: 22 }}>{a.detail}</div>}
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
                <span style={{ fontWeight: 700 }}>{l.language}</span>
                {l.proficiency ? <span style={{ color: '#64748b' }}>{` — ${l.proficiency}`}</span> : null}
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {data.interests
              .filter((i) => i.interest)
              .map((i) => (
                <span key={i.id} style={{ fontSize: density.baseFont - 1.5, color: '#334155', border: `1px solid ${withAlpha(accent, 0.4)}`, borderRadius: 999, padding: '2px 10px', background: withAlpha(accent, 0.05), fontWeight: 500 }}>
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
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1e293b', display: 'flex', flexDirection: 'column' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '32px 48px 20px', background: 'linear-gradient(90deg, #f0fdfa, #ffffff)' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, color: '#134e4a' }}>{c.fullName || 'Your Name'}</h1>
            <p style={{ fontSize: 13.5, color: accent, fontWeight: 700, margin: '4px 0 10px', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              {c.title || 'Student / Fresher'}
            </p>
            <div style={{ fontSize: 11.5, color: '#475569', display: 'flex', flexWrap: 'wrap', gap: '3px 12px' }}>
              {contacts.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          </div>
          {c.photo ? (
            <img src={c.photo} alt="profile" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${accent}` }} />
          ) : (
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: withAlpha(accent, 0.12), color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800 }}>
              {initials(c.fullName)}
            </div>
          )}
        </header>

        <main style={{ flex: '1 1 auto', padding: '22px 48px 30px', overflow: 'visible' }}>{ordered.map(renderSection)}</main>
      </div>
    </TemplateBase>
  )
}