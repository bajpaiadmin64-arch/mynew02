import { useState } from 'react'
import type { TemplateMeta } from '../../data/templates'
import { TemplateCard } from './TemplateCard'
import { TemplatePreviewModal } from './TemplatePreviewModal'
import { useTemplateFavorites } from './useTemplateFavorites'

export interface TemplateGalleryProps {
  templates: TemplateMeta[]
  selectedId?: string
  onUseMe: (id: string) => void
  showFavorites?: boolean
  emptyLabel?: string
  favorites?: Set<string>
  onToggleFavorite?: (id: string) => void
}

export function TemplateGallery({ templates, selectedId, onUseMe, showFavorites = true, emptyLabel = 'No templates match your search.', favorites: favs, onToggleFavorite }: TemplateGalleryProps) {
  const [previewId, setPreviewId] = useState<string | null>(null)
  const local = useTemplateFavorites()
  const favorites = favs ?? local.favorites
  const toggleFavorite = onToggleFavorite ?? local.toggleFavorite

  const previewTemplate = templates.find((t) => t.id === previewId) ?? null

  return (
    <div>
      {templates.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-16 text-center">
          <p className="text-sm text-slate-500">{emptyLabel}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {templates.map((t) => (
            <TemplateCard
              key={t.id}
              template={t}
              selected={selectedId === t.id}
              favorite={favorites.has(t.id)}
              onUse={onUseMe}
              onOpen={setPreviewId}
              onToggleFavorite={showFavorites ? toggleFavorite : undefined}
            />
          ))}
        </div>
      )}

      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewId(null)}
        onUse={(id) => {
          onUseMe(id)
          setPreviewId(null)
        }}
      />
    </div>
  )
}
