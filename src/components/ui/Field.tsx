import React from 'react'
import { AlertCircle } from 'lucide-react'

interface FieldProps {
  label?: string
  required?: boolean
  error?: string
  hint?: string
  tip?: string
  children: React.ReactNode
  className?: string
}

export function Field({ label, required, error, hint, tip, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      {label && (
        <label className="label">
          {label}
          {required && <span className="text-rose-500 ml-0.5">*</span>}
          {tip && (
            <span
              className="inline-block ml-1.5 align-middle text-slate-400 cursor-help group relative"
              title={tip}
              aria-label={tip}
              role="tooltip"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
          <AlertCircle size={13} />
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClass = (hasError?: boolean): string =>
  `input${hasError ? ' !border-rose-400 !ring-rose-400/20 focus:!border-rose-500' : ''}`
