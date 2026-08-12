import { useState } from 'react'
import { Check, ChevronUp, ChevronDown, GripVertical, Type, Palette, Layout as LayoutIcon, ListOrdered } from 'lucide-react'
import { COLOR_PRESETS, COLOR_THEMES, FONTS, DENSITIES } from '../../data/presets'
import { SECTION_LABELS } from '../../types/resume'
import type { FontKey } from '../../types/resume'
import { useResume } from '../../context/ResumeContext'

export function CustomizePanel() {
  const { customization, setCustomization, reorderSections } = useResume()
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const order = customization.sectionOrder

  const onDrop = (targetIndex: number) => {
    if (dragIndex === null || dragIndex === targetIndex) return
    const next = [...order]
    const [moved] = next.splice(dragIndex, 1)
    next.splice(targetIndex, 0, moved)
    reorderSections(next)
    setDragIndex(null)
  }

  const moveSection = (index: number, dir: -1 | 1) => {
    const target = index + dir
    if (target < 0 || target >= order.length) return
    const next = [...order]
    ;[next[index], next[target]] = [next[target], next[index]]
    reorderSections(next)
  }

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-slate-700 mb-3">
          <Palette size={15} className="text-brand-600" /> Accent Color
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_PRESETS.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-label={`Set color ${c.name}`}
              title={c.name}
              onClick={() => setCustomization({ color: c.value })}
              className={`w-8 h-8 rounded-full shadow-sm transition-transform hover:scale-110 ${customization.color === c.value ? 'ring-2 ring-offset-2 ring-slate-900' : ''}`}
              style={{ background: c.value }}
            >
              {customization.color === c.value && (
                <Check size={15} className={`mx-auto ${c.name === 'Gray' || c.name === 'Black' ? 'text-white' : 'text-white'}`} />
              )}
            </button>
          ))}
          <label
            className="w-8 h-8 rounded-full border-2 border-dashed border-slate-300 cursor-pointer flex items-center justify-center text-slate-400 hover:text-slate-600 hover:border-slate-400 transition-colors"
            title="Custom color"
            aria-label="Choose custom color"
          >
            <input
              type="color"
              value={customization.color}
              onChange={(e) => setCustomization({ color: e.target.value })}
              className="absolute opacity-0 w-0 h-0"
            />
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </label>
        </div>

        <div className="mt-4">
          <p className="text-xs text-slate-500 font-medium mb-2">Curated themes</p>
          <div className="flex flex-wrap gap-2">
            {COLOR_THEMES.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setCustomization({ color: t.primary })}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  customization.color === t.primary ? 'border-brand-500 text-brand-700 bg-brand-50' : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <span className="w-3 h-3 rounded-full" style={{ background: t.primary }} />
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-slate-700 mb-3">
          <Type size={15} className="text-brand-600" /> Typography
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {FONTS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setCustomization({ font: f.value as FontKey })}
              className={`rounded-xl border px-3 py-2 text-sm transition-colors text-left ${
                customization.font === f.value
                  ? 'border-brand-500 bg-brand-50 text-brand-800 ring-1 ring-brand-500'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
              style={{ fontFamily: `'${f.value}', sans-serif` }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-slate-700 mb-3">
          <LayoutIcon size={15} className="text-brand-600" /> Layout Spacing
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {DENSITIES.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setCustomization({ density: d.value })}
              title={d.hint}
              className={`rounded-xl border px-2 py-2.5 text-center transition-colors ${
                customization.density === d.value
                  ? 'border-brand-500 bg-brand-50 text-brand-800 ring-1 ring-brand-500'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              <div className="text-sm font-medium">{d.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{d.hint}</div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-slate-700 mb-1">
          <ListOrdered size={15} className="text-brand-600" /> Section Order
        </h3>
        <p className="text-xs text-slate-500 mb-3">Drag to reorder, or use the arrows.</p>
        <div className="flex flex-col gap-1.5">
          {order.map((id, i) => (
            <div
              key={id}
              draggable
              onDragStart={() => setDragIndex(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(i)}
              onDragEnd={() => setDragIndex(null)}
              className={`flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 cursor-grab active:cursor-grabbing transition-all ${
                dragIndex === i ? 'opacity-50 border-brand-400' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <GripVertical size={15} className="text-slate-300 shrink-0" />
              <span className="text-sm text-slate-700 grow">{SECTION_LABELS[id]}</span>
              <button
                type="button"
                aria-label={`Move ${SECTION_LABELS[id]} up`}
                disabled={i === 0}
                onClick={() => moveSection(i, -1)}
                className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30"
              >
                <ChevronUp size={15} />
              </button>
              <button
                type="button"
                aria-label={`Move ${SECTION_LABELS[id]} down`}
                disabled={i === order.length - 1}
                onClick={() => moveSection(i, 1)}
                className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30"
              >
                <ChevronDown size={15} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
