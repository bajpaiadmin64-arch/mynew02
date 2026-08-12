import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange, initials } from '../../../utils/format'
import { withAlpha } from '../../../utils/color'

export default function ProfessionalTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contactLines = [
    ['Phone', c.phone],
    ['Email', c.email],
    ['Location', c.location],
    ['LinkedIn', c.linkedin],
    ['GitHub', c.github],
    ['Portfolio', c.portfolio],
  ].filter(([, v]) => v) as [string, string][]

  const mainSections = ['summary', 'experience', 'education', 'projects', 'certifications', 'achievements']
  const sideSections = ['skills', 'languages', 'interests']

  const MainHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontSize: density.headingSize, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: '#111827', marginBottom: density.headingMargin, paddingBottom: 5, borderBottom: `2px solid ${accent}`, display: 'inline-block' }}>
      {children}
    </h3>
  )

  const SideHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontSize: density.headingSize - 0.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, color: accent, marginBottom: density.headingMargin }}>
      {children}
    </h3>
  )

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '36px 48px 24px', borderBottom: `4px solid ${accent}` }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, color: '#111827' }}>{c.fullName || 'Your Name'}</h1>
            <p style={{ fontSize: 14, color: accent, fontWeight: 600, margin: '5px 0 0' }}>{c.title || 'Professional Title'}</p>
          </div>
          {c.photo ? (
            <img src={c.photo} alt="profile" style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${accent}` }} />
          ) : (
            <div style={{ width: 84, height: 84, borderRadius: '50%', background: withAlpha(accent, 0.1), color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 800, border: `3px solid ${withAlpha(accent, 0.4)}` }}>
              {initials(c.fullName)}
            </div>
          )}
        </header>

        <div style={{ flex: '1 1 auto', display: 'flex' }}>
          <main style={{ flex: '1 1 auto', padding: '26px 40px', overflow: 'visible' }}>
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
                      <MainHeading>Experience</MainHeading>
                      {data.experience.map((e) => (
                        <div key={e.id} style={{ marginBottom: density.itemGap + 5 }}>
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
                      <MainHeading>Education</MainHeading>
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
                      <MainHeading>Certifications</MainHeading>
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
                      <MainHeading>Achievements</MainHeading>
                      {data.achievements.map((a) => (
                        <div key={a.id} style={{ marginBottom: density.itemGap, display: 'flex', gap: 8 }}>
                          <span style={{ color: accent, fontWeight: 700 }}>●</span>
                          <div>
                            <span style={{ fontWeight: 600, fontSize: density.baseFont }}>{a.title}</span>
                            {a.detail ? <span style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>{` — ${a.detail}`}</span> : null}
                          </div>
                        </div>
                      ))}
                    </section>
                  )
                }
                return null
              })}
          </main>

          <aside style={{ width: 240, flexShrink: 0, background: '#f8fafc', padding: '26px 24px', overflow: 'visible', borderLeft: '1px solid #e2e8f0' }}>
            {contactLines.length > 0 && (
              <div style={{ marginBottom: density.sectionGap }}>
                <SideHeading>Contact</SideHeading>
                {contactLines.map(([label, value], i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.6, color: '#6b7280', fontWeight: 600 }}>{label}</div>
                    <div style={{ fontSize: 11.5, color: '#374151', wordBreak: 'break-word' }}>{value}</div>
                  </div>
                ))}
              </div>
            )}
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
                          <div key={s.id} style={{ marginBottom: 8 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                              <span style={{ color: '#374151', fontWeight: 600 }}>{s.name}</span>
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
                if (id === 'languages' && sectionHasContent(data, id)) {
                  return (
                    <div key={id} style={{ marginBottom: density.sectionGap }}>
                      <SideHeading>Languages</SideHeading>
                      {data.languages.map((l) => (
                        <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 5 }}>
                          <span style={{ color: '#374151', fontWeight: 600 }}>{l.language}</span>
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