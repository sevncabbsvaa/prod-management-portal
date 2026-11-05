import type { Product, ProductInput } from '../../../types/types'

export type ProductFormProps = {
  // Leave empty to use the form for creating a product
  product?: Product
  categories: string[]
  submitLabel: string
  onSubmit: (input: ProductInput) => Promise<void>
  onCancel: () => void
}