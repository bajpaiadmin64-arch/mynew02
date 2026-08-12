import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha, shadeColor } from '../../../utils/color'

const MONO = `'Roboto Mono', 'Courier New', monospace`

export default function TechTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contacts = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const mainSections = ['summary', 'experience', 'projects', 'education', 'certifications', 'achievements']
  const sideSections = ['skills', 'languages', 'interests']

  const MainHeading = ({ children }: { children: ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: density.headingMargin }}>
      <span style={{ fontFamily: MONO, fontSize: 11, color: accent, fontWeight: 700 }}>{'//'}</span>
      <h3 style={{ fontSize: density.headingSize, fontWeight: 700, letterSpacing: 0.4, color: '#0f172a', margin: 0 }}>
        {children}
      </h3>
      <span style={{ flex: '1 1 auto', borderBottom: `2px solid ${withAlpha(accent, 0.3)}` }} />
    </div>
  )

  const SideHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontSize: density.headingSize - 0.5, fontWeight: 700, letterSpacing: 0.4, color: '#fff', marginBottom: density.headingMargin }}>
      {children}
    </h3>
  )

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1e293b', display: 'flex' }}>
        <main style={{ flex: '1 1 auto', padding: '34px 38px 34px 42px', overflow: 'visible' }}>
          <header style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 30, fontWeight: 800, margin: 0, color: '#0f172a', letterSpacing: -0.5 }}>{c.fullName || 'Your Name'}</h1>
            <p style={{ fontSize: 14, color: accent, fontWeight: 700, margin: '4px 0 8px' }}>{c.title || 'Software Engineer'}</p>
            <div style={{ fontFamily: MONO, fontSize: 11.5, color: '#475569', display: 'flex', flexWrap: 'wrap', gap: '3px 12px' }}>
              {contacts.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
            <div style={{ height: 4, background: `linear-gradient(90deg, ${accent}, ${withAlpha(accent, 0.2)})`, marginTop: 18, borderRadius: 2 }} />
          </header>

          {ordered
            .filter((id) => mainSections.includes(id))
            .map((id) => {
              if (id === 'summary' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <MainHeading>Profile</MainHeading>
                    <Paragraph text={data.summary} color="#334155" size={density.baseFont} lineHeight={density.lineHeight} />
                  </section>
                )
              }
              if (id === 'experience' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <MainHeading>Experience</MainHeading>
                    {data.experience.map((e) => (
                      <div key={e.id} style={{ marginBottom: density.itemGap + 5 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                          <div>
                            <span style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</span>
                            <span style={{ fontFamily: MONO, fontSize: density.baseFont - 1.5, color: accent }}>{` @ ${e.company || 'Company'}`}</span>
                          </div>
                          <div style={{ fontFamily: MONO, fontSize: density.baseFont - 1.5, color: '#64748b', whiteSpace: 'nowrap' }}>
                            {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                          </div>
                        </div>
                        {e.location && <div style={{ fontSize: density.baseFont - 1.5, color: '#64748b', marginBottom: 3 }}>{e.location}</div>}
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
              if (id === 'projects' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <MainHeading>Projects</MainHeading>
                    {data.projects.map((p) => (
                      <div key={p.id} style={{ marginBottom: density.itemGap }}>
                        <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>
                          {p.name}
                          {(p.link || p.github) && (
                            <span style={{ fontFamily: MONO, fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, marginLeft: 8 }}>
                              {[p.link, p.github].filter(Boolean).join(' · ')}
                            </span>
                          )}
                        </div>
                        {p.description && (
                          <Paragraph text={p.description} color="#334155" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
                        )}
                        {p.technologies && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 3 }}>
                            {p.technologies.split(/[,;]/).filter(Boolean).map((t, i) => (
                              <span key={i} style={{ fontFamily: MONO, fontSize: density.baseFont - 2, background: '#f1f5f9', border: `1px solid ${withAlpha(accent, 0.25)}`, color: accent, padding: '1px 6px', borderRadius: 4 }}>
                                {t.trim()}
                              </span>
                            ))}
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
                          <div style={{ fontWeight: 700, fontSize: density.baseFont + 0.5 }}>{ed.degree}</div>
                          <div style={{ fontFamily: MONO, fontSize: density.baseFont - 1.5, color: '#64748b', whiteSpace: 'nowrap' }}>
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
              if (id === 'certifications' && sectionHasContent(data, id)) {
                return (
                  <section key={id} style={{ marginBottom: density.sectionGap }}>
                    <MainHeading>Certifications</MainHeading>
                    {data.certifications.map((cer) => (
                      <div key={cer.id} style={{ marginBottom: density.itemGap }}>
                        <div style={{ fontWeight: 600, fontSize: density.baseFont }}>{cer.name}</div>
                        <div style={{ fontSize: density.baseFont - 1.5, color: '#64748b' }}>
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
                    <MainHeading>Achievements</MainHeading>
                    {data.achievements.map((a) => (
                      <div key={a.id} style={{ marginBottom: density.itemGap }}>
                        <div style={{ fontWeight: 600, fontSize: density.baseFont }}>{a.title}</div>
                        {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#64748b' }}>{a.detail}</div>}
                      </div>
                    ))}
                  </section>
                )
              }
              return null
            })}
        </main>

        <aside style={{ width: 240, flexShrink: 0, background: `linear-gradient(180deg, ${shadeColor(accent, -18)}, ${accent})`, color: '#fff', padding: '34px 24px', overflow: 'visible' }}>
          {ordered
            .filter((id) => sideSections.includes(id))
            .map((id) => {
              if (id === 'skills' && sectionHasContent(data, id)) {
                return (
                  <div key={id} style={{ marginBottom: density.sectionGap }}>
                    <SideHeading>Skills</SideHeading>
                    {data.skills
                      .filter((s) => s.name)
                      .map((s) => (
                        <div key={s.id} style={{ marginBottom: 9 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 11.5, marginBottom: 3 }}>
                            <span style={{ color: '#fff' }}>{s.name}</span>
                            <span style={{ color: 'rgba(255,255,255,0.7)' }}>{s.level}/5</span>
                          </div>
                          <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }}>
                            <div style={{ height: 5, borderRadius: 3, width: `${(s.level / 5) * 100}%`, background: '#fff' }} />
                          </div>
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
                      <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                        <span style={{ color: '#fff', fontWeight: 600 }}>{l.language}</span>
                        <span style={{ color: 'rgba(255,255,255,0.75)' }}>{l.proficiency}</span>
                      </div>
                    ))}
                  </div>
                )
              }
              if (id === 'interests' && sectionHasContent(data, id)) {
                return (
                  <div key={id} style={{ marginBottom: density.sectionGap }}>
                    <SideHeading>Interests</SideHeading>
                    {data.interests
                      .filter((i) => i.interest)
                      .map((i) => (
                        <div key={i.id} style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)', marginBottom: 4 }}>
                          {i.interest}
                        </div>
                      ))}
                  </div>
                )
              }
              return null
            })}
        </aside>
      </div>
    </TemplateBase>
  )
}