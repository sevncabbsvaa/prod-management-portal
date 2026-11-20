export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export type ProductInput = Pick<Product, 'title' | 'price' | 'description' | 'category' | 'image'>

export type CategoryStatus = 'active' | 'inactive'

export type Category = {
  id: number
  name: string
  image: string
  productsCount: number
  status: CategoryStatus
}

export type CategoryInput = Pick<Category, 'name' | 'image' | 'status'>