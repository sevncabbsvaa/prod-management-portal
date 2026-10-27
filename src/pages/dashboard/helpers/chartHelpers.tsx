import type { Product } from '../../../types/types'

import type { CategorySlice } from '../../dashboard/partials/CategoryChart/types'

const COLORS = ['#2563eb', '#1e40af', '#38bdf8', '#fbbf24', '#fb7185', '#22c55e']

export function getCategorySlices(products: Product[]): CategorySlice[] {
  if (products.length === 0) return []

  const counts: Record<string, number> = {}
  for (const { category } of products) {
    counts[category] = (counts[category] ?? 0) + 1
  }

  const total = products.length

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count], index) => ({
      name,
      count,
      percent: Math.round((count / total) * 100),
      color: COLORS[index % COLORS.length],
    }))
}

export function getDonutGradient(slices: CategorySlice[]) {
  if (slices.length === 0) return '#e2e8f0'

  let start = 0
  const parts = slices.map((slice) => {
    const end = start + slice.percent
    const part = `${slice.color} ${start}% ${end}%`
    start = end
    return part
  })

  return `conic-gradient(${parts.join(', ')})`
}