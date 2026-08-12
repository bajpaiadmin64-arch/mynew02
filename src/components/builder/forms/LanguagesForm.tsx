import { Languages } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input, Select } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { LanguageEntry } from '../../../types/resume'

const PROFICIENCIES = ['Native', 'Fluent', 'Professional', 'Advanced', 'Conversational', 'Basic']

export function LanguagesForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<Languages size={18} />}
      title="Languages"
      subtitle="Multilingual skills are a real advantage."
    >
      <EntryListEditor<LanguageEntry>
        entries={data.languages}
        addLabel="+ Add Language"
        titleOf={(e) => e.language || 'Untitled language'}
        subtitleOf={(e) => e.proficiency || undefined}
        onAdd={() => addEntry('languages')}
        onUpdate={(id, patch) => updateEntry('languages', id, patch)}
        onRemove={(id) => removeEntry('languages', id)}
        onDuplicate={(id) => duplicateEntry('languages', id)}
        onMove={(id, dir) => moveEntry('languages', id, dir)}
        emptyTitle="No languages added yet."
        emptyDescription="Add languages you speak and your proficiency level."
        renderFields={(e, _i, patch) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <Field label="Language" required>
              <Input value={e.language} placeholder="e.g. Spanish" onChange={(ev) => patch({ language: ev.target.value })} />
            </Field>
            <Field label="Proficiency">
              <Select value={e.proficiency} onChange={(ev) => patch({ proficiency: ev.target.value })}>
                <option value="">Select proficiency</option>
                {PROFICIENCIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </Select>
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}