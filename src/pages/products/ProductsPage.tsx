import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { fetchProducts } from '../../api/products'
import Loading from '../../components/elements/Loading/Loading'
import { useApi } from '../../hooks/useApi'
import {
  DEFAULT_FILTERS,
  filterProducts,
  getCategoryOptions,
  type Filters,
} from '../../utils/productFilters'

import ProductFilters from './partials/ProductFilters/ProductFilters'
import ProductsTable from './partials/ProductsTable/ProductsTable'
import ProductsToolbar from './partials/ProductsToolbar/ProductsToolbar'

function ProductsPage() {
  const navigate = useNavigate()
  const { data, loading, error, reload } = useApi(fetchProducts)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p className="text-red-600">{error}</p>
  }

  const products = data ?? []

  function updateFilter(key: keyof Filters, value: string) {
    setFilters({ ...filters, [key]: value })
    setPage(1)
  }

  function handleProductDeleted() {
    reload()
  }

  return (
    <div className="flex flex-col gap-4">
      <ProductsToolbar
        search={filters.search}
        onSearchChange={(value) => updateFilter('search', value)}
        onAdd={() => navigate('/add-product')}
      />
      <ProductFilters
        filters={filters}
        categoryOptions={getCategoryOptions(products)}
        onChange={updateFilter}
      />
      <ProductsTable
        products={filterProducts(products, filters)}
        search={filters.search.trim()}
        page={page}
        onPageChange={setPage}
        onDeleted={handleProductDeleted}
      />
    </div>
  )
}

export default ProductsPage