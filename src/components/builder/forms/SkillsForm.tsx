import { Wrench } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard, Tip } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { SkillEntry } from '../../../types/resume'

const LEVEL_LABELS = ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert']

export function SkillsForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<Wrench size={18} />}
      title="Skills"
      subtitle="The keywords that help you get past applicant tracking systems."
      tips={<Tip title="Match the job posting." body="Add skills relevant to the job you are applying for and use the exact terms the job description uses." />}
    >
      <EntryListEditor<SkillEntry>
        entries={data.skills}
        addLabel="+ Add Skill"
        titleOf={(e) => e.name || 'Untitled skill'}
        subtitleOf={(e) => (e.level ? LEVEL_LABELS[e.level] : undefined)}
        onAdd={() => addEntry('skills')}
        onUpdate={(id, patch) => updateEntry('skills', id, patch)}
        onRemove={(id) => removeEntry('skills', id)}
        onDuplicate={(id) => duplicateEntry('skills', id)}
        onMove={(id, dir) => moveEntry('skills', id, dir)}
        emptyTitle="No skills added yet."
        emptyDescription="Add 6–10 skills. Mix hard skills (tools, technologies) and soft skills."
        renderFields={(e, _i, patch) => (
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_180px] gap-4 mt-3">
            <Field label="Skill Name" required>
              <Input value={e.name} placeholder="e.g. UX Research" onChange={(ev) => patch({ name: ev.target.value })} />
            </Field>
            <Field label="Skill Level">
              <div className="flex gap-1.5 items-center h-[42px]">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-label={`${LEVEL_LABELS[lvl]} (${lvl}/5)`}
                    title={LEVEL_LABELS[lvl]}
                    onClick={() => patch({ level: lvl })}
                    className={`h-7 flex-1 rounded-md border text-[11px] font-semibold transition-colors ${
                      e.level >= lvl ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-200 text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </Field>
            <p className="sm:col-span-2 text-xs text-slate-400">{LEVEL_LABELS[e.level] ?? 'Select a level'}</p>
          </div>
        )}
      />
    </SectionCard>
  )
}