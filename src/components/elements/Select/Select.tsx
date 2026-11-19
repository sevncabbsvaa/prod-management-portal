import Field from '../Field/Field'

import type { SelectProps } from './types'

const FIELD_STYLES =
  'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500'

function Select({ label, options, required, hideLabel = false, ...props }: SelectProps) {
  const select = (
    <select
      aria-label={hideLabel ? label : undefined}
      required={required}
      className={FIELD_STYLES}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )

  if (hideLabel) {
    return select
  }

  return (
    <Field label={label} required={required}>
      {select}
    </Field>
  )
}

export default Select