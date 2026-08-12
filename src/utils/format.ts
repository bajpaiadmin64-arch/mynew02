export function formatDate(value: string): string {
  if (!value) return ''
  const [y, m] = value.split('-')
  if (!y) return value
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]
  if (!m) return y
  const mi = parseInt(m, 10) - 1
  return `${monthNames[mi] ?? m} ${y}`
}

export function formatDateRange(start: string, end: string, current: boolean): string {
  const s = formatDate(start)
  const e = current ? 'Present' : formatDate(end)
  if (!s && !e) return ''
  if (s && e) return `${s} — ${e}`
  return s || e
}

export function splitLines(text: string): string[] {
  if (!text) return []
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
}

export function splitBullets(text: string): string[] {
  return splitLines(text)
}

export function parseTags(text: string): string[] {
  if (!text) return []
  return text
    .split(/[,;]/)
    .map((t) => t.trim())
    .filter(Boolean)
}

export function initials(name: string): string {
  if (!name) return 'RC'
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

export function hasContent(data: Record<string, unknown>): boolean {
  return Object.values(data).some((v) => v !== '' && v != null)
}
