import type { Product } from '../types/types'

// Fake Store API has no stock — we use review count for the demo
export function getStock(product: Product) {
  return product.rating.count
}

export function isOutOfStock(product: Product) {
  return product.rating.count === 0
}

export function isActive(product: Product) {
  return product.rating.count > 0
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
}

export function formatCategoryLabel(category: string) {
  return category.replace(/\b\w/g, (letter) => letter.toUpperCase())
}