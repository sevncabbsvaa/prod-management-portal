import { useState } from 'react'

import { fetchProducts } from '../../api/products'
import Button from '../../components/elements/Button/Button'
import PlusIcon from '../../components/elements/Icons/PlusIcon'
import SearchIcon from '../../components/elements/Icons/SearchIcon'
import Loading from '../../components/elements/Loading/Loading'
import { useApi } from '../../hooks/useApi'
import Card from '../../components/features/card/Card'
import Table from '../../components/features/Table/Table'
import ProductRow from '../../components/features/ProductRow/ProductRow'
import Pagination from '../../components/features/Pagination/Pagination'
import { PAGE_SIZE } from '../../utils/constants'
import { useNavigate } from 'react-router-dom'

function ProductsPage() {
  const navigate = useNavigate()
  const { data, loading, error } = useApi(fetchProducts)
  const products = data ?? []
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p className="text-red-600">{error}</p>
  }

  const query = search.trim().toLowerCase()
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query),
  )
  const pageProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  function handleProductDeleted(id: number) {
    console.log(`Product with id ${id} has been deleted.`)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
          />
        </div>
        <Button variant="primary" className="inline-flex items-center gap-2" onClick={() => navigate('/add-product')}>
          <PlusIcon />
          Add Product
        </Button>
      </div>
      {products.length > 0 && filteredProducts.length === 0 ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">
            No products found{search.trim() && <> for “{search.trim()}”</>}.
          </p>
        </Card>
      ) : (
        <>
          <Table headers={['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions']}>
            {pageProducts.map((product) => (
              <ProductRow key={product.id} product={product} showActions onDeleted={handleProductDeleted}/>
            ))}
          </Table>
          <Pagination totalItems={filteredProducts.length} pageSize={PAGE_SIZE} page={page} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}

export default ProductsPage