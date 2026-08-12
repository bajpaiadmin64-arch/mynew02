import { useContext } from 'react'
import type { ResumeData, Customization } from '../../types/resume'
import { ResumeContext } from '../../context/ResumeContext'
import { getTemplateComponent } from './templates'

export interface ResumePreviewProps {
  data?: ResumeData
  customization?: Customization
}

const FALLBACK_CUSTOMIZATION: Customization = {
  templateId: 'modern',
  color: '#2450e2',
  font: 'Inter',
  density: 'balanced',
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'achievements', 'languages', 'interests'],
}

export function ResumePreview({ data: dataProp, customization: customizationProp }: ResumePreviewProps) {
  const ctx = useContext(ResumeContext)
  const data = dataProp ?? ctx?.data
  const customization = customizationProp ?? ctx?.customization ?? FALLBACK_CUSTOMIZATION
  const Component = getTemplateComponent(customization.templateId)
  if (!data) return null
  return <Component data={data} customization={customization} />
}