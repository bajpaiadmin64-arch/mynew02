import { Heart } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { InterestEntry } from '../../../types/resume'

export function InterestsForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<Heart size={18} />}
      title="Interests & Hobbies"
      subtitle="A light touch of personality — optional but human."
    >
      <EntryListEditor<InterestEntry>
        entries={data.interests}
        addLabel="+ Add Interest"
        titleOf={(e) => e.interest || 'Untitled interest'}
        onAdd={() => addEntry('interests')}
        onUpdate={(id, patch) => updateEntry('interests', id, patch)}
        onRemove={(id) => removeEntry('interests', id)}
        onDuplicate={(id) => duplicateEntry('interests', id)}
        onMove={(id, dir) => moveEntry('interests', id, dir)}
        emptyTitle="No interests added yet."
        emptyDescription="Add a few interests that show who you are outside of work."
        renderFields={(e, _i, patch) => (
          <div className="mt-3">
            <Field label="Interest">
              <Input value={e.interest} placeholder="e.g. Photography" onChange={(ev) => patch({ interest: ev.target.value })} />
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}