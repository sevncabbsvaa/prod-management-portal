import type { Product } from '../../../../types/types'
import type { CategorySlice } from '../CategoryChart/types'

export type DashboardContentProps = {
  totalProducts: number
  activeProducts: number
  categoryCount: number
  outOfStock: number
  categorySlices: CategorySlice[]
  recentProducts: Product[]
}