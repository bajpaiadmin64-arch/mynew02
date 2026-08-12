import type { TemplateMeta } from '../../data/templates'
import { sampleData } from '../../data/sample'
import { DEFAULT_SECTION_ORDER } from '../../types/resume'
import type { Customization } from '../../types/resume'
import { ResumePreview } from '../preview/ResumePreview'
import { Check, Heart, ShieldCheck, Sparkles } from 'lucide-react'

const THUMB_SCALE = 0.24

export interface TemplateCardProps {
  template: TemplateMeta
  selected?: boolean
  favorite?: boolean
  onUse: (id: string) => void
  onOpen: (id: string) => void
  onToggleFavorite?: (id: string) => void
}

export function TemplateCard({ template: t, selected = false, favorite = false, onUse, onOpen, onToggleFavorite }: TemplateCardProps) {
  return (
    <div
      className={`card overflow-hidden transition-all duration-200 flex flex-col ${
        selected ? 'ring-2 ring-brand-500 shadow-card-lg' : 'hover:shadow-card-lg hover:-translate-y-0.5'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(t.id)}
        aria-label={`Open large preview of ${t.name}`}
        className="relative block w-full bg-slate-200/60 overflow-hidden group/preview"
        style={{ height: 272 }}
      >
        <div className="flex justify-center pt-3">
          <div className="overflow-hidden rounded shadow-sm">
            <div style={{ transform: `scale(${THUMB_SCALE})`, transformOrigin: 'top left', width: 794, height: 1123 }}>
              <ResumePreview
                data={sampleData}
                customization={{ templateId: t.id, color: t.accent, font: 'Inter', density: 'compact', sectionOrder: DEFAULT_SECTION_ORDER } as Customization}
              />
            </div>
          </div>
        </div>
        <span className="absolute inset-0 flex items-center justify-center bg-navy-950/0 group-hover/preview:bg-navy-950/25 transition-colors" aria-hidden="true">
          <span className="opacity-0 group-hover/preview:opacity-100 translate-y-1 group-hover/preview:translate-y-0 transition-all inline-flex items-center gap-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold px-3.5 py-1.5 shadow-lg">
            <Sparkles size={13} /> View full preview
          </span>
        </span>
        {selected && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-brand-600 text-white text-xs font-semibold rounded-full px-2.5 py-1 shadow">
            <Check size={12} /> In use
          </span>
        )}
        {t.atsFriendly && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-emerald-600 text-white text-[11px] font-semibold rounded-full px-2 py-0.5 shadow">
            <ShieldCheck size={11} /> ATS Friendly
          </span>
        )}
      </button>

      <div className="p-4 flex flex-col grow">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900 text-[15px] leading-tight">{t.name}</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Best for: <span className="text-slate-600 font-medium">{t.bestFor}</span></p>
          </div>
          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(t.id)}
              aria-label={favorite ? `Remove ${t.name} from favorites` : `Add ${t.name} to favorites`}
              aria-pressed={favorite}
              className={`shrink-0 p-1.5 rounded-full transition-colors ${
                favorite ? 'text-rose-500 hover:bg-rose-50' : 'text-slate-300 hover:text-rose-400 hover:bg-slate-100'
              }`}
            >
              <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed grow">{t.description}</p>
        <button
          type="button"
          onClick={() => onUse(t.id)}
          className={`btn w-full mt-3.5 !py-2.5 text-[13px] ${selected ? 'btn-secondary' : 'btn-primary'}`}
        >
          {selected ? (
            <>
              <Check size={14} /> In Use
            </>
          ) : (
            <>
              <Sparkles size={14} /> Use Me
            </>
          )}
        </button>
      </div>
    </div>
  )
}
