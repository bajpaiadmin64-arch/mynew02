import { useState } from 'react'
import { Briefcase } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard, Tip } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input, TextArea } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import { validateDateRange } from '../../../utils/validation'
import type { ExperienceEntry } from '../../../types/resume'

const MAX_BULLET_LEN = 1200

export function ExperienceForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()
  const [errors, setErrors] = useState<Record<string, string>>({})

  const patch = (id: string, p: Partial<ExperienceEntry>, all: ExperienceEntry) => {
    const start = p.startDate ?? all.startDate
    const end = p.endDate ?? all.endDate
    const current = p.currentlyWorking ?? all.currentlyWorking
    const rangeErr = validateDateRange(start, end, current)
    if (p.endDate && rangeErr) {
      setErrors((prev) => ({ ...prev, [`${id}-endDate`]: rangeErr }))
    } else {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[`${id}-endDate`]
        return next
      })
    }
    updateEntry('experience', id, p)
  }

  return (
    <SectionCard
      icon={<Briefcase size={18} />}
      title="Work Experience"
      subtitle="Show how you made an impact — internships included."
      tips={
        <Tip
          title="Use action verbs."
          body="Start bullet points with strong action verbs such as Managed, Developed, Designed, Improved, Increased, Created, Led or Optimized."
        />
      }
    >
      <EntryListEditor<ExperienceEntry>
        entries={data.experience}
        addLabel="+ Add Experience"
        titleOf={(e) => e.jobTitle || 'Untitled position'}
        subtitleOf={(e) => [e.company, e.currentlyWorking ? 'Current' : e.startDate || e.endDate].filter(Boolean).join(' · ') || undefined}
        onAdd={() => addEntry('experience')}
        onUpdate={(id, p) => {
          const all = data.experience.find((x) => x.id === id)
          if (all) patch(id, p, all)
        }}
        onRemove={(id) => removeEntry('experience', id)}
        onDuplicate={(id) => duplicateEntry('experience', id)}
        onMove={(id, dir) => moveEntry('experience', id, dir)}
        emptyTitle="No work experience added yet."
        emptyDescription="Add full-time roles, part-time jobs or internships that show relevant skills."
        renderFields={(e, _i, p) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <Field label="Job Title" required>
              <Input value={e.jobTitle} placeholder="e.g. Product Designer" onChange={(ev) => p({ jobTitle: ev.target.value })} />
            </Field>
            <Field label="Company">
              <Input value={e.company} placeholder="e.g. Nova Labs" onChange={(ev) => p({ company: ev.target.value })} />
            </Field>
            <Field label="Location">
              <Input value={e.location} placeholder="e.g. San Francisco, CA" onChange={(ev) => p({ location: ev.target.value })} />
            </Field>
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Start Date">
                <Input type="month" value={e.startDate} onChange={(ev) => p({ startDate: ev.target.value })} />
              </Field>
              <Field label="End Date" error={errors[`${e.id}-endDate`]}>
                <Input
                  type="month"
                  value={e.endDate}
                  disabled={e.currentlyWorking}
                  onChange={(ev) => p({ endDate: ev.target.value })}
                />
              </Field>
            </div>
            <label className="sm:col-span-2 flex items-center gap-2.5 mt-1">
              <input
                type="checkbox"
                checked={e.currentlyWorking}
                onChange={(ev) => p({ currentlyWorking: ev.target.checked })}
                className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-slate-700">Currently working here</span>
            </label>
            <Field label="Responsibilities" className="sm:col-span-2" tip="One bullet per line. Start each with an action verb.">
              <TextArea
                rows={4}
                value={e.responsibilities}
                maxLength={MAX_BULLET_LEN}
                placeholder={'Led the design of a B2B analytics platform\nImproved onboarding completion by 34%'}
                onChange={(ev) => p({ responsibilities: ev.target.value })}
              />
              <span className="text-xs text-slate-400">{e.responsibilities.length}/{MAX_BULLET_LEN}</span>
            </Field>
            <Field label="Achievements" className="sm:col-span-2" tip="Quantify results where possible — percentages, revenue, scale.">
              <TextArea
                rows={3}
                value={e.achievements}
                maxLength={MAX_BULLET_LEN}
                placeholder={'Increased activation rate by 34%\nReduced review time by 40%'}
                onChange={(ev) => p({ achievements: ev.target.value })}
              />
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}