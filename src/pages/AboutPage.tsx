import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { OWNER } from '../data/content'

export function AboutPage() {
  return (
    <PageShell>
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">About</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            About ResumeCraft
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            ResumeCraft is a free online resume-building platform created by Utkarsh Bajpai to help
            students, freshers and professionals create clean, professional and job-ready resumes
            without paying for premium templates.
          </p>
        </div>

        <div className="max-w-xl mx-auto mt-12">
          <div className="card p-8 sm:p-10 text-center hover:shadow-card-lg transition-shadow">
            <span className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-pop">
              UB
            </span>
            <h2 className="mt-5 text-xl font-bold text-slate-900">{OWNER.name}</h2>
            <p className="text-sm font-medium text-brand-600">
              Founder &amp; Owner · ResumeCraft
            </p>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {OWNER.name} is the creator and owner of ResumeCraft, focused on making
              professional resume-building free and accessible to everyone.
            </p>

            <div className="mt-7 pt-7 border-t border-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                Contact
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a href={`tel:${OWNER.phone}`} className="btn btn-secondary">
                  <Phone size={16} /> Phone: {OWNER.phone}
                </a>
                <a href={`mailto:${OWNER.email}`} className="btn btn-secondary">
                  <Mail size={16} /> {OWNER.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/builder">
              <Button size="lg">
                Start building for free <ArrowRight size={17} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
