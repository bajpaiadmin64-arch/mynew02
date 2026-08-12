import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ShieldCheck, ArrowRight, LayoutTemplate } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { TemplateGallery } from '../components/templates/TemplateGallery'
import { useTemplateFavorites } from '../components/templates/useTemplateFavorites'
import { TEMPLATES, TEMPLATE_FILTERS, filterTemplates } from '../data/templates'
import type { TemplateFilterId } from '../data/templates'
import { useResume } from '../context/ResumeContext'

type PageFilter = TemplateFilterId | 'favorites'

export function TemplatesPage() {
  const navigate = useNavigate()
  const { setCustomization } = useResume()
  const { favorites, toggleFavorite } = useTemplateFavorites()
  const [filter, setFilter] = useState<PageFilter>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (filter === 'favorites') {
      return filterTemplates('all', query).filter((t) => favorites.has(t.id))
    }
    return filterTemplates(filter, query)
  }, [filter, query, favorites])

  const atsCount = TEMPLATES.filter((t) => t.atsFriendly).length
  const favCount = favorites.size

  const applyTemplate = (id: string) => {
    setCustomization({ templateId: id })
    navigate('/builder')
  }

  const filters: { id: TemplateFilterId | 'favorites'; label: string; count?: number }[] = [
    ...TEMPLATE_FILTERS.map((f) => ({
      id: f.id,
      label: f.label,
      count: f.id === 'ats' ? atsCount : TEMPLATES.filter((t) => t.category === f.id).length,
    })),
    { id: 'favorites' as const, label: 'Favorites', count: favCount },
  ]

  return (
    <PageShell>
      <section className="py-14 sm:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">Templates</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Fifteen professional layouts, all free
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Every template has its own structure, typography and presentation style. Pick one, hit
            <span className="font-semibold text-slate-800"> Use Me</span>, and the Resume Builder
            opens with it ready — no sign-up, no paywall.
          </p>
        </div>

        {/* Filters + search */}
        <div className="max-w-5xl mx-auto mt-10">
          <div className="relative">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates..."
              aria-label="Search templates"
              className="input !pl-10"
            />
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Template filters">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  filter === f.id
                    ? 'border-brand-500 bg-brand-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {f.id === 'favorites' && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill={filter === f.id ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                )}
                {f.id === 'ats' && <ShieldCheck size={13} />}
                {f.label}
                {typeof f.count === 'number' && (
                  <span className={`text-[11px] rounded-full px-1.5 ${filter === f.id ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>{f.count}</span>
                )}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <TemplateGallery
              templates={filtered}
              onUseMe={applyTemplate}
              showFavorites
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              emptyLabel={filter === 'favorites' ? 'No favorite templates yet. Tap the heart on any template to save it here.' : 'No templates match your search.'}
            />
          </div>

          {filter === 'favorites' && filtered.length === 0 && (
            <p className="mt-8 text-center text-sm text-slate-500">
              Tip: tap the heart on any template card to keep it here for quick access.
            </p>
          )}
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <LayoutTemplate size={20} />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">How Use Me works</h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Click <span className="font-semibold text-slate-800">Use Me</span> on any template
                  and the Resume Builder opens with that exact design pre-selected in the live
                  preview. Your information is never lost when you switch templates or customize.
                </p>
              </div>
              <Button size="lg" className="sm:ml-auto shrink-0" onClick={() => applyTemplate(TEMPLATES[0].id)}>
                Start building <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
