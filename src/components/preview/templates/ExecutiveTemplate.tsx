import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha } from '../../../utils/color'

const SERIF = `'Merriweather', Georgia, serif`

export default function ExecutiveTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact

  const contacts = [
    c.phone,
    c.email,
    c.location,
    c.linkedin,
    c.github,
    c.portfolio,
  ].filter(Boolean)

  const ordered = customization.sectionOrder

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <h3
      style={{
        fontFamily: SERIF,
        fontSize: density.headingSize + 1,
        fontWeight: 700,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
        color: accent,
        marginBottom: density.headingMargin,
        paddingBottom: 4,
        borderBottom: `2px solid ${withAlpha(accent, 0.25)}`,
      }}
    >
      {children}
    </h3>
  )

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
        <header style={{ background: accent, color: '#fff', padding: '40px 48px 32px' }}>
          <h1 style={{ fontFamily: SERIF, fontSize: 34, fontWeight: 700, margin: 0, letterSpacing: 0.3 }}>
            {c.fullName || 'Your Full Name'}
          </h1>
          <div style={{ fontSize: 16, marginTop: 6, color: 'rgba(255,255,255,0.92)', fontWeight: 500 }}>
            {c.title || 'Professional Title'}
          </div>
          {contacts.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', marginTop: 16, fontSize: 11.5 }}>
              {contacts.map((item, i) => (
                <span key={i} style={{ color: 'rgba(255,255,255,0.9)' }}>
                  {item}
                </span>
              ))}
            </div>
          )}
        </header>

        <div style={{ flex: '1 1 auto', display: 'flex' }}>
          <main style={{ flex: '1 1 auto', padding: '26px 32px 26px 48px', overflow: 'visible' }}>
            {ordered.map((id) => {
              if (id === 'summary' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <SectionHeading>Professional Summary</SectionHeading>
                    <Paragraph text={data.summary} color="#374151" size={density.baseFont} lineHeight={density.lineHeight} />
                  </section>
                )
              }
              if (id === 'experience' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <SectionHeading>Professional Experience</SectionHeading>
                    {data.experience.map((e) => (
                      <div key={e.id} style={{ marginBottom: density.itemGap + 6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                          <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</div>
                          <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                            {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                          </div>
                        </div>
                        <div style={{ fontSize: density.baseFont - 1, color: '#4b5563', fontStyle: 'italic', marginTop: 1 }}>
                          {[e.company, e.location].filter(Boolean).join(', ')}
                        </div>
                        {e.responsibilities && (
                          <Bullets text={e.responsibilities} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
                        )}
                        {e.achievements && (
                          <div style={{ marginTop: 4 }}>
                            <div style={{ fontSize: density.baseFont - 1, fontWeight: 600, color: accent, marginBottom: 2 }}>Key Achievements</div>
                            <Bullets text={e.achievements} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
                          {[ed.institution, ed.location].filter(Boolean).join(', ')}
                        </div>
                        {ed.grade && <div style={{ fontSize: density.baseFont - 1, color: '#4b5563', marginTop: 2 }}>{ed.grade}</div>}
                        {ed.description && (
                          <Paragraph text={ed.description} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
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
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                          <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{p.name}</div>
                        </div>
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
              return null
            })}
          </main>

          <aside style={{ width: 250, flexShrink: 0, background: '#f8fafc', padding: '26px 26px 26px 28px', overflow: 'visible', borderLeft: `1px solid ${withAlpha(accent, 0.15)}` }}>
            {ordered.map((id) => {
              if (id === 'skills' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <SectionHeading>Skills</SectionHeading>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {data.skills
                        .filter((s) => s.name)
                        .map((s) => (
                          <span
                            key={s.id}
                            style={{
                              fontSize: density.baseFont - 1.5,
                              padding: '3px 9px',
                              borderRadius: 4,
                              background: withAlpha(accent, 0.1),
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
                        <div style={{ fontWeight: 600, fontSize: density.baseFont - 0.5 }}>{cer.name}</div>
                        <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>{cer.organization}</div>
                        {cer.issueDate && <div style={{ fontSize: density.baseFont - 1.5, color: '#6b7280' }}>{cer.issueDate}</div>}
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
                        <div style={{ fontWeight: 600, fontSize: density.baseFont - 0.5 }}>{a.title}</div>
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
                    {data.languages.map((l) => (
                      <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: density.baseFont - 1 }}>
                        <span style={{ fontWeight: 500 }}>{l.language}</span>
                        <span style={{ color: '#6b7280' }}>{l.proficiency}</span>
                      </div>
                    ))}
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
                          <span key={i.id} style={{ fontSize: density.baseFont - 1.5, color: '#4b5563', fontWeight: 500 }}>
                            {i.interest}
                          </span>
                        ))}
                    </div>
                  </section>
                )
              }
              return null
            })}
          </aside>
        </div>
      </div>
    </TemplateBase>
  )
}
