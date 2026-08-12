import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha } from '../../../utils/color'

const SERIF = `'Merriweather', Georgia, serif`

export default function BusinessExecutiveTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contactItems = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)
  const mainSections = ['summary', 'experience', 'education', 'projects', 'achievements']
  const sideSections = ['skills', 'certifications', 'languages', 'interests']

  const MainHeading = ({ children }: { children: ReactNode }) => (
    <h3
      style={{
        fontFamily: SERIF,
        fontSize: density.headingSize + 1,
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        color: '#111827',
        paddingBottom: 5,
        borderBottom: `2px solid ${withAlpha(accent, 0.5)}`,
        marginBottom: density.headingMargin,
      }}
    >
      {children}
    </h3>
  )

  const SideHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontFamily: SERIF, fontSize: density.headingSize, fontWeight: 700, color: '#111827', marginBottom: density.headingMargin }}>
      {children}
    </h3>
  )

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
        <header style={{ textAlign: 'center', padding: '40px 56px 26px' }}>
          <h1 style={{ fontFamily: SERIF, fontSize: 32, fontWeight: 700, margin: 0, color: '#111827', letterSpacing: 0.4 }}>
            {c.fullName || 'Your Name'}
          </h1>
          <p style={{ fontSize: 14, color: accent, fontWeight: 600, margin: '7px 0 0', textTransform: 'uppercase', letterSpacing: 1.6 }}>
            {c.title || 'Professional Title'}
          </p>
          {contactItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px 2px', fontSize: 11, color: '#4b5563', marginTop: 16 }}>
              {contactItems.map((item, i) => (
                <span key={i} style={{ padding: '0 10px', borderRight: i < contactItems.length - 1 ? '1px solid #cbd5e1' : 'none' }}>
                  {item}
                </span>
              ))}
            </div>
          )}
          <div style={{ height: 1, background: '#e2e8f0', marginTop: 20 }} />
          <div style={{ height: 3, width: 96, background: accent, margin: '3px auto 0' }} />
        </header>

        <div style={{ flex: '1 1 auto', display: 'flex' }}>
          <main style={{ flex: '1 1 auto', padding: '24px 32px 30px 56px', overflow: 'visible' }}>
            {ordered
              .filter((id) => mainSections.includes(id))
              .map((id) => {
                if (id === 'summary' && sectionHasContent(data, id)) {
                  return (
                    <section key={id} style={{ marginBottom: density.sectionGap }}>
                      <MainHeading>Summary</MainHeading>
                      <Paragraph text={data.summary} color="#374151" size={density.baseFont} lineHeight={density.lineHeight} />
                    </section>
                  )
                }
                if (id === 'experience' && sectionHasContent(data, id)) {
                  return (
                    <section key={id} style={{ marginBottom: density.sectionGap }}>
                      <MainHeading>Professional Experience</MainHeading>
                      {data.experience.map((e) => (
                        <div key={e.id} style={{ marginBottom: density.itemGap + 6 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: density.baseFont + 1 }}>{e.jobTitle}</div>
                            <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                              {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                            </div>
                          </div>
                          <div style={{ fontSize: density.baseFont - 1, color: '#4b5563', fontStyle: 'italic', marginBottom: 3 }}>
                            {[e.company, e.location].filter(Boolean).join(', ')}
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
                      <MainHeading>Education</MainHeading>
                      {data.education.map((ed) => (
                        <div key={ed.id} style={{ marginBottom: density.itemGap }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{ed.degree}</div>
                            <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, whiteSpace: 'nowrap' }}>
                              {formatDateRange(ed.startDate, ed.endDate, false)}
                            </div>
                          </div>
                          <div style={{ fontSize: density.baseFont - 1, color: '#4b5563' }}>
                            {[ed.institution, ed.location, ed.grade].filter(Boolean).join(' · ')}
                          </div>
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
                      <MainHeading>Projects</MainHeading>
                      {data.projects.map((p) => (
                        <div key={p.id} style={{ marginBottom: density.itemGap }}>
                          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{p.name}</div>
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
                if (id === 'achievements' && sectionHasContent(data, id)) {
                  return (
                    <section key={id} style={{ marginBottom: density.sectionGap }}>
                      <MainHeading>Achievements</MainHeading>
                      {data.achievements.map((a) => (
                        <div key={a.id} style={{ marginBottom: density.itemGap }}>
                          <div style={{ fontWeight: 600, fontSize: density.baseFont, color: '#111827' }}>{a.title}</div>
                          {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>{a.detail}</div>}
                        </div>
                      ))}
                    </section>
                  )
                }
                return null
              })}
          </main>

          <aside style={{ width: 250, flexShrink: 0, background: '#f8fafc', padding: '24px 24px 30px', overflow: 'visible', borderLeft: '1px solid #e2e8f0' }}>
            {ordered
              .filter((id) => sideSections.includes(id))
              .map((id) => {
                if (id === 'skills' && sectionHasContent(data, id)) {
                  return (
                    <div key={id} style={{ marginBottom: density.sectionGap }}>
                      <SideHeading>Competencies</SideHeading>
                      {data.skills
                        .filter((s) => s.name)
                        .map((s) => (
                          <div key={s.id} style={{ marginBottom: 8 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                              <span style={{ color: '#111827', fontWeight: 600 }}>{s.name}</span>
                              <span style={{ color: '#6b7280' }}>{s.level}/5</span>
                            </div>
                            <div style={{ height: 4, borderRadius: 2, background: '#e2e8f0' }}>
                              <div style={{ height: 4, borderRadius: 2, width: `${(s.level / 5) * 100}%`, background: accent }} />
                            </div>
                          </div>
                        ))}
                    </div>
                  )
                }
                if (id === 'certifications' && sectionHasContent(data, id)) {
                  return (
                    <div key={id} style={{ marginBottom: density.sectionGap }}>
                      <SideHeading>Certifications</SideHeading>
                      {data.certifications.map((cer) => (
                        <div key={cer.id} style={{ marginBottom: density.itemGap }}>
                          <div style={{ fontWeight: 600, fontSize: density.baseFont - 0.5 }}>{cer.name}</div>
                          <div style={{ fontSize: density.baseFont - 1.5, color: '#6b7280' }}>{cer.organization}</div>
                        </div>
                      ))}
                    </div>
                  )
                }
                if (id === 'languages' && sectionHasContent(data, id)) {
                  return (
                    <div key={id} style={{ marginBottom: density.sectionGap }}>
                      <SideHeading>Languages</SideHeading>
                      {data.languages.map((l) => (
                        <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 5 }}>
                          <span style={{ color: '#111827', fontWeight: 600 }}>{l.language}</span>
                          <span style={{ color: '#6b7280' }}>{l.proficiency}</span>
                        </div>
                      ))}
                    </div>
                  )
                }
                if (id === 'interests' && sectionHasContent(data, id)) {
                  return (
                    <div key={id} style={{ marginBottom: density.sectionGap }}>
                      <SideHeading>Interests</SideHeading>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {data.interests
                          .filter((i) => i.interest)
                          .map((i) => (
                            <span key={i.id} style={{ fontSize: 11, color: '#374151', border: '1px solid #e2e8f0', borderRadius: 999, padding: '2px 8px', background: '#fff' }}>
                              {i.interest}
                            </span>
                          ))}
                      </div>
                    </div>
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