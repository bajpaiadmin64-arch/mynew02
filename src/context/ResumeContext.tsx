import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type {
  ResumeData,
  Customization,
  ContactInfo,
  SectionId,
  ToastMessage,
  EducationEntry,
  ExperienceEntry,
  SkillEntry,
  ProjectEntry,
  CertificationEntry,
  LanguageEntry,
  AchievementEntry,
  InterestEntry,
} from '../types/resume'
import { createEmptyResume, DEFAULT_SECTION_ORDER } from '../types/resume'
import { uid } from '../utils/uid'

const STORAGE_KEY = 'resumecraft:resume:v1'
const CUSTOM_KEY = 'resumecraft:custom:v1'

type EntryOf<T extends SectionId> = T extends 'education'
  ? EducationEntry
  : T extends 'experience'
    ? ExperienceEntry
    : T extends 'skills'
      ? SkillEntry
      : T extends 'projects'
        ? ProjectEntry
        : T extends 'certifications'
          ? CertificationEntry
          : T extends 'languages'
            ? LanguageEntry
            : T extends 'achievements'
              ? AchievementEntry
              : T extends 'interests'
                ? InterestEntry
                : never

type SectionArrayKey = 'education' | 'experience' | 'skills' | 'projects' | 'certifications' | 'languages' | 'achievements' | 'interests'

interface ResumeContextValue {
  data: ResumeData
  customization: Customization
  toasts: ToastMessage[]
  notify: (type: ToastMessage['type'], text: string) => void
  dismissToast: (id: string) => void
  setContact: (patch: Partial<ContactInfo>) => void
  setSummary: (text: string) => void
  addEntry: <S extends SectionArrayKey>(section: S) => void
  updateEntry: <S extends SectionArrayKey>(section: S, id: string, patch: Partial<EntryOf<S>>) => void
  removeEntry: (section: SectionArrayKey, id: string) => void
  duplicateEntry: (section: SectionArrayKey, id: string) => void
  moveEntry: (section: SectionArrayKey, id: string, dir: -1 | 1) => void
  setCustomization: (patch: Partial<Customization>) => void
  reorderSections: (order: SectionId[]) => void
  resetResume: () => void
  loadSample: () => void
  saveProgress: () => void
  isSaved: boolean
}

const defaultCustomization: Customization = {
  templateId: 'modern',
  color: '#2450e2',
  font: 'Inter',
  density: 'balanced',
  sectionOrder: [...DEFAULT_SECTION_ORDER],
}

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return { ...fallback, ...JSON.parse(raw) } as T
  } catch {
    return fallback
  }
}

function loadResumeStorage(): ResumeData {
  const base = createEmptyResume()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return base
    const parsed = JSON.parse(raw)
    return { ...base, ...parsed, contact: { ...base.contact, ...parsed.contact } }
  } catch {
    return base
  }
}

const ResumeContext = createContext<ResumeContextValue | null>(null)

export { ResumeContext }

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ResumeData>(() => loadResumeStorage())
  const [customization, setCustomizationState] = useState<Customization>(() => loadStorage(CUSTOM_KEY, defaultCustomization))
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [isSaved, setIsSaved] = useState(true)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      /* storage unavailable */
    }
  }, [data])

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customization))
    } catch {
      /* storage unavailable */
    }
  }, [customization])

  useEffect(() => {
    if (toasts.length === 0) return
    const t = setTimeout(() => setToasts((prev) => prev.slice(1)), 3600)
    return () => clearTimeout(t)
  }, [toasts])

  const notify = useCallback((type: ToastMessage['type'], text: string) => {
    setToasts((prev) => [...prev.slice(-2), { id: uid(), type, text }])
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const setContact = useCallback((patch: Partial<ContactInfo>) => {
    setData((d) => ({ ...d, contact: { ...d.contact, ...patch } }))
    setIsSaved(false)
  }, [])

  const setSummary = useCallback((text: string) => {
    setData((d) => ({ ...d, summary: text }))
    setIsSaved(false)
  }, [])

  const addEntry = useCallback(<S extends SectionArrayKey>(section: S) => {
    setData((d) => {
      const empty: Record<string, Record<string, unknown>> = {
        education: { degree: '', institution: '', location: '', startDate: '', endDate: '', grade: '', description: '' },
        experience: { jobTitle: '', company: '', location: '', startDate: '', endDate: '', currentlyWorking: false, responsibilities: '', achievements: '' },
        skills: { name: '', level: 3 },
        projects: { name: '', description: '', technologies: '', link: '', github: '' },
        certifications: { name: '', organization: '', issueDate: '', credentialId: '', credentialUrl: '' },
        languages: { language: '', proficiency: '' },
        achievements: { title: '', detail: '' },
        interests: { interest: '' },
      }
      const item = { id: uid(), ...(empty[section] ?? {}) }
      return { ...d, [section]: [...(d[section] as unknown[]), item] } as ResumeData
    })
    setIsSaved(false)
  }, [])

  const updateEntry = useCallback(<S extends SectionArrayKey>(section: S, id: string, patch: Partial<EntryOf<S>>) => {
    setData((d) => {
      const list = d[section] as { id: string }[]
      return {
        ...d,
        [section]: list.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      } as ResumeData
    })
    setIsSaved(false)
  }, [])

  const removeEntry = useCallback((section: SectionArrayKey, id: string) => {
    setData((d) => {
      const list = d[section] as { id: string }[]
      return { ...d, [section]: list.filter((item) => item.id !== id) } as ResumeData
    })
    setIsSaved(false)
  }, [])

  const duplicateEntry = useCallback((section: SectionArrayKey, id: string) => {
    setData((d) => {
      const list = d[section] as { id: string }[]
      const idx = list.findIndex((item) => item.id === id)
      if (idx === -1) return d
      const copy = { ...list[idx], id: uid() }
      const next = [...list.slice(0, idx + 1), copy, ...list.slice(idx + 1)]
      return { ...d, [section]: next } as ResumeData
    })
    setIsSaved(false)
  }, [])

  const moveEntry = useCallback((section: SectionArrayKey, id: string, dir: -1 | 1) => {
    setData((d) => {
      const list = [...(d[section] as { id: string }[])]
      const idx = list.findIndex((item) => item.id === id)
      const target = idx + dir
      if (idx === -1 || target < 0 || target >= list.length) return d
      ;[list[idx], list[target]] = [list[target], list[idx]]
      return { ...d, [section]: list } as ResumeData
    })
    setIsSaved(false)
  }, [])

  const setCustomization = useCallback((patch: Partial<Customization>) => {
    setCustomizationState((c) => ({ ...c, ...patch }))
    setIsSaved(false)
  }, [])

  const reorderSections = useCallback((order: SectionId[]) => {
    setCustomizationState((c) => ({ ...c, sectionOrder: order }))
    setIsSaved(false)
  }, [])

  const resetResume = useCallback(() => {
    setData(createEmptyResume())
    setIsSaved(false)
  }, [])

  const loadSample = useCallback(() => {
    import('../data/sample').then(({ sampleData }) => {
      setData(JSON.parse(JSON.stringify(sampleData)))
      setIsSaved(false)
    })
  }, [])

  const saveProgress = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customization))
      setIsSaved(true)
      notify('success', 'Your progress has been saved on this device.')
    } catch {
      notify('error', 'Could not save progress on this device.')
    }
  }, [data, customization, notify])

  const value = useMemo<ResumeContextValue>(
    () => ({
      data,
      customization,
      toasts,
      notify,
      dismissToast,
      setContact,
      setSummary,
      addEntry,
      updateEntry,
      removeEntry,
      duplicateEntry,
      moveEntry,
      setCustomization,
      reorderSections,
      resetResume,
      loadSample,
      saveProgress,
      isSaved,
    }),
    [data, customization, toasts, notify, dismissToast, setContact, setSummary, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry, setCustomization, reorderSections, resetResume, loadSample, saveProgress, isSaved],
  )

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}

export function useResume(): ResumeContextValue {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used within ResumeProvider')
  return ctx
}
