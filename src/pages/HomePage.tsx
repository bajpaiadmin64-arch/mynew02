import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, LayoutTemplate, FileDown, Eye, PenLine, ShieldCheck, Sparkles,
  MonitorSmartphone, Zap, CheckCircle2, Star, Lightbulb, MousePointerClick,
} from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { FAQS, TIPS } from '../data/content'
import { BackgroundDots, HeroMockup, TemplateThumbGrid } from '../components/landing/showcase'

const STEPS = [
  {
    icon: PenLine,
    title: 'Fill in your details',
    text: 'Add your personal info, experience, education, skills and more through a clean, guided form.',
  },
  {
    icon: LayoutTemplate,
    title: 'Pick a template',
    text: 'Choose from 10 professionally designed, ATS-friendly templates and customize colors, fonts and spacing.',
  },
  {
    icon: Eye,
    title: 'Preview live',
    text: 'Watch your resume update in real time on a pixel-accurate A4 preview as you type.',
  },
  {
    icon: FileDown,
    title: 'Download PDF',
    text: 'Export a crisp, high-quality PDF that matches your preview exactly. No watermark, no paywall.',
  },
]

const FEATURES = [
  { icon: LayoutTemplate, title: '10 premium templates', text: 'Executive, Modern, Minimal, Tech and more — each with a distinct professional layout.' },
  { icon: ShieldCheck, title: 'ATS-friendly options', text: 'Three dedicated templates pass applicant tracking systems with clean, parseable structure.' },
  { icon: Eye, title: 'Real-time preview', text: 'A pixel-accurate A4 preview updates instantly with every word you type.' },
  { icon: FileDown, title: 'Instant PDF export', text: 'Download a print-quality, multi-page PDF that matches your preview exactly.' },
  { icon: MonitorSmartphone, title: 'Works everywhere', text: 'Fully responsive builder that feels great on desktop, tablet and mobile.' },
  { icon: Zap, title: 'Fast & private', text: 'No sign-up required. All data stays on your device via local browser storage.' },
  { icon: MousePointerClick, title: 'Smart form experience', text: 'Drag-and-drop sections, duplicate entries, validation and helpful guidance built in.' },
  { icon: Sparkles, title: 'Summary assistant', text: 'Generate a professional summary from your details with our local suggestion engine.' },
]

const WHY = [
  { title: 'Genuinely free', text: 'No trials, no locked templates, no watermarks. Every feature is free forever.' },
  { title: 'Privacy-first', text: 'Your resume never leaves your device. Nothing is uploaded to any server.' },
  { title: 'Job-ready output', text: 'Resumes are structured around what recruiters and ATS systems actually look for.' },
  { title: 'Crafted for careers', text: 'Built by people who obsess over typography, spacing and readability.' },
]

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-12">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">{title}</h2>
      {text && <p className="mt-4 text-slate-600 leading-relaxed">{text}</p>}
    </div>
  )
}

export function HomePage() {
  return (
    <PageShell wide>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <BackgroundDots />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 sm:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm mb-6">
                <ShieldCheck size={13} className="text-emerald-500" />
                Free forever · No sign-up · Data stays on your device
              </div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight text-balance leading-[1.08]">
                Build a Professional Resume in <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">Minutes</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
                Create a job-ready resume with premium templates, live preview and instant PDF
                download — completely free.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/builder">
                  <Button size="lg">
                    Create My Resume <ArrowRight size={17} />
                  </Button>
                </Link>
                <a href="#templates">
                  <Button size="lg" variant="secondary">
                    Explore Templates
                  </Button>
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> 10 professional templates</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> High-quality PDF</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> Works on any device</span>
              </div>
            </div>
            <div className="animate-fade-in-up hidden sm:block" style={{ animationDelay: '120ms' }}>
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionHeading
            eyebrow="How it works"
            title="From blank page to job-ready in four steps"
            text="No registration, no long learning curve. Just create, customize, and download."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative card p-6 hover:shadow-card-lg transition-shadow">
                <span className="absolute top-5 right-6 text-4xl font-extrabold text-slate-100 leading-none">{i + 1}</span>
                <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
                  <s.icon size={20} />
                </span>
                <h3 className="font-semibold text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionHeading
            eyebrow="Resume templates"
            title="Templates crafted for every career stage"
            text="Each of our 10 templates uses a genuinely different layout — from sidebar designs to ATS-optimized single columns."
          />
          <TemplateThumbGrid />
          <div className="text-center mt-10">
            <Link to="/templates">
              <Button variant="secondary" size="lg">
                Browse all templates <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionHeading
            eyebrow="Features"
            title="Everything you need, nothing you don’t"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-5 hover:shadow-card-lg transition-all duration-200 hover:-translate-y-0.5">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white flex items-center justify-center mb-4 shadow-sm">
                  <f.icon size={18} />
                </span>
                <h3 className="font-semibold text-slate-900 text-[15px]">{f.title}</h3>
                <p className="text-[13px] text-slate-600 mt-1.5 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">Why choose us</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                A hiring-first approach, wrapped in a premium product
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                We built ResumeCraft around one question: “Will this resume get the interview?”
                Every template, tip and control exists to make your application stronger.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                {WHY.map((w) => (
                  <div key={w.title} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={15} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-[15px]">{w.title}</h3>
                      <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">{w.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-navy-950 text-white p-8 sm:p-10 relative overflow-hidden">
              <div className="relative z-10">
                <Star className="text-amber-400" size={22} />
                <blockquote className="mt-4 text-lg leading-relaxed text-white/90">
                  “I went from a formatting nightmare to a clean, professional resume in under ten
                  minutes. The ATS-friendly template got me straight to interviews.”
                </blockquote>
                <div className="mt-5 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center font-bold">PM</span>
                  <div>
                    <div className="text-sm font-semibold">Priya M.</div>
                    <div className="text-xs text-white/60">Software Engineer, hired in 3 weeks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume tips */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionHeading
            eyebrow="Resume tips"
            title="Write a resume that gets read"
            text="A few proven practices that recruiters and hiring managers notice."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TIPS.map((t, i) => (
              <div key={t.title} className="card p-5 hover:shadow-card-lg transition-shadow">
                <div className="flex items-center gap-2 mb-2.5">
                  <Lightbulb size={15} className="text-brand-600" />
                  <span className="text-xs font-bold text-brand-700 uppercase tracking-wide">Tip {i + 1}</span>
                </div>
                <h3 className="font-semibold text-slate-900 text-[15px]">{t.title}</h3>
                <p className="text-[13px] text-slate-600 mt-1.5 leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <FaqAccordion />
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-indigo-600 px-8 sm:px-12 py-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" aria-hidden="true">
              <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white" />
              <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-white" />
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Your next opportunity starts with one resume.
              </h2>
              <p className="mt-4 text-white/85 max-w-xl mx-auto">
                Join thousands of students, freshers and professionals who build standout resumes
                with ResumeCraft — free.
              </p>
              <Link to="/builder" className="mt-8 inline-block">
                <Button size="lg" className="!bg-white !text-brand-700 hover:!bg-slate-100 shadow-lg">
                  Create My Resume <ArrowRight size={17} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="flex flex-col gap-3">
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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </span>
          </button>
          {open === i && (
            <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed animate-fade-in">{f.a}</div>
          )}
        </div>
      ))}
    </div>
  )
}