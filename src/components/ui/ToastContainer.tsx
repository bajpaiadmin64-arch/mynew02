import { CheckCircle2, XCircle, Info, X } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'

export function ToastContainer() {
  const { toasts, dismissToast } = useResume()
  if (toasts.length === 0) return null
  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col gap-2.5 max-w-sm" aria-live="polite">
      {toasts.map((t) => {
        const Icon = t.type === 'success' ? CheckCircle2 : t.type === 'error' ? XCircle : Info
        const color =
          t.type === 'success' ? 'text-emerald-600' : t.type === 'error' ? 'text-rose-600' : 'text-brand-600'
        const bg =
          t.type === 'success' ? 'border-emerald-200' : t.type === 'error' ? 'border-rose-200' : 'border-brand-200'
        return (
          <div key={t.id} className={`bg-white border ${bg} rounded-xl shadow-pop px-4 py-3 flex items-start gap-3 animate-toast-in`}>
            <Icon size={18} className={`${color} mt-0.5 shrink-0`} />
            <p className="text-sm text-slate-700 leading-snug grow">{t.text}</p>
            <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" className="text-slate-300 hover:text-slate-500 shrink-0">
              <X size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
