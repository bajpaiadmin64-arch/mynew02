import { ArrowRight, Mail, Phone } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { OWNER } from '../data/content'

const CONTACTS = [
  {
    icon: Phone,
    title: 'Phone',
    value: OWNER.phone,
    href: `tel:${OWNER.phone}`,
    note: 'Click to call — fastest way to reach us',
    action: 'Call now',
  },
  {
    icon: Mail,
    title: 'Email',
    value: OWNER.email,
    href: `mailto:${OWNER.email}`,
    note: 'Prefer writing? We reply to every message',
    action: 'Send email',
  },
]

export function ContactPage() {
  return (
    <PageShell>
      {/* Contact section */}
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">Contact</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Get in Touch
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Questions, feedback or feature ideas? Reach out directly to the owner of ResumeCraft —
            every message is read personally.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mt-12">
          <div className="grid sm:grid-cols-2 gap-6">
            {CONTACTS.map((c) => (
              <a
                key={c.title}
                href={c.href}
                className="group card p-6 sm:p-7 hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <c.icon size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-semibold text-slate-900">{c.title}</h2>
                      <span className="text-brand-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                        <ArrowRight size={16} />
                      </span>
                    </div>
                    <p className="mt-1 font-medium text-slate-800 break-words">{c.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{c.note}</p>
                    <span className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-brand-600 group-hover:text-brand-700 transition-colors">
                      {c.action}
                      <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Owner of ResumeCraft:{' '}
            <span className="font-medium text-slate-700">{OWNER.name}</span>
          </p>
        </div>
      </section>

      {/* Website owner section */}
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-navy-950 text-white p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" aria-hidden="true">
              <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-brand-400" />
              <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-indigo-400" />
            </div>
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-300">
                Built &amp; Owned by {OWNER.name}
              </p>
              <span className="mx-auto mt-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center text-xl font-bold shadow-pop">
                UB
              </span>
              <h2 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight">
                {OWNER.name}
              </h2>
              <p className="mt-1 text-sm text-white/60">Creator &amp; Owner · ResumeCraft</p>

              <div className="mx-auto mt-6 max-w-xl space-y-3 text-white/85 leading-relaxed">
                <p>ResumeCraft is proudly designed and developed by {OWNER.name}.</p>
                <p>
                  Built with the goal of making professional, job-ready resumes accessible to
                  everyone for free.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={`tel:${OWNER.phone}`}
                  className="btn bg-white text-navy-950 hover:bg-slate-100"
                >
                  <Phone size={16} /> {OWNER.phone}
                </a>
                <a
                  href={`mailto:${OWNER.email}`}
                  className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10"
                >
                  <Mail size={16} /> {OWNER.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
