import { FolderGit2 } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard, Tip } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input, TextArea } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { ProjectEntry } from '../../../types/resume'

export function ProjectsForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<FolderGit2 size={18} />}
      title="Projects"
      subtitle="Practical proof of your skills beyond your day job."
      tips={<Tip title="Show your impact." body="Describe the problem, your role, the result, and the technologies used. One short paragraph is ideal." />}
    >
      <EntryListEditor<ProjectEntry>
        entries={data.projects}
        addLabel="+ Add Project"
        titleOf={(e) => e.name || 'Untitled project'}
        subtitleOf={(e) => e.technologies || undefined}
        onAdd={() => addEntry('projects')}
        onUpdate={(id, patch) => updateEntry('projects', id, patch)}
        onRemove={(id) => removeEntry('projects', id)}
        onDuplicate={(id) => duplicateEntry('projects', id)}
        onMove={(id, dir) => moveEntry('projects', id, dir)}
        emptyTitle="No projects added yet."
        emptyDescription="Add academic, freelance or personal projects that demonstrate your abilities."
        renderFields={(e, _i, patch) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <Field label="Project Name" required>
              <Input value={e.name} placeholder="e.g. FitTrack Mobile App" onChange={(ev) => patch({ name: ev.target.value })} />
            </Field>
            <Field label="Technologies">
              <Input value={e.technologies} placeholder="e.g. React, Node.js, Figma" onChange={(ev) => patch({ technologies: ev.target.value })} />
            </Field>
            <Field label="Description" className="sm:col-span-2" tip="Focus on outcome — users, results, and your specific role.">
              <TextArea rows={3} value={e.description} placeholder="e.g. A habit-tracking app validated with 5,000 users during a 6-week beta." onChange={(ev) => patch({ description: ev.target.value })} />
            </Field>
            <Field label="Project Link">
              <Input value={e.link} placeholder="https://..." onChange={(ev) => patch({ link: ev.target.value })} />
            </Field>
            <Field label="GitHub Link">
              <Input value={e.github} placeholder="https://github.com/..." onChange={(ev) => patch({ github: ev.target.value })} />
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}