import type { Category } from '../../../../types/types'

export type DeleteCategoryModalProps = {
  category: Category
  onClose: () => void
  onDeleted: () => void
}