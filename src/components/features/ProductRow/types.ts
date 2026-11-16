import type { Product } from '../../../types/types'

export type ProductRowProps = {
  product: Product
  showActions?: boolean
  onDeleted?: (id: number) => void
}