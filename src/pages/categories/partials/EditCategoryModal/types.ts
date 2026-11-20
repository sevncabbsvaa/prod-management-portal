import type { Category } from '../../../../types/types'

export type EditCategoryModalProps = {
  category: Category
  onClose: () => void
  onSaved: () => void
}