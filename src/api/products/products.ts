import { api } from './client'

import type { Product, ProductInput } from '../../types/types'

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await api.get<Product[]>('/products')
  return data
}

export async function fetchProduct(id: string): Promise<Product | null> {
  const { data } = await api.get<Product | ''>(`/products/${id}`)
  // Fake Store API answers an unknown id with an empty body
  return data || null
}

// Fake Store API returns the edited product but does not save the change
export async function updateProduct(id: number, input: ProductInput): Promise<Product> {
  const { data } = await api.put<Product>(`/products/${id}`, input)
  return data
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`)
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const { data } = await api.post<Product>('/products', input)
  return data
}