import type { SelectHTMLAttributes } from 'react'

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: { value: string; label: string }[]
  // Shows only the dropdown (the label stays for screen readers), e.g. for table filters
  hideLabel?: boolean
}