import { useState } from 'react'
import { FileText, Sparkles, RotateCcw } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard, Tip } from '../SectionCard'
import { TextArea } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import { Button } from '../../ui/Button'
import { improveSummary } from '../../../utils/summaryAssistant'

const MAX_SUMMARY_LEN = 800

export function SummaryForm() {
  const { data, setSummary, notify } = useResume()
  const [pending, setPending] = useState('')

  const apply = (text: string) => {
    setSummary(text.slice(0, MAX_SUMMARY_LEN))
  }

  const onImprove = () => {
    const improved = improveSummary(pending || data.summary, data)
    setPending(improved)
    notify('info', 'Here is a generated suggestion. Edit it, then click “Apply suggestion”.')
  }

  return (
    <SectionCard
      icon={<FileText size={18} />}
      title="Professional Summary"
      subtitle="Your 30-second elevator pitch to recruiters."
      tips={<Tip title="Keep it focused." body="Keep your professional summary between 2–4 lines and mention your years of experience, top skills and your goal." />}
    >
      <Field label="Summary" tip="Focus on your experience level, strongest skills and the value you deliver.">
        <TextArea
          value={pending || data.summary}
          maxLength={MAX_SUMMARY_LEN}
          rows={6}
          placeholder="e.g. Senior Product Designer with 7+ years of experience crafting intuitive SaaS products. Skilled in design systems, UX research and data-informed decision-making..."
          onChange={(e) => {
            setPending('')
            apply(e.target.value)
          }}
        />
        <div className="mt-1.5 flex justify-between items-center">
          <span className={`text-xs ${(pending || data.summary).length >= MAX_SUMMARY_LEN ? 'text-rose-500 font-medium' : 'text-slate-400'}`}>
            {pending || data.summary.length} / {MAX_SUMMARY_LEN} characters
          </span>
        </div>
      </Field>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <Button variant="secondary" size="sm" onClick={onImprove}>
          <Sparkles size={15} className="text-brand-600" /> Improve Summary
        </Button>
        {pending && (
          <>
            <Button size="sm" variant="primary" onClick={() => { setSummary(pending); setPending(''); notify('success', 'Suggested summary applied.') }}>
              Apply suggestion
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setPending('')}>
              <RotateCcw size={14} /> Discard
            </Button>
          </>
        )}
      </div>
      <p className="text-[11px] text-slate-400 mt-2.5">
        No AI API is used — suggestions are generated locally from the details you have entered.
      </p>
    </SectionCard>
  )
}