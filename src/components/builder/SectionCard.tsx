import React from 'react'

export function SectionCard({
  icon,
  title,
  subtitle,
  tips,
  children,
}: {
  icon: React.ReactNode
  title: string
  subtitle?: string
  tips?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="card p-5 sm:p-6 animate-fade-in" id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">{icon}</span>
          <div>
            <h2 className="text-base font-semibold text-slate-900 leading-tight">{title}</h2>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>
      </div>
      {tips && <div className="mb-5 -mt-1">{tips}</div>}
      {children}
    </div>
  )
}

export function Tip({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex items-start gap-2 rounded-xl bg-sky-50 border border-sky-100 px-3.5 py-2.5">
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-500 shrink-0 mt-0.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
      <p className="text-xs text-sky-800 leading-relaxed">
        <strong className="font-semibold">{title}</strong> {body}
      </p>
    </div>
  )
}