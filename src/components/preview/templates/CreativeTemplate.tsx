import type { ReactNode } from 'react'
import type { TemplateProps } from './index'
import { TemplateBase, Paragraph, Bullets, getDensity, sectionHasContent } from './shared'
import { formatDateRange } from '../../../utils/format'
import { withAlpha, shadeColor } from '../../../utils/color'

export default function CreativeTemplate({ data, customization }: TemplateProps) {
  const accent = customization.color
  const density = getDensity(customization.density)
  const font = customization.font
  const c = data.contact
  const ordered = customization.sectionOrder

  const contacts = [c.phone, c.email, c.location, c.linkedin, c.github, c.portfolio].filter(Boolean)

  const SectionHeading = ({ children }: { children: ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: density.headingMargin }}>
      <span style={{ width: 14, height: 14, background: accent, transform: 'rotate(45deg)', borderRadius: 2, flexShrink: 0 }} />
      <h3 style={{ fontSize: density.headingSize + 0.5, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase', color: '#111827', margin: 0 }}>
        {children}
      </h3>
      <span style={{ flex: '1 1 auto', height: 2, background: withAlpha(accent, 0.2) }} />
    </div>
  )

  const renderMain = (id: string): ReactNode => {
    if (id === 'summary' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>About</SectionHeading>
          <Paragraph text={data.summary} color="#374151" size={density.baseFont} lineHeight={density.lineHeight} />
        </section>
      )
    }
    if (id === 'experience' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Experience</SectionHeading>
          {data.experience.map((e, idx) => (
            <div key={e.id} style={{ marginBottom: density.itemGap + 6, paddingLeft: 18, borderLeft: `3px solid ${withAlpha(accent, idx % 2 ? 0.35 : 0.9)}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 800, fontSize: density.baseFont + 0.5 }}>{e.jobTitle}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {formatDateRange(e.startDate, e.endDate, e.currentlyWorking)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#6b7280', fontWeight: 600, marginBottom: 3 }}>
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
          <SectionHeading>Education</SectionHeading>
          {data.education.map((ed) => (
            <div key={ed.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div style={{ fontWeight: 800, fontSize: density.baseFont + 0.5 }}>{ed.degree}</div>
                <div style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {formatDateRange(ed.startDate, ed.endDate, false)}
                </div>
              </div>
              <div style={{ fontSize: density.baseFont - 1, color: '#6b7280', fontWeight: 600 }}>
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
          <SectionHeading>Projects</SectionHeading>
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: density.itemGap }}>
              <div style={{ fontWeight: 800, fontSize: density.baseFont + 0.5 }}>
                {p.name}
                {p.link || p.github ? <span style={{ fontSize: density.baseFont - 1.5, color: accent, fontWeight: 600, marginLeft: 8 }}>{[p.link, p.github].filter(Boolean).join(' · ')}</span> : null}
              </div>
              {p.description && (
                <Paragraph text={p.description} color="#374151" size={density.baseFont - 0.5} lineHeight={density.lineHeight} />
              )}
              {p.technologies && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 3 }}>
                  {p.technologies.split(/[,;]/).filter(Boolean).map((t, i) => (
                    <span key={i} style={{ fontSize: density.baseFont - 2, background: withAlpha(accent, 0.1), color: accent, fontWeight: 600, padding: '1px 6px', borderRadius: 3 }}>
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
    if (id === 'certifications' && sectionHasContent(data, id)) {
      return (
        <section key={id} style={{ marginBottom: density.sectionGap }}>
          <SectionHeading>Certifications</SectionHeading>
          {data.certifications.map((cer) => (
            <div key={cer.id} style={{ marginBottom: density.itemGap, display: 'flex', gap: 8 }}>
              <span style={{ color: accent, fontWeight: 800 }}>✦</span>
              <div>
                <span style={{ fontWeight: 700, fontSize: density.baseFont }}>{cer.name}</span>
                <span style={{ fontSize: density.baseFont - 1.5, color: '#6b7280' }}>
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
              <span style={{ color: accent, fontWeight: 800 }}>✦</span>
              <div>
                <span style={{ fontWeight: 700, fontSize: density.baseFont }}>{a.title}</span>
                {a.detail ? <span style={{ fontSize: density.baseFont - 1.5, color: '#6b7280' }}>{` — ${a.detail}`}</span> : null}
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
          <h3 style={{ fontSize: density.headingSize, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase', color: '#fff', margin: `0 0 ${density.headingMargin}px` }}>
            Skills
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {data.skills
              .filter((s) => s.name)
              .map((s) => (
                <span key={s.id} style={{ fontSize: density.baseFont - 1, background: withAlpha('#ffffff', 0.18), color: '#fff', fontWeight: 600, padding: '3px 9px', borderRadius: 999 }}>
                  {s.name}
                </span>
              ))}
          </div>
        </div>
      )
    }
    if (id === 'languages' && sectionHasContent(data, id)) {
      return (
        <div key={id} style={{ marginBottom: density.sectionGap }}>
          <h3 style={{ fontSize: density.headingSize, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase', color: '#fff', margin: `0 0 ${density.headingMargin}px` }}>
            Languages
          </h3>
          {data.languages.map((l) => (
            <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: density.baseFont - 0.5 }}>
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
          <h3 style={{ fontSize: density.headingSize, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase', color: '#fff', margin: `0 0 ${density.headingMargin}px` }}>
            Interests
          </h3>
          {data.interests
            .filter((i) => i.interest)
            .map((i) => (
              <div key={i.id} style={{ fontSize: density.baseFont - 0.5, color: 'rgba(255,255,255,0.92)', marginBottom: 4 }}>
                › {i.interest}
              </div>
            ))}
        </div>
      )
    }
    return null
  }

  return (
    <TemplateBase>
      <div style={{ flex: '1 1 auto', fontFamily: font, color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
        <header style={{ display: 'flex', minHeight: 132, background: `linear-gradient(100deg, ${shadeColor(accent, -22)}, ${accent})` }}>
          <div style={{ flex: '1 1 auto', padding: '30px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0, color: '#fff', letterSpacing: -0.5 }}>{c.fullName || 'Your Name'}</h1>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.9)', marginTop: 6 }}>
              {c.title || 'Professional Title'}
            </div>
          </div>
          <div style={{ width: 250, flexShrink: 0, background: 'rgba(255,255,255,0.14)', borderLeft: '1px solid rgba(255,255,255,0.25)', padding: '26px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.8, color: 'rgba(255,255,255,0.75)', fontWeight: 700, marginBottom: 8 }}>Contact</div>
            <div style={{ fontSize: 11.5, color: '#fff', lineHeight: 1.6, wordBreak: 'break-word' }}>
              {contacts.length > 0 ? contacts.join('\n') : ''}
            </div>
          </div>
        </header>

        <div style={{ flex: '1 1 auto', display: 'flex' }}>
          <main style={{ flex: '1 1 auto', padding: '28px 36px', overflow: 'visible' }}>{ordered.map(renderMain)}</main>
          <aside style={{ width: 218, flexShrink: 0, background: accent, color: '#fff', padding: '28px 24px', overflow: 'visible' }}>
            {ordered.map(renderSide)}
          </aside>
        </div>
      </div>
    </TemplateBase>
  )
}