import { useRef, useState } from 'react'
import { User, Link2, Globe, Phone, Mail, MapPin, ImagePlus } from 'lucide-react'
import { useResume } from '../../../context/ResumeContext'
import { SectionCard } from '../SectionCard'
import { Input } from '../../ui/FormControls'
import { Field } from '../../ui/Field'
import { GithubIcon, LinkedinIcon } from '../../ui/BrandIcons'
import { validateContact } from '../../../utils/validation'

export function PersonalForm() {
  const { data, setContact, notify } = useResume()
  const c = data.contact
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const update = (field: keyof typeof c, value: string) => {
    setContact({ [field]: value })
    const all = { ...c, [field]: value }
    if (touched) {
      const errs = validateContact({ ...data, contact: all })
      setErrors(Object.fromEntries(errs.map((e) => [e.field, e.message])))
    }
  }

  const onPhoto = (file: File | null) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      notify('error', 'Please choose a valid image file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('error', 'Photo must be smaller than 5 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setContact({ photo: String(reader.result) })
    reader.readAsDataURL(file)
  }

  return (
    <SectionCard
      icon={<User size={18} />}
      title="Personal Information"
      subtitle="Start with the basics recruiters look for first."
    >
      <div className="flex items-center gap-4 mb-5">
        <div className="relative">
          {c.photo ? (
            <img src={c.photo} alt="Profile preview" className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shadow-sm" />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-slate-100 border border-dashed border-slate-300 text-slate-400 flex flex-col items-center justify-center gap-0.5">
              <ImagePlus size={20} />
              <span className="text-[10px]">Photo</span>
            </div>
          )}
          {c.photo && (
            <button
              type="button"
              aria-label="Remove photo"
              onClick={() => setContact({ photo: '' })}
              className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center shadow hover:bg-rose-600"
            >
              ×
            </button>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-700">Profile photo (optional)</p>
          <p className="text-xs text-slate-500 mt-0.5 mb-2">JPG or PNG, max 5 MB. Stored only on this device.</p>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onPhoto(e.target.files?.[0] ?? null)} />
          <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-secondary !py-1.5 text-[13px]">
            Upload photo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name" required error={errors.fullName} tip="This appears at the top of your resume and in the PDF filename.">
          <Input value={c.fullName} icon={<User size={14} />} placeholder="e.g. Alexandra Morgan" onChange={(e) => update('fullName', e.target.value)} onBlur={() => setTouched(true)} />
        </Field>
        <Field label="Professional Title" tip="Your headline — e.g. Senior Product Designer, Software Engineer.">
          <Input value={c.title} placeholder="e.g. Senior Product Designer" onChange={(e) => update('title', e.target.value)} />
        </Field>
        <Field label="Phone Number" error={errors.phone} tip="Include your country code for international applications.">
          <Input value={c.phone} icon={<Phone size={14} />} inputMode="tel" placeholder="e.g. +1 (415) 555-0132" onChange={(e) => update('phone', e.target.value)} />
        </Field>
        <Field label="Email" required error={errors.email} tip="Use a professional address — ideally firstname.lastname.">
          <Input value={c.email} icon={<Mail size={14} />} inputMode="email" type="email" placeholder="e.g. alex.morgan@email.com" onChange={(e) => update('email', e.target.value)} />
        </Field>
        <Field label="Location">
          <Input value={c.location} icon={<MapPin size={14} />} placeholder="e.g. San Francisco, CA" onChange={(e) => update('location', e.target.value)} />
        </Field>
        <Field label="LinkedIn" tip="Use a full profile URL for best results.">
          <Input value={c.linkedin} icon={<LinkedinIcon size={14} />} placeholder="linkedin.com/in/alexmorgan" onChange={(e) => update('linkedin', e.target.value)} />
        </Field>
        <Field label="GitHub">
          <Input value={c.github} icon={<GithubIcon size={14} />} placeholder="github.com/alexmorgan" onChange={(e) => update('github', e.target.value)} />
        </Field>
        <Field label="Portfolio / Website">
          <Input value={c.portfolio} icon={<Globe size={14} />} placeholder="alexmorgan.design" onChange={(e) => update('portfolio', e.target.value)} />
        </Field>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
        <Link2 size={13} /> Links are shown only if filled in.
      </div>
    </SectionCard>
  )
}