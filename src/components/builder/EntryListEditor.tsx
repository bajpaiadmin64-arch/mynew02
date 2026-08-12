import React, { useState } from 'react'
import { Plus, ChevronDown, Copy, Trash2, ChevronUp, GripVertical } from 'lucide-react'
import { Button } from '../ui/Button'

export interface EntryListEditorProps<T> {
  entries: T[]
  addLabel: string
  titleOf: (e: T) => string
  subtitleOf?: (e: T) => string | undefined
  onAdd: () => void
  onUpdate: (id: string, patch: Partial<T>) => void
  onRemove: (id: string) => void
  onDuplicate: (id: string) => void
  onMove: (id: string, dir: -1 | 1) => void
  renderFields: (entry: T, index: number, patch: (p: Partial<T>) => void) => React.ReactNode
  emptyTitle: string
  emptyDescription: string
}

export function EntryListEditor<T extends { id: string }>({
  entries,
  addLabel,
  titleOf,
  subtitleOf,
  onAdd,
  onUpdate,
  onRemove,
  onDuplicate,
  onMove,
  renderFields,
  emptyTitle,
  emptyDescription,
}: EntryListEditorProps<T>) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [dragId, setDragId] = useState<string | null>(null)

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id))

  const onDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return
    const from = entries.findIndex((e) => e.id === dragId)
    const to = entries.findIndex((e) => e.id === targetId)
    if (from === -1 || to === -1) return
    const dir = to > from ? 1 : -1
    const steps = Math.abs(to - from)
    for (let s = 0; s < steps; s += 1) onMove(dragId, dir)
    setDragId(null)
  }

  if (entries.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-6 py-10 text-center animate-fade-in">
        <div className="mx-auto w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3 shadow-sm">
          <Plus size={20} />
        </div>
        <p className="text-sm font-medium text-slate-700">{emptyTitle}</p>
        <p className="text-xs text-slate-500 mt-1 mb-5">{emptyDescription}</p>
        <Button variant="secondary" size="sm" onClick={onAdd}>
          <Plus size={15} /> {addLabel}
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {entries.map((entry, i) => {
        const visible = openId === entry.id || (openId === null && entries.length === 1)
        return (
          <div
            key={entry.id}
            draggable
            onDragStart={() => setDragId(entry.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(entry.id)}
            onDragEnd={() => setDragId(null)}
            className={`card transition-all ${dragId === entry.id ? 'opacity-50 ring-2 ring-brand-400' : ''}`}
          >
            <div className="flex items-center gap-2 px-4 py-3 cursor-pointer select-none" onClick={() => toggle(entry.id)}>
              <GripVertical size={15} className="text-slate-300 shrink-0 cursor-grab" />
              <div className="grow min-w-0">
                <div className="text-sm font-semibold text-slate-800 truncate">{titleOf(entry)}</div>
                {subtitleOf && subtitleOf(entry) && <div className="text-xs text-slate-500 truncate">{subtitleOf(entry)}</div>}
              </div>
              <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
                <IconBtn label="Move up" disabled={i === 0} onClick={() => onMove(entry.id, -1)}>
                  <ChevronUp size={15} />
                </IconBtn>
                <IconBtn label="Move down" disabled={i === entries.length - 1} onClick={() => onMove(entry.id, 1)}>
                  <ChevronDown size={15} />
                </IconBtn>
                <IconBtn label="Duplicate entry" onClick={() => onDuplicate(entry.id)}>
                  <Copy size={15} />
                </IconBtn>
                <IconBtn label="Delete entry" danger onClick={() => onRemove(entry.id)}>
                  <Trash2 size={15} />
                </IconBtn>
                <span className={`ml-1 text-slate-400 transition-transform ${visible ? 'rotate-180' : ''}`}>
                  <ChevronDown size={16} />
                </span>
              </div>
            </div>
            {visible && (
              <div className="px-4 pb-4 pt-1 border-t border-slate-100 animate-fade-in">
                {renderFields(entry, i, (patch) => onUpdate(entry.id, patch))}
              </div>
            )}
          </div>
        )
      })}
      <Button variant="secondary" size="sm" className="self-start" onClick={onAdd}>
        <Plus size={15} /> {addLabel}
      </Button>
    </div>
  )
}

function IconBtn({
  label,
  onClick,
  children,
  disabled,
  danger,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
  disabled?: boolean
  danger?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`p-1.5 rounded-lg transition-colors disabled:opacity-30 ${
        danger ? 'text-slate-400 hover:text-rose-600 hover:bg-rose-50' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
      }`}
    >
      {children}
    </button>
  )
}
