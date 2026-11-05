import Loading from '../../components/elements/Loading/Loading'
import { fetchCategories } from '../../api/categories'
import { fetchProducts } from '../../api/products'
import { useApi } from '../../hooks/useApi'
import { isActive, isOutOfStock } from '../../utils/productHelpers'

import { getCategorySlices } from './helpers/chartHelpers'

import DashboardContent from './partials/DashboardContent/DashboardContent'

async function fetchDashboardData() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()])
  return { products, categoryCount: categories.length }
}

function DashboardPage() {
  const { data, loading, error } = useApi(fetchDashboardData)

  if (loading) {
    return <Loading />
  }

  if (error || !data) {
    return <p className="text-red-600">{error}</p>
  }

  const { products, categoryCount } = data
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