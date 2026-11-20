import type { Product } from '../../../../types/types'

export type ProductsTableProps = {
  products: Product[]
  search: string
  page: number
  onPageChange: (page: number) => void
  onDeleted: (id: number) => void
}