import type { Category } from '../../../types/types'

export type CategoryRowProps = {
  category: Category
  onEdit: (category: Category) => void
  onDelete: (category: Category) => void
}