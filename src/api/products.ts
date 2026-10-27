import { api } from './client'

import type { Product } from '../types/types'

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await api.get<Product[]>('/products')
  return data
}