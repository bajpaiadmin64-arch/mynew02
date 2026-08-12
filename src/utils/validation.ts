import type { ResumeData } from '../types/resume'

export interface FieldError {
  field: string
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+]?[\d\s\-().]{7,20}$/

export function isValidEmail(email: string): boolean {
  return email === '' || EMAIL_RE.test(email)
}

export function isValidPhone(phone: string): boolean {
  return phone === '' || PHONE_RE.test(phone)
}

export function isValidDate(value: string): boolean {
  if (!value) return true
  return /^\d{4}-\d{2}$/.test(value)
}

export function validateContact(data: ResumeData): FieldError[] {
  const errors: FieldError[] = []
  const c = data.contact
  if (!c.fullName.trim()) errors.push({ field: 'fullName', message: 'Please enter your full name.' })
  if (c.email && !isValidEmail(c.email)) errors.push({ field: 'email', message: 'Please enter a valid email address.' })
  if (c.phone && !isValidPhone(c.phone)) errors.push({ field: 'phone', message: 'Please enter a valid phone number.' })
  return errors
}

export function validateDateRange(start: string, end: string, current: boolean): string | null {
  if (current) return null
  if (start && end && end < start) return 'End date cannot be before the start date.'
  return null
}
