import type { Category, CategoryInput } from '../../../types/types'

export type CategoryFormProps = {
  category?: Category
  onSubmit: (input: CategoryInput) => Promise<void>
  onCancel: () => void
}