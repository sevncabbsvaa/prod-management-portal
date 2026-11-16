import Field from '../Field/Field'

import type { InputProps } from './types'

function Input({ label, required, ...props }: InputProps) {
  return (
    <Field label={label} required={required}>
      <input
        required={required}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
        {...props}
      />
    </Field>
  )
}

export default Input