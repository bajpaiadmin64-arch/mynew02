import { TEMPLATES } from '../../data/templates'
import { TemplateGallery } from '../templates/TemplateGallery'

export interface TemplatePickerProps {
  selectedId: string
  onSelect: (id: string) => void
}

export function TemplatePicker({ selectedId, onSelect }: TemplatePickerProps) {
  return (
    <TemplateGallery
      templates={TEMPLATES}
      selectedId={selectedId}
      onUseMe={onSelect}
      showFavorites={false}
    />
  )
}
