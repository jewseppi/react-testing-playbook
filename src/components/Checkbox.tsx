import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export function Checkbox({ label, id, className = '', ...rest }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return (
    <span className={`checkbox ${className}`.trim()}>
      <input type="checkbox" id={inputId} {...rest} />
      <label htmlFor={inputId}>{label}</label>
    </span>
  )
}
