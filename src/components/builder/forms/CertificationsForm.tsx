import { Award } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard } from '../SectionCard'
import { EntryListEditor } from '../EntryListEditor'
import { Input } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import type { CertificationEntry } from '../../../types/resume'

export function CertificationsForm() {
  const { data, addEntry, updateEntry, removeEntry, duplicateEntry, moveEntry } = useResume()

  return (
    <SectionCard
      icon={<Award size={18} />}
      title="Certifications"
      subtitle="Credentials that back up your expertise."
    >
      <EntryListEditor<CertificationEntry>
        entries={data.certifications}
        addLabel="+ Add Certification"
        titleOf={(e) => e.name || 'Untitled certification'}
        subtitleOf={(e) => e.organization || undefined}
        onAdd={() => addEntry('certifications')}
        onUpdate={(id, patch) => updateEntry('certifications', id, patch)}
        onRemove={(id) => removeEntry('certifications', id)}
        onDuplicate={(id) => duplicateEntry('certifications', id)}
        onMove={(id, dir) => moveEntry('certifications', id, dir)}
        emptyTitle="No certifications yet."
        emptyDescription="Add certifications that are relevant to your target role."
        renderFields={(e, _i, patch) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <Field label="Certificate Name" required>
              <Input value={e.name} placeholder="e.g. AWS Certified Solutions Architect" onChange={(ev) => patch({ name: ev.target.value })} />
            </Field>
            <Field label="Issuing Organization">
              <Input value={e.organization} placeholder="e.g. Amazon Web Services" onChange={(ev) => patch({ organization: ev.target.value })} />
            </Field>
            <Field label="Issue Date">
              <Input type="month" value={e.issueDate} onChange={(ev) => patch({ issueDate: ev.target.value })} />
            </Field>
            <Field label="Credential ID">
              <Input value={e.credentialId} placeholder="e.g. AWS-882314" onChange={(ev) => patch({ credentialId: ev.target.value })} />
            </Field>
            <Field label="Credential URL" className="sm:col-span-2">
              <Input value={e.credentialUrl} placeholder="https://verify.example.com" onChange={(ev) => patch({ credentialUrl: ev.target.value })} />
            </Field>
          </div>
        )}
      />
    </SectionCard>
  )
}