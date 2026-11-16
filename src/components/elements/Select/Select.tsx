import Field from '../Field/Field'

import type { SelectProps } from './types'

function Select({ label, options, required, ...props }: SelectProps) {
  return (
    <Field label={label} required={required}>
      <select
        required={required}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  )
}

export default Select