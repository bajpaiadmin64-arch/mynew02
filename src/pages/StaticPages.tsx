import React from 'react'
import { PageShell } from '../components/layout/PageShell'

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="mt-3 text-sm text-slate-600 leading-relaxed space-y-3">{children}</div>
    </section>
  )
}

export function PrivacyPage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto py-14 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">Privacy</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: August 2026</p>

        <LegalSection title="Your data stays with you">
          <p>
            ResumeCraft is designed to work entirely in your browser. The information you enter
            into the resume builder is stored in your device’s local storage — it is not uploaded
            to any server, and we do not collect or store it ourselves.
          </p>
          <p>
            Your resume data stays on your device unless you choose to save or export it. Clearing
            your browser data will remove locally stored resumes.
          </p>
        </LegalSection>

        <LegalSection title="What we do not do">
          <p>
            We do not require registration, do not track you across websites, do not use invasive
            analytics, and do not sell your personal information. We never have access to the
            content of your resume.
          </p>
        </LegalSection>

        <LegalSection title="Browser storage">
          <p>
            We use your browser’s localStorage solely to auto-save your resume progress so you
            don’t lose work between visits. This data never leaves your device.
          </p>
        </LegalSection>

        <LegalSection title="External services">
          <p>
            Fonts are loaded from Google Fonts, which may process limited technical data (such as
            your IP address) according to Google’s privacy policy. No resume content is shared
            with any third party.
          </p>
        </LegalSection>
      </div>
    </PageShell>
  )
}

export function TermsPage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto py-14 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3">Terms</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Terms of Service</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: August 2026</p>

        <LegalSection title="Acceptance of terms">
          <p>
            By using ResumeCraft you agree to these terms. ResumeCraft is provided as a free,
            self-serve tool for creating personal resumes.
          </p>
        </LegalSection>

        <LegalSection title="Use of the service">
          <p>
            You may use ResumeCraft to create resumes for your own professional purposes. You agree
            not to misuse the service, attempt to disrupt it, or use it for unlawful activity.
          </p>
        </LegalSection>

        <LegalSection title="No warranty">
          <p>
            The service is provided “as is” without warranty of any kind. While we work hard to
            keep it reliable, we are not responsible for lost data. Please use “Save Progress” and
            export your resume regularly.
          </p>
        </LegalSection>

        <LegalSection title="Limitation of liability">
          <p>
            ResumeCraft provides tools and templates; final responsibility for your resume content
            and job applications rests with you. We are not liable for outcomes of any job
            application.
          </p>
        </LegalSection>
      </div>
    </PageShell>
  )
}

export function NotFoundPage() {
  return (
    <PageShell>
      <div className="py-24 text-center">
        <p className="text-6xl font-extrabold text-slate-200">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-2 text-slate-600">The page you’re looking for doesn’t exist.</p>
        <a href="#/" className="btn btn-primary mt-8">Back to home</a>
      </div>
    </PageShell>
  )
}