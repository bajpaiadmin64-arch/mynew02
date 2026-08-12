import { GraduationCap } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard, Tip } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input, TextArea } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { EducationEntry } from '../../../types/resume'

export function EducationForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<GraduationCap size={18} />}
      title="Education"
      subtitle="Degrees, diplomas and any other qualifications."
      tips={<Tip title="List the most recent first." body="Include your degree, institution, grade or CGPA, and coursework that is relevant to the role." />}
    >
      <EntryListEditor<EducationEntry>
        entries={data.education}
        addLabel="+ Add Education"
        titleOf={(e) => e.degree || 'Untitled degree'}
        subtitleOf={(e) => [e.institution, e.startDate || e.endDate].filter(Boolean).join(' · ') || undefined}
        onAdd={() => addEntry('education')}
        onUpdate={(id, patch) => updateEntry('education', id, patch)}
        onRemove={(id) => removeEntry('education', id)}
        onDuplicate={(id) => duplicateEntry('education', id)}
        onMove={(id, dir) => moveEntry('education', id, dir)}
        emptyTitle="No education entries yet."
        emptyDescription="Add your degree, school and grades to strengthen your resume."
        renderFields={(e, _i, patch) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <Field label="Degree / Qualification" required>
              <Input value={e.degree} placeholder="e.g. B.Des. in Interaction Design" onChange={(ev) => patch({ degree: ev.target.value })} />
            </Field>
            <Field label="Institution">
              <Input value={e.institution} placeholder="e.g. University of Design" onChange={(ev) => patch({ institution: ev.target.value })} />
            </Field>
            <Field label="Institution Location">
              <Input value={e.location} placeholder="e.g. Boston, MA" onChange={(ev) => patch({ location: ev.target.value })} />
            </Field>
            <Field label="Grade / CGPA">
              <Input value={e.grade} placeholder="e.g. GPA 3.8 / 4.0" onChange={(ev) => patch({ grade: ev.target.value })} />
            </Field>
            <Field label="Start Date">
              <Input type="month" value={e.startDate} onChange={(ev) => patch({ startDate: ev.target.value })} />
            </Field>
            <Field label="End Date">
              <Input type="month" value={e.endDate} onChange={(ev) => patch({ endDate: ev.target.value })} />
            </Field>
            <Field label="Description" className="sm:col-span-2" tip="Mention relevant coursework, thesis or honors.">
              <TextArea rows={2} value={e.description} placeholder="e.g. Graduated with honors. Focus on human-centered design..." onChange={(ev) => patch({ description: ev.target.value })} />
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}