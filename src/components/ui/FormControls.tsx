import React from 'react'
import { X } from 'lucide-react'
import { inputClass } from './Field'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string
  icon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ error, icon, className = '', ...rest }, ref) => {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">{icon}</span>
      )}
      <input
        ref={ref}
        className={`${inputClass(!!error)} ${icon ? '!pl-9' : ''} ${className}`}
        aria-invalid={!!error}
        {...rest}
      />
    </div>
  )
})
Input.displayName = 'Input'

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(({ error, className = '', ...rest }, ref) => {
  return (
    <textarea ref={ref} className={`${inputClass(!!error)} resize-y min-h-[96px] leading-relaxed ${className}`} aria-invalid={!!error} {...rest} />
  )
})
TextArea.displayName = 'TextArea'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ error, className = '', children, ...rest }, ref) => {
  return (
    <select ref={ref} className={`${inputClass(!!error)} ${className}`} aria-invalid={!!error} {...rest}>
      {children}
    </select>
  )
})
Select.displayName = 'Select'

export function ClearInputButton({ onClick, label = 'Clear' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100"
    >
      <X size={14} />
    </button>
  )
}
