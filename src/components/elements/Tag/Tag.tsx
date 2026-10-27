import type { TagProps, TagVariant } from './types'

const styles: Record<TagVariant, string> = {
  success: 'bg-green-50 text-green-700',
  danger: 'bg-red-50 text-red-700',
  neutral: 'bg-slate-100 text-slate-700',
}

function Tag({ variant, children }: TagProps) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${styles[variant]}`}>
      {children}
    </span>
  )
}

export default Tag