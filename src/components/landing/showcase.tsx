import React from 'react'
import { useNavigate } from 'react-router-dom'
import { TEMPLATES } from '../../data/templates'
import { sampleData } from '../../data/sample'
import { DEFAULT_SECTION_ORDER } from '../../types/resume'
import { ResumePreview } from '../preview/ResumePreview'
import { useResume } from '../../context/ResumeContext'

export function BackgroundDots() {
  return (
    <div
      className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#e2e8f0_1px,transparent_0)] [background-size:26px_26px]"
      aria-hidden="true"
    />
  )
}

function MiniResumeThumb({ templateId, accent, scale = 0.14 }: { templateId: string; accent: string; scale?: number }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm" style={{ width: 794 * scale, height: 1123 * scale }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: 794 }}>
        <ResumePreview
          data={sampleData}
          customization={{ templateId, color: accent, font: 'Inter', density: 'compact', sectionOrder: DEFAULT_SECTION_ORDER }}
        />
      </div>
    </div>
  )
}

export function TemplateThumbGrid() {
  const navigate = useNavigate()
  const { setCustomization } = useResume()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {TEMPLATES.map((t) => (
        <div key={t.id} className="group rounded-xl p-2 hover:bg-white hover:shadow-card-lg transition-all duration-200 flex flex-col">
          <button
            type="button"
            onClick={() => navigate('/templates')}
            className="text-left"
            aria-label={`Preview ${t.name} on the templates page`}
          >
            <div className="overflow-hidden rounded-lg shadow-sm group-hover:shadow transition-shadow">
              <MiniResumeThumb templateId={t.id} accent={t.accent} />
            </div>
            <p className="mt-2 text-center text-xs font-semibold text-slate-700 group-hover:text-brand-700">
              {t.name}
              {t.atsFriendly && <span className="ml-1 text-emerald-600">✓ ATS</span>}
            </p>
          </button>
          <button
            type="button"
            onClick={() => {
              setCustomization({ templateId: t.id })
              navigate('/builder')
            }}
            className="mt-1.5 w-full rounded-lg bg-brand-600 text-white text-xs font-semibold py-1.5 opacity-90 group-hover:opacity-100 hover:bg-brand-700 transition-colors"
          >
            Use Me
          </button>
        </div>
      ))}
    </div>
  )
}

export function HeroMockup() {
  const thumb = (templateId: string, accent: string, scale: number, extra?: React.CSSProperties) => (
    <div className="overflow-hidden rounded-xl shadow-card-lg border border-white/20" style={{ width: 794 * scale, height: 1123 * scale, ...extra }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: 794 }}>
        <ResumePreview
          data={sampleData}
          customization={{ templateId, color: accent, font: 'Inter', density: 'compact', sectionOrder: DEFAULT_SECTION_ORDER }}
        />
      </div>
    </div>
  )

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-brand-600/10 via-indigo-500/10 to-emerald-500/10 blur-2xl" aria-hidden="true" />
      <div className="relative flex items-start justify-center gap-5">
        <div className="mt-10 opacity-90 hidden md:block rotate-[-3deg]">
          {thumb('executive', '#1e3a5f', 0.15)}
        </div>
        <div className="relative z-10 shadow-2xl shadow-navy-900/20 rounded-2xl overflow-hidden bg-white">
          <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 text-xs text-slate-400 font-medium">resumecraft.app — Live Preview</span>
          </div>
          {thumb('modern', '#2450e2', 0.42)}
        </div>
        <div className="mt-14 opacity-90 hidden lg:block rotate-[3deg]">
          {thumb('tech', '#2563eb', 0.15)}
        </div>
      </div>

      <div className="absolute -left-3 top-10 hidden xl:flex items-center gap-2 rounded-xl bg-white shadow-pop border border-slate-100 px-3 py-2 text-xs font-medium text-slate-700 animate-fade-in-up">
        <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        Resume 92% complete
      </div>
      <div className="absolute -right-2 bottom-16 hidden xl:flex items-center gap-2 rounded-xl bg-white shadow-pop border border-slate-100 px-3 py-2 text-xs font-medium text-slate-700 animate-fade-in-up" style={{ animationDelay: '180ms' }}>
        <span className="w-6 h-6 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
        </span>
        PDF exported
      </div>
    </div>
  )
}