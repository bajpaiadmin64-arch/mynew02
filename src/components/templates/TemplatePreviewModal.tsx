import type { TemplateMeta } from '../../data/templates'
import { sampleData } from '../../data/sample'
import { DEFAULT_SECTION_ORDER } from '../../types/resume'
import type { Customization } from '../../types/resume'
import { ResumePreview } from '../preview/ResumePreview'
import { Modal } from '../ui/Modal'
import { ShieldCheck, Sparkles } from 'lucide-react'

export interface TemplatePreviewModalProps {
  template: TemplateMeta | null
  onClose: () => void
  onUse: (id: string) => void
}

export function TemplatePreviewModal({ template, onClose, onUse }: TemplatePreviewModalProps) {
  const t = template
  return (
    <Modal open={!!t} onClose={onClose} size="xl" ariaLabel={t ? `Preview of ${t.name}` : undefined}>
      {t && (
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 leading-tight">{t.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Best for: <span className="text-slate-600 font-medium">{t.bestFor}</span>
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              {t.atsFriendly && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 text-xs font-semibold">
                  <ShieldCheck size={12} /> ATS Friendly
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-4 leading-relaxed">{t.description}</p>

          <div className="rounded-xl bg-slate-100 border border-slate-200 overflow-auto max-h-[52vh] p-4">
            <div className="mx-auto w-fit shadow-card-lg bg-white">
              <div style={{ transform: 'scale(0.6)', transformOrigin: 'top left', width: 794, height: 1123 }}>
                <ResumePreview
                  data={sampleData}
                  customization={{ templateId: t.id, color: t.accent, font: 'Inter', density: 'balanced', sectionOrder: DEFAULT_SECTION_ORDER } as Customization}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col-reverse sm:flex-row justify-end gap-3">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Back to Templates
            </button>
            <button type="button" onClick={() => onUse(t.id)} className="btn btn-primary px-5">
              <Sparkles size={15} /> Use Me
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
