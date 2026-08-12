import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange, initials } from '../../../utils/format'
import { withAlpha, isLight } from '../../../utils/color'

export default function ModernTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const sidebarText = isLight(accent) ? '#0f172a' : '#e2e8f0'
  const sidebarMuted = isLight(accent) ? '#475569' : '#cbd5e1'

  const contactLines = [
    ['Phone', c.phone],
    ['Email', c.email],
    ['Location', c.location],
    ['LinkedIn', c.linkedin],
    ['GitHub', c.github],
    ['Portfolio', c.portfolio],
  ].filter(([, v]) => v) as [string, string][]

  const ordered = customization.sectionOrder
  const mainSections = ['summary', 'experience', 'education', 'projects', 'certifications', 'achievements']
  const sideSections = ['skills', 'languages', 'interests']

  const SideHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontSize: density.headingSize, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', color: '#fff', marginBottom: density.headingMargin }}>
      {children}
    </h3>
  )

  const MainHeading = ({ children }: { children: ReactNode }) => (
    <h3 style={{ fontSize: density.headingSize + 1, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', color: accent, marginBottom: density.headingMargin, display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 5, height: density.headingSize - 2, background: accent, borderRadius: 2, display: 'inline-block' }} />
      {children}
    </h3>
  )

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex' }}>
        <aside style={{ width: 250, flexShrink: 0, background: accent, color: sidebarText, padding: '36px 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
            {c.photo ? (
              <img
                src={c.photo}
                alt="profile"
                style={{ width: 112, height: 112, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${withAlpha('#ffffff', isLight(accent) ? 0.4 : 0.35)}` }}
              />
            ) : (
              <div
                style={{
                  width: 112, height: 112, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isLight(accent) ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.14)',
                  fontSize: 40, fontWeight: 800, color: isLight(accent) ? accent : '#fff',
                }}
              >
                {initials(c.fullName)}
              </div>
            )}
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: '14px 0 2px', textAlign: 'center', color: '#fff' }}>
              {c.fullName || 'Your Name'}
            </h1>
            <p style={{ fontSize: 13, margin: 0, color: withAlpha('#ffffff', isLight(accent) ? 0.8 : 0.85), textAlign: 'center' }}>
              {c.title || 'Professional Title'}
            </p>
          </div>

          {contactLines.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              {contactLines.map(([label, value], i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.6, color: sidebarMuted, fontWeight: 600 }}>{label}</div>
                  <div style={{ fontSize: 12, color: sidebarText, wordBreak: 'break-word' }}>{value}</div>
                </div>
              ))}
            </div>
          )}

          {ordered
            .filter((id) => sideSections.includes(id))
            .map((id) => {
              if (id === 'skills' && sectionHasContent(data, id)) {
                return (
                  <div key={id} style={{ marginBottom: 20 }}>
                    <SideHeading>Skills</SideHeading>
                    {data.skills
                      .filter((s) => s.name)
                      .map((s) => (
                        <div key={s.id} style={{ marginBottom: 9 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                            <span style={{ color: sidebarText }}>{s.name}</span>
                            <span style={{ color: sidebarMuted }}>{s.level}/5</span>
                          </div>
                          <div style={{ height: 5, borderRadius: 3, background: withAlpha('#ffffff', isLight(accent) ? 0.5 : 0.18) }}>
                            <div
                              style={{
                                height: 5, borderRadius: 3, width: `${(s.level / 5) * 100}%`,
                                background: isLight(accent) ? accent : '#ffffff',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                )
              }
              if (id === 'languages' && sectionHasContent(data, id)) {
                return (
                  <div key={id} style={{ marginBottom: 20 }}>
                    <SideHeading>Languages</SideHeading>
                    {data.languages.map((l) => (
                      <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                        <span style={{ color: sidebarText }}>{l.language}</span>
                        <span style={{ color: sidebarMuted }}>{l.proficiency}</span>
                      </div>
                    ))}
                  </div>
                )
              }
              if (id === 'interests' && sectionHasContent(data, id)) {
                return (
                  <div key={id} style={{ marginBottom: 20 }}>
                    <SideHeading>Interests</SideHeading>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {data.interests
                        .filter((i) => i.interest)
                        .map((i) => (
                          <span
                            key={i.id}
                            style={{
                              fontSize: 11, padding: '2px 8px', borderRadius: 10,
                              background: withAlpha('#ffffff', isLight(accent) ? 0.5 : 0.16),
                              color: sidebarText, fontWeight: 500,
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
            })}
        </aside>

        <main style={{ flex: '1 1 auto', padding: '36px 40px', overflow: 'visible' }}>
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
                      <div key={e.id} style={{ marginBottom: density.itemGap + 6 }}>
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
                          {[ed.institution, ed.location].filter(Boolean).join(' · ')}
                          {ed.grade ? ` — ${ed.grade}` : ''}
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
                      <div key={a.id} style={{ marginBottom: density.itemGap }}>
                        <div style={{ fontWeight: 600, fontSize: density.baseFont }}>{a.title}</div>
                        {a.detail && <div style={{ fontSize: density.baseFont - 1.5, color: '#4b5563' }}>{a.detail}</div>}
                      </div>
                    ))}
                  </section>
                )
              }
              return null
            })}
        </main>
      </div>
    </TemplateBase>
  )
}
