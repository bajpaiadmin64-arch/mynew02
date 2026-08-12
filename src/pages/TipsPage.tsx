import { Link } from 'react-router-dom'
import { Lightbulb, ArrowRight } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { TIPS } from '../data/content'

export function TipsPage() {
  return (
    <PageShell>
      <section className="py-14 sm:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">Resume tips</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Advice that actually gets you interviews
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Practical, proven guidance for writing a resume that recruiters finish reading — and
            ATS systems can parse.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TIPS.map((t, i) => (
            <div key={t.title} className="card p-6 hover:shadow-card-lg transition-shadow">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Lightbulb size={16} />
                </span>
                <span className="text-xs font-bold text-slate-400">TIP {i + 1}</span>
              </div>
              <h2 className="font-semibold text-slate-900">{t.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/builder">
            <Button size="lg">
              Put these tips into practice <ArrowRight size={17} />
            </Button>
          </Link>
        </div>
      </section>
    </PageShell>
  )
}