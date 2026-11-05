import type { FieldProps } from './types'

function Field({ label, required = false, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-900">
      <span>
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
    </label>
  )
}

export default Field