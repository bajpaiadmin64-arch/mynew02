import React, { useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft, User, FileText, Briefcase, GraduationCap, Wrench, FolderGit2, Award,
  Languages, Trophy, Heart, Palette, Download, Save, Check, RefreshCw, Edit3, Eye,
} from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { computeProgress } from '../utils/progress'
import { exportResumePdf, pdfFilename } from '../utils/pdf'
import { validateContact } from '../utils/validation'
import { Button } from '../components/ui/Button'
import { PreviewPane } from '../components/preview/PreviewPane'
import { TemplatePicker } from '../components/builder/TemplatePicker'
import { CustomizePanel } from '../components/builder/CustomizePanel'
import { PersonalForm } from '../components/builder/forms/PersonalForm'
import { SummaryForm } from '../components/builder/forms/SummaryForm'
import { EducationForm } from '../components/builder/forms/EducationForm'
import { ExperienceForm } from '../components/builder/forms/ExperienceForm'
import { SkillsForm } from '../components/builder/forms/SkillsForm'
import { ProjectsForm } from '../components/builder/forms/ProjectsForm'
import { CertificationsForm } from '../components/builder/forms/CertificationsForm'
import { LanguagesForm } from '../components/builder/forms/LanguagesForm'
import { AchievementsForm } from '../components/builder/forms/AchievementsForm'
import { InterestsForm } from '../components/builder/forms/InterestsForm'

const NAV_ITEMS = [
  { id: 'personal', label: 'Personal Info', icon: User },
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'languages', label: 'Languages', icon: Languages },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'interests', label: 'Interests', icon: Heart },
]

type MobileTab = 'details' | 'design' | 'preview'

export function BuilderPage() {
  const { data, customization, setCustomization, saveProgress, isSaved, notify, resetResume, loadSample } = useResume()
  const [active, setActive] = useState('personal')
  const [mobileTab, setMobileTab] = useState<MobileTab>('details')
  const [downloading, setDownloading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const centerRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const progress = computeProgress(data)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  const goToSection = (id: string) => {
    setActive(id)
    if (centerRef.current) {
      const el = sectionRefs.current[id]
      if (el) {
        const top = el.getBoundingClientRect().top - centerRef.current.getBoundingClientRect().top + centerRef.current.scrollTop - 12
        centerRef.current.scrollTo({ top, behavior: 'smooth' })
      }
    }
  }

  const onScrollCenter = useCallback(() => {
    const center = centerRef.current
    if (!center) return
    const items = Object.entries(sectionRefs.current)
    let current = ''
    for (const [id, el] of items) {
      if (el && el.offsetTop - center.scrollTop <= 120) current = id
    }
    if (current && current !== active) setActive(current)
  }, [active])

  const handleDownload = async () => {
    const errors = validateContact(data)
    if (errors.length > 0) {
      notify('error', errors[0].message)
      goToSection('personal')
      return
    }
    setDownloading(true)
    try {
      const { pageCount } = await exportResumePdf(data, customization, pdfFilename(data.contact))
      setShowSuccess(true)
      notify('success', `Your resume was generated (${pageCount} page${pageCount > 1 ? 's' : ''}). Check your downloads.`)
      setTimeout(() => setShowSuccess(false), 2600)
    } catch {
      notify('error', 'Your resume could not be generated. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  const formSections = [
    'personal', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'achievements', 'interests',
  ]

  const renderForm = (id: string) => {
    switch (id) {
      case 'personal': return <PersonalForm />
      case 'summary': return <SummaryForm />
      case 'experience': return <ExperienceForm />
      case 'education': return <EducationForm />
      case 'skills': return <SkillsForm />
      case 'projects': return <ProjectsForm />
      case 'certifications': return <CertificationsForm />
      case 'languages': return <LanguagesForm />
      case 'achievements': return <AchievementsForm />
      case 'interests': return <InterestsForm />
      default: return null
    }
  }

  const GoBack = (
    <div className="flex items-center gap-2 pb-3">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium">
        <ArrowLeft size={14} /> Back to home
      </Link>
    </div>
  )

  return (
    <div className="h-screen flex flex-col bg-slate-100 relative">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-3 shrink-0 z-20">
        <Link to="/" aria-label="Back to home" className="p-2 -ml-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 hidden sm:inline-flex">
          <ArrowLeft size={18} />
        </Link>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white flex items-center justify-center shrink-0">
          <FileText size={16} />
        </div>
        <div className="min-w-0 flex-1 max-w-md">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-medium text-slate-600 truncate">Resume Completion</span>
            <span className="text-xs font-bold text-brand-700 tabular-nums">{progress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={saveProgress} className="hidden md:inline-flex">
            {isSaved ? <Check size={14} /> : <Save size={14} />} {isSaved ? 'Saved' : 'Save Progress'}
          </Button>
          <Button size="sm" onClick={handleDownload} loading={downloading} className="!bg-emerald-600 hover:!bg-emerald-700 focus-visible:!ring-emerald-500">
            {showSuccess ? <Check size={14} /> : <Download size={14} />} Download PDF
          </Button>
        </div>
      </div>

      {/* Mobile top actions */}
      {!isDesktop && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500 mr-auto">
            {activeSectionLabel(active)}
          </span>
          <Button variant="secondary" size="sm" onClick={saveProgress} className="!py-1.5">
            {isSaved ? 'Saved' : 'Save'}
          </Button>
        </div>
      )}

      {isDesktop ? (
        <>
          {/* Desktop 3-column body */}
          <div className="grid grid-cols-[230px_1fr_520px] xl:grid-cols-[250px_1fr_560px] gap-0 grow min-h-0">
        {/* Left: section nav */}
        <aside className="bg-white border-r border-slate-200 overflow-y-auto p-4 min-h-0">
          {GoBack}
          <nav className="flex flex-col gap-0.5" aria-label="Resume sections">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSection(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors text-left ${
                  active === item.id ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <item.icon size={15} className={active === item.id ? 'text-brand-600' : 'text-slate-400'} />
                {item.label}
              </button>
            ))}
            <div className="my-2 border-t border-slate-100" />
            <button
              type="button"
              onClick={() => mobileTab === 'design' ? setMobileTab('details') : setMobileTab('design')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors text-left mb-2 ${
                mobileTab === 'design' ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Palette size={15} className={mobileTab === 'design' ? 'text-brand-600' : 'text-slate-400'} />
              Templates & Design
            </button>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 mt-auto">
              <div className="flex items-center gap-2 mb-1.5">
                <RefreshCw size={13} className="text-brand-600" /> <span className="text-xs font-semibold text-slate-700">Need a head start?</span>
              </div>
              <div className="flex gap-1.5 mt-2">
                <button type="button" onClick={() => { if (window.confirm('Replace current data with a sample resume?')) loadSample() }} className="btn btn-secondary !py-1 !px-2 text-xs">Load sample</button>
                <button type="button" onClick={() => { if (window.confirm('Clear all resume data? This cannot be undone.')) resetResume() }} className="btn btn-danger !py-1 !px-2 text-xs">Reset</button>
              </div>
            </div>
          </nav>
        </aside>

        {/* Center: forms or design panel */}
        <div className="min-w-0 min-h-0 flex flex-col bg-slate-50">
          {mobileTab === 'design' ? (
            <div className="overflow-y-auto grow p-5 sm:p-6 flex flex-col gap-6">
              <h1 className="text-lg font-semibold text-slate-900">Choose a Template</h1>
              <TemplatePicker selectedId={customization.templateId} onSelect={(id) => setCustomization({ templateId: id })} />
              <div className="card p-5 sm:p-6">
                <h1 className="text-lg font-semibold text-slate-900 mb-4">Customize Your Design</h1>
                <CustomizePanel />
              </div>
            </div>
          ) : (
            <div ref={centerRef} onScroll={onScrollCenter} className="overflow-y-auto grow p-5 sm:p-6 space-y-6">
              {formSections.map((id) => (
                <div key={id} ref={(el) => { sectionRefs.current[id] = el as HTMLDivElement | null }}>
                  {renderForm(id)}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: live preview */}
        <div className="bg-slate-200/60 min-h-0 min-w-0 border-l border-slate-200">
          <PreviewPane showDownload onDownload={handleDownload} downloading={downloading} />
        </div>
        </div>
        {/* Mobile top Save actions never shown on mobile (handled above) */}
      </>
      ) : (
      <>
      {/* Mobile body */}
      <div className="grow min-h-0 flex flex-col">
        {mobileTab === 'preview' ? (
          <PreviewPane showDownload onDownload={handleDownload} downloading={downloading} />
        ) : mobileTab === 'design' ? (
          <div className="overflow-y-auto grow p-4 flex flex-col gap-5 bg-slate-50">
            <h1 className="text-lg font-semibold text-slate-900">Choose a Template</h1>
            <TemplatePicker selectedId={customization.templateId} onSelect={(id) => setCustomization({ templateId: id })} />
            <div className="card p-5">
              <h1 className="text-lg font-semibold text-slate-900 mb-4">Customize Your Design</h1>
              <CustomizePanel />
            </div>
            <Button size="sm" onClick={handleDownload} loading={downloading} className="!bg-emerald-600 hover:!bg-emerald-700 mb-16">
              <Download size={14} /> Download PDF
            </Button>
          </div>
        ) : (
          <div ref={centerRef} onScroll={onScrollCenter} className="overflow-y-auto grow p-4 space-y-5 bg-slate-50 pb-20">
            {formSections.map((id) => (
              <div key={id} ref={(el) => { sectionRefs.current[id] = el as HTMLDivElement | null }}>
                {renderForm(id)}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 flex items-stretch">
        {(
          [
            { id: 'details', label: 'Details', icon: Edit3 },
            { id: 'design', label: 'Design', icon: Palette },
            { id: 'preview', label: 'Preview', icon: Eye },
          ] as { id: MobileTab; label: string; icon: React.ElementType }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMobileTab(t.id)}
            aria-current={mobileTab === t.id}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors ${
              mobileTab === t.id ? 'text-brand-700' : 'text-slate-500'
            }`}
          >
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${mobileTab === t.id ? 'bg-brand-50' : ''}`}>
              <t.icon size={16} />
            </span>
            {t.label}
          </button>
        ))}
      </div>
      </>
      )}
    </div>
  )
}

function activeSectionLabel(id: string): string {
  return NAV_ITEMS.find((n) => n.id === id)?.label ?? 'Resume Builder'
}