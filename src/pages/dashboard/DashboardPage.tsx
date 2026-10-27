import { useEffect, useState } from 'react'

import Loading from '../../components/elements/Loading/Loading'
import { fetchCategories } from '../../api/categories'
import { fetchProducts } from '../../api/products'
import type { Product } from '../../types/types'
import { isActive, isOutOfStock } from '../../utils/productHelpers'

import { getCategorySlices } from './helpers/chartHelpers'

import DashboardContent from './partials/DashboardContent/DashboardContent'

function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categoryCount, setCategoryCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError('')
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ])
        setProducts(productsData)
        setCategoryCount(categoriesData.length)
      } catch {
        setError('Could not load dashboard data.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p className="text-red-600">{error}</p>
  }

  const totalProducts = products.length
  const activeProducts = products.filter(isActive).length
  const outOfStock = products.filter(isOutOfStock).length
  const recentProducts = [...products].sort((a, b) => b.id - a.id).slice(0, 5)
  const categorySlices = getCategorySlices(products)

  return (
    <DashboardContent
      totalProducts={totalProducts}
      activeProducts={activeProducts}
      categoryCount={categoryCount}
      outOfStock={outOfStock}
      categorySlices={categorySlices}
      recentProducts={recentProducts}
    />
  )
}

export default DashboardPage