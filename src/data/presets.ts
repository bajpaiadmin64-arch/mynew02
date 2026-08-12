export interface ColorPreset {
  name: string
  value: string
}

export const COLOR_PRESETS: ColorPreset[] = [
  { name: 'Navy', value: '#1e3a5f' },
  { name: 'Blue', value: '#2450e2' },
  { name: 'Indigo', value: '#4f46e5' },
  { name: 'Green', value: '#0f766e' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Burgundy', value: '#7c2d12' },
  { name: 'Teal', value: '#0e7490' },
  { name: 'Violet', value: '#6d28d9' },
  { name: 'Black', value: '#111827' },
  { name: 'Gray', value: '#475569' },
]

export interface ColorTheme {
  name: string
  primary: string
  accent: string
}

export const COLOR_THEMES: ColorTheme[] = [
  { name: 'Navy Professional', primary: '#1e3a5f', accent: '#1e3a5f' },
  { name: 'Blue Corporate', primary: '#2450e2', accent: '#3b6cee' },
  { name: 'Black & White', primary: '#111827', accent: '#111827' },
  { name: 'Emerald Executive', primary: '#059669', accent: '#065f46' },
  { name: 'Burgundy Elegant', primary: '#7c2d12', accent: '#9a3412' },
  { name: 'Indigo Modern', primary: '#4f46e5', accent: '#4338ca' },
  { name: 'Slate Minimal', primary: '#475569', accent: '#334155' },
  { name: 'Teal Professional', primary: '#0e7490', accent: '#115e59' },
]

export const FONTS: { value: string; label: string }[] = [
  { value: 'Inter', label: 'Inter' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Lato', label: 'Lato' },
  { value: 'Open Sans', label: 'Open Sans' },
  { value: 'Poppins', label: 'Poppins' },
  { value: 'Merriweather', label: 'Merriweather' },
  { value: 'Playfair Display', label: 'Playfair Display' },
  { value: 'Source Serif 4', label: 'Source Serif 4' },
  { value: 'Raleway', label: 'Raleway' },
  { value: 'Noto Sans', label: 'Noto Sans' },
]

export const DENSITIES = [
  { value: 'compact', label: 'Compact', hint: 'More content per page' },
  { value: 'balanced', label: 'Balanced', hint: 'Standard spacing' },
  { value: 'spacious', label: 'Spacious', hint: 'Airy, easy to read' },
] as const
