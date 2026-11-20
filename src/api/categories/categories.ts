import { categoriesApi } from './client'

import type { Category, CategoryInput } from '../../types/types'

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await categoriesApi.get<Category[]>('/categories')
  return data
}

export async function fetchCategory(id: number): Promise<Category> {
  const { data } = await categoriesApi.get<Category>(`/categories/${id}`)
  return data
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  const { data } = await categoriesApi.post<Category>('/categories', input)
  return data
}

export async function updateCategory(id: number, input: Partial<CategoryInput>): Promise<Category> {
  const { data } = await categoriesApi.patch<Category>(`/categories/${id}`, input)
  return data
}

export async function deleteCategory(id: number): Promise<void> {
  await categoriesApi.delete(`/categories/${id}`)
}