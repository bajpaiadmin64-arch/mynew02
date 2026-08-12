import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { FAQS } from '../data/content'

export function FAQPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <PageShell>
      <section className="py-14 sm:py-20">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">FAQ</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Everything you need to know about building, saving and downloading your resume.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {FAQS.map((f, i) => (
            <div key={i} className={`card overflow-hidden transition-colors ${open === i ? 'ring-1 ring-brand-200' : ''}`}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-medium text-slate-900">{f.q}</span>
                <span className={`shrink-0 text-brand-600 transition-transform ${open === i ? 'rotate-180' : ''}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed animate-fade-in">{f.a}</div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-600 mb-4">Still have questions?</p>
          <div className="flex justify-center gap-3">
            <Link to="/contact">
              <Button variant="secondary" size="lg">Contact us</Button>
            </Link>
            <Link to="/builder">
              <Button size="lg">
                Start building <ArrowRight size={17} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}