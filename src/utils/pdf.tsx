import { createRoot } from 'react-dom/client'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import type { ResumeData, Customization } from '../types/resume'
import { ResumePreview } from '../components/preview/ResumePreview'

const PAGE_WIDTH = 794
const PAGE_HEIGHT = 1123
const SCALE = 2

export interface ExportResult {
  pageCount: number
}

async function waitForFonts(): Promise<void> {
  try {
    await document.fonts.ready
  } catch {
    /* ignore */
  }
  await new Promise((r) => setTimeout(r, 250))
}

export async function exportResumePdf(
  data: ResumeData,
  customization: Customization,
  filename: string
): Promise<ExportResult> {
  const container = document.createElement('div')
  container.style.cssText = `position: fixed; left: -10000px; top: 0; width: ${PAGE_WIDTH}px; background: #ffffff; z-index: -1000;`
  document.body.appendChild(container)

  const root = createRoot(container)
  try {
    root.render(
      <div id="resume-export-root">
        <ResumePreview data={data} customization={customization} />
      </div>
    )
    await waitForFonts()
    await new Promise((r) => setTimeout(r, 300))

    const el = container.querySelector('#resume-export-root') as HTMLElement
    if (!el) throw new Error('resume element not found')

    const canvas = await html2canvas(el, {
      scale: SCALE,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      onclone: (doc) => {
        doc.querySelectorAll('.resume-page').forEach((p) => {
          const st = p as HTMLElement
          st.style.breakAfter = 'auto'
          st.style.pageBreakAfter = 'auto'
        })
      },
    })

    const pw = PAGE_WIDTH * SCALE
    const ph = PAGE_HEIGHT * SCALE
    const pageCount = Math.max(1, Math.ceil(canvas.height / ph))

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
    for (let i = 0; i < pageCount; i += 1) {
      const pageCanvas = document.createElement('canvas')
      pageCanvas.width = pw
      pageCanvas.height = ph
      const ctx = pageCanvas.getContext('2d')
      if (!ctx) throw new Error('canvas context unavailable')
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, pw, ph)
      ctx.drawImage(canvas, 0, i * ph, pw, ph, 0, 0, pw, ph)
      const img = pageCanvas.toDataURL('image/jpeg', 0.96)
      if (i > 0) pdf.addPage()
      pdf.addImage(img, 'JPEG', 0, 0, 210, 297, undefined, 'FAST')
    }

    pdf.save(filename)
    return { pageCount }
  } finally {
    root.unmount()
    container.remove()
  }
}

export function pdfFilename(contact: ResumeData['contact']): string {
  const name = (contact.fullName || 'My Resume')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${name || 'my-resume'}-resume.pdf`
}
