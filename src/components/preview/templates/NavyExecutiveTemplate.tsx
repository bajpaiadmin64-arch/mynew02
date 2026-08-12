import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha, shadeColor } from '../../../utils/color'

export default function NavyExecutiveTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contactItems = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: density.headingMargin }}>
      <span style={{ width: 7, height: 18, background: accent, borderRadius: 1.5, flexShrink: 0 }} />
      <h3 style={{ fontSize: density.headingSize, fontWeight: 700, letterSpacing: 1.4, textTransform: 'uppercase', color: '#0f172a', margin: 0 }}>
        {children}
      </h3>
    </div>
  )

  const renderSection = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Summary</SectionHeading>
          <Paragraph text={data.summary} color="#334155" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Experience</SectionHeading>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 6, paddingLeft: 16, borderLeft: `3px solid ${withAlpha(accent, 0.35)}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, color: '#111827' }}>{e.jobTitle}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#475569', marginBottom: 3 }}>
                {[e.company, e.location].filter(Boolean).join(' · ')}
              </div>
              {e.responsibilities && (
                <Bullets text={e.responsibilities} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
                <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, color: '#111827' }}>{ed.degree}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatDateRange(ed.startDate, ed.endDate, false)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#475569' }}>
                {[ed.institution, ed.location, ed.grade].filter(Boolean).join(' · ')}
              </div>
              {ed.description && (
                <Paragraph text={ed.description} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
              <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5, color: '#111827' }}>{p.name}</div>
              {p.description && (
                <Paragraph text={p.description} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {(p.technologies || p.link || p.github) && (
                <div style={{ fontSize: density.baseFont - 1.5, color: '#475569', marginTop: 3 }}>
                  {[p.technologies, p.link, p.github].filter(Boolean).join(' · ')}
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => (
                <span
                  key={s.id}
                  style={{
                    fontSize: density.baseFont - 1,
                    padding: '3px 11px',
                    borderRadius: 999,
                    border: `1px solid ${withAlpha(accent, 0.4)}`,
                    background: withAlpha(accent, 0.06),
                    color: accent,
                    fontWeight: 600,
                  }}
                >
                  {s.name}
                </span>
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
              <div style={{ fontWeight: 600, fontSize: density.baseFont, color: '#111827' }}>
                <span style={{ color: accent }}>★</span> {a.title}
              </div>
              {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#475569', marginLeft: 20 }}>{a.detail}</div>}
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {data.interests
              .filter((i) => i.interest)
              .map((i) => (
                <span key={i.id} style={{ fontSize: density.baseFont - 1, color: '#334155', fontWeight: 500 }}>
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
        <header style={{ background: `linear-gradient(135deg, ${shadeColor(accent, -14)}, ${accent})`, color: '#fff', padding: '44px 52px 34px' }}>
          <h1 style={{ fontSize: 33, fontWeight: 700, margin: 0, letterSpacing: 0.3 }}>{c.fullName || 'Your Name'}</h1>
          <div style={{ width: 54, height: 3, background: 'rgba(255,255,255,0.7)', margin: '14px 0 12px' }} />
          <p style={{ fontSize: 15, margin: 0, color: 'rgba(255,255,255,0.92)', fontWeight: 500 }}>{c.title || 'Professional Title'}</p>
          {contactItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 8px', marginTop: 18 }}>
              {contactItems.map((item, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: 11,
                    padding: '3px 10px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: 'rgba(255,255,255,0.95)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </header>
        <main style={{ flex: '1 1 auto', padding: '28px 52px 34px', overflow: 'visible' }}>{ordered.map(renderSection)}</main>
      </div>
    </TemplateBase>
  )
}