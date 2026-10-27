import { api } from './client'

export async function fetchCategories(): Promise<string[]> {
  const { data } = await api.get<string[]>('/products/categories')
  return data
}