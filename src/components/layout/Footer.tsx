import { Link } from 'react-router-dom'
import { FileText, Lock, Mail, Phone } from 'lucide-react'
import { OWNER } from '../../data/content'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Resume Builder', to: '/builder' },
  { label: 'Templates', to: '/templates' },
  { label: 'Resume Tips', to: '/tips' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
]

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-500 text-white flex items-center justify-center">
                <FileText size={16} />
              </span>
              <span className="font-bold text-lg text-white tracking-tight">
                Resume<span className="text-brand-400">Craft</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-400">
              Professional resumes. Completely free.
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-white">Created &amp; Owned by {OWNER.name}</h3>
              <ul className="mt-3 flex flex-col gap-2.5 text-sm">
                <li>
                  <a
                    href={`tel:${OWNER.phone}`}
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <Phone size={15} className="text-brand-400 shrink-0" /> {OWNER.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${OWNER.email}`}
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <Mail size={15} className="text-brand-400 shrink-0" /> {OWNER.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2 text-xs text-slate-400">
              <Lock size={14} className="mt-0.5 shrink-0" />
              <p>
                Your resume data stays on your device unless you choose to save or export it.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.slice(0, 4).map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Support &amp; Legal</h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.slice(4).map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ResumeCraft. All rights reserved.</p>
          <p>Created &amp; Owned by {OWNER.name}.</p>
        </div>
      </div>
    </footer>
  )
}
