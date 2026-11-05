import Field from '../Field/Field'

import type { TextareaProps } from './types'

function Textarea({ label, required, ...props }: TextareaProps) {
  return (
    <Field label={label} required={required}>
      <textarea
        required={required}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-500"
        {...props}
      />
    </Field>
  )
}

export default Textarea