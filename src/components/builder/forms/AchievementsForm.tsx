import { Trophy } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input, TextArea } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { AchievementEntry } from '../../../types/resume'

export function AchievementsForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<Trophy size={18} />}
      title="Achievements"
      subtitle="Awards, recognitions and notable results."
    >
      <EntryListEditor<AchievementEntry>
        entries={data.achievements}
        addLabel="+ Add Achievement"
        titleOf={(e) => e.title || 'Untitled achievement'}
        subtitleOf={(e) => e.detail || undefined}
        onAdd={() => addEntry('achievements')}
        onUpdate={(id, patch) => updateEntry('achievements', id, patch)}
        onRemove={(id) => removeEntry('achievements', id)}
        onDuplicate={(id) => duplicateEntry('achievements', id)}
        onMove={(id, dir) => moveEntry('achievements', id, dir)}
        emptyTitle="No achievements added yet."
        emptyDescription="Add awards, competitions won, or measurable recognitions."
        renderFields={(e, _i, patch) => (
          <div className="grid grid-cols-1 gap-4 mt-3">
            <Field label="Achievement Title" required>
              <Input value={e.title} placeholder="e.g. Best Paper Award, 2024" onChange={(ev) => patch({ title: ev.target.value })} />
            </Field>
            <Field label="Details">
              <TextArea rows={2} value={e.detail} placeholder="Additional context, scope, or result..." onChange={(ev) => patch({ detail: ev.target.value })} />
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}