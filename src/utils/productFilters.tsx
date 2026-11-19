import { formatCategoryLabel, isOutOfStock } from './productHelpers'

import type { Product } from '../types/types'

export type Filters = {
  search: string
  category: string
  status: string
  sort: string
}

export const DEFAULT_FILTERS: Filters = {
  search: '',
  category: 'all',
  status: 'all',
  sort: 'newest',
}

const SORTERS: Record<string, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.id - a.id,
  oldest: (a, b) => a.id - b.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.title.localeCompare(b.title),
}

function matchesStatus(product: Product, status: string) {
  return status === 'all' || (status === 'out-of-stock') === isOutOfStock(product)
}

export function filterProducts(products: Product[], filters: Filters) {
  const query = filters.search.trim().toLowerCase()

  return products
    .filter((product) => product.title.toLowerCase().includes(query))
    .filter((product) => filters.category === 'all' || product.category === filters.category)
    .filter((product) => matchesStatus(product, filters.status))
    .sort(SORTERS[filters.sort] ?? SORTERS.newest)
}

export function getCategoryOptions(products: Product[]) {
  const names = [...new Set(products.map((product) => product.category))]

  return [
    { value: 'all', label: 'All Categories' },
    ...names.map((name) => ({ value: name, label: formatCategoryLabel(name) })),
  ]
}