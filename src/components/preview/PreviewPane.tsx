import React, { useEffect, useRef, useState } from 'react'
import { ZoomIn, ZoomOut, Maximize2, Scan, X, Download, FileText } from 'lucide-react'
import { ResumePreview } from './ResumePreview'
import { Button } from '../ui/Button'

const PAGE_WIDTH = 794
const PAGE_HEIGHT = 1123

export interface PreviewPaneProps {
  zoomControls?: boolean
  showDownload?: boolean
  onDownload?: () => void
  downloading?: boolean
}

export function PreviewPane({ zoomControls = true, showDownload = false, onDownload, downloading }: PreviewPaneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const resumeWrapRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(0.7)
  const [fitZoom, setFitZoom] = useState(0.7)
  const [fitMode, setFitMode] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)
  const [contentHeight, setContentHeight] = useState(PAGE_HEIGHT)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const compute = () => {
      const w = el.clientWidth
      const pad = 48
      const fz = Math.max(0.2, (w - pad) / PAGE_WIDTH)
      setFitZoom(Number(fz.toFixed(3)))
      if (fitMode) setZoom(Number(fz.toFixed(3)))
    }
    compute()
    const ro = new ResizeObserver(compute)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fitMode, fullscreen])

  useEffect(() => {
    const el = resumeWrapRef.current
    if (!el) return
    const observe = () => {
      const h = el.querySelector('.resume-page')?.getBoundingClientRect().height
      if (h) setContentHeight(h)
    }
    observe()
    const ro = new ResizeObserver(observe)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const toggleFit = () => {
    if (!fitMode) setZoom(fitZoom)
    setFitMode((v) => !v)
  }

  const handleZoom = (delta: number) => {
    setFitMode(false)
    setZoom((z) => Math.min(1.5, Math.max(0.2, Number((z + delta).toFixed(2)))))
  }

  const pageCount = Math.max(1, Math.ceil(contentHeight / PAGE_HEIGHT))

  const resumeEl = (
    <div ref={resumeWrapRef} style={{ width: PAGE_WIDTH * zoom }}>
      <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
        <ResumePreview />
      </div>
    </div>
  )

  const body = (
    <div
      ref={containerRef}
      className="relative overflow-auto bg-slate-200/70 bg-[radial-gradient(circle_at_1px_1px,#cbd5e1_1px,transparent_0)] [background-size:18px_18px]"
    >
      <div className="flex flex-col items-center min-h-full justify-start py-8 px-5">
        <div className="shadow-card-lg shrink-0">{resumeEl}</div>
      </div>
    </div>
  )

  const toolbar = (
    <>
      <ToolbarButton label="Zoom out" onClick={() => handleZoom(-0.1)} icon={<ZoomOut size={15} />} />
      <span className="text-xs text-slate-500 w-11 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
      <ToolbarButton label="Zoom in" onClick={() => handleZoom(0.1)} icon={<ZoomIn size={15} />} />
      <ToolbarButton label="Fit to width" onClick={toggleFit} icon={<Scan size={15} />} />
      <ToolbarButton label="Full screen" onClick={() => setFullscreen(true)} icon={<Maximize2 size={15} />} />
      <div className="ml-auto flex items-center gap-2">
        {showDownload && (
          <Button variant="success" size="sm" onClick={onDownload} loading={downloading}>
            <Download size={14} /> Download PDF
          </Button>
        )}
        <span className="text-xs text-slate-500 bg-slate-100 rounded-full px-2.5 py-1 flex items-center gap-1.5">
          <FileText size={12} />
          {pageCount} page{pageCount > 1 ? 's' : ''}
        </span>
      </div>
    </>
  )

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col animate-fade-in">
        <div className="flex items-center gap-1 px-4 py-2.5 shrink-0 border-b border-white/10">
          <span className="text-white/80 text-sm font-medium mr-auto">Resume Preview</span>
          {zoomControls && toolbar}
          <span className="mx-1 h-5 w-px bg-white/15" />
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            aria-label="Exit fullscreen"
            className="p-2 rounded-lg text-white/80 hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>
        <div className="grow min-h-0">{body}</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      {zoomControls && <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-200 bg-white shrink-0">{toolbar}</div>}
      <div className="grow min-h-0">{body}</div>
    </div>
  )
}

function ToolbarButton({ label, onClick, icon }: { label: string; onClick: () => void; icon: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
    >
      {icon}
    </button>
  )
}
