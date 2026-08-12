import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha, shadeColor } from '../../../utils/color'

const SERIF = `'Playfair Display', Georgia, serif`

export default function ElegantTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contacts = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontFamily: SERIF, fontSize: density.headingSize + 1, fontWeight: 700, color: accent, marginBottom: density.headingMargin, letterSpacing: 0.3 }}>
      {children}
      <span style={{ display: 'block', width: 36, height: 2, background: accent, marginTop: 4 }} />
    </h3>
  )

  const renderMain = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Profile</SectionHeading>
          <Paragraph text={data.summary} color="#3f3f46" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Experience</SectionHeading>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 4 }}>
              <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontFamily: SERIF, fontStyle: 'italic', letterSpacing: 0.3 }}>
                {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
              </div>
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, marginTop: 1 }}>{e.jobTitle}</div>
              <div style={{ fontSize: density.baseFont - 1, color: '#6b7280', marginBottom: 3 }}>
                {[e.company, e.location].filter(Boolean).join(' · ')}
              </div>
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#3f3f46" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
              <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontFamily: SERIF, fontStyle: 'italic' }}>
                {formatDateRange(ed.startDate, ed.endDate, false)}
              </div>
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, marginTop: 1 }}>{ed.degree}</div>
              <div style={{ fontSize: density.baseFont - 1, color: '#6b7280' }}>
                {[ed.institution, ed.location, ed.grade].filter(Boolean).join(' · ')}
              </div>
              {ed.description && (
                <Paragraph text={ed.description} color="#3f3f46" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{p.name}</div>
              {p.description && (
                <Paragraph text={p.description} color="#3f3f46" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {(p.technologies || p.link || p.github) && (
                <div style={{ fontSize: density.baseFont - 1.5, color: '#6b7280', marginTop: 3 }}>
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
              <div style={{ fontSize: density.baseFont - 1.5, color: '#6b7280' }}>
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
            <div key={a.id} style={{ marginBottom: density.itemGap, display: 'flex', gap: 8 }}>
              <span style={{ fontFamily: SERIF, color: accent, fontSize: density.baseFont + 2, lineHeight: density.lineHeight }}>◆</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: density.baseFont }}>{a.title}</div>
                {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#6b7280' }}>{a.detail}</div>}
              </div>
            </div>
          ))}
        </section>
      )
    }
    return null
  }

  const renderSide = (id: string): ReactNode => {
    if (id === 'skills' && sectionHasContent(data, id)) {
      return (
        <div key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Expertise</SectionHeading>
          {data.skills
            .filter((s) => s.name)
            .map((s) => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, fontSize: density.baseFont - 0.5 }}>
                <span style={{ color: '#3f3f46', fontWeight: 500 }}>{s.name}</span>
                <span style={{ color: accent, letterSpacing: 1 }}>
                  {'◆'.repeat(s.level)}
                  <span style={{ color: '#e4e4e7' }}>{'◆'.repeat(Math.max(0, 5 - s.level))}</span>
                </span>
              </div>
            ))}
        </div>
      )
    }
    if (id === 'languages' && sectionHasContent(data, id)) {
      return (
        <div key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Languages</SectionHeading>
          {data.languages.map((l) => (
            <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: density.baseFont - 0.5 }}>
              <span style={{ color: '#3f3f46', fontWeight: 500 }}>{l.language}</span>
              <span style={{ color: '#71717a' }}>{l.proficiency}</span>
            </div>
          ))}
        </div>
      )
    }
    if (id === 'interests' && sectionHasContent(data, id)) {
      return (
        <div key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Interests</SectionHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {data.interests
              .filter((i) => i.interest)
              .map((i) => (
                <span
                  key={i.id}
                  style={{
                    fontSize: density.baseFont - 1.5,
                    color: '#3f3f46',
                    border: `1px solid ${withAlpha(accent, 0.35)}`,
                    borderRadius: 3,
                    padding: '2px 8px',
                    background: withAlpha(accent, 0.04),
                  }}
                >
                  {i.interest}
                </span>
              ))}
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
        <header style={{ background: `linear-gradient(135deg, ${accent}, ${shadeColor(accent, 30)})`, color: '#fff', padding: '40px 52px 34px' }}>
          <h1 style={{ fontFamily: SERIF, fontSize: 34, fontWeight: 700, margin: 0, letterSpacing: 0.4 }}>{c.fullName || 'Your Name'}</h1>
          <p style={{ fontSize: 15, margin: '8px 0 14px', fontFamily: SERIF, fontStyle: 'italic', color: 'rgba(255,255,255,0.92)' }}>
            {c.title || 'Professional Title'}
          </p>
          <div style={{ width: 60, height: 3, background: 'rgba(255,255,255,0.85)' }} />
          {contacts.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', marginTop: 16, fontSize: 11.5, color: 'rgba(255,255,255,0.9)' }}>
              {contacts.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          )}
        </header>

        <div style={{ flex: '1 1 auto', display: 'flex' }}>
          <main style={{ flex: '1 1 auto', padding: '28px 32px 28px 52px', overflow: 'visible' }}>
            {ordered.map(renderMain)}
          </main>
          <aside style={{ width: 230, flexShrink: 0, background: '#fafaf9', padding: '28px 28px 28px 30px', overflow: 'visible', borderLeft: '1px solid #e7e5e4' }}>
            {ordered.map(renderSide)}
          </aside>
        </div>
      </div>
    </TemplateBase>
  )
}