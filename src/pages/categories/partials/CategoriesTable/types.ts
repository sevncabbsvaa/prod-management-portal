import type { Category } from '../../../../types/types'

export type CategoriesTableProps = {
  categories: Category[]
  search: string
  page: number
  onPageChange: (page: number) => void
  onEdit: (category: Category) => void
  onDelete: (category: Category) => void
}