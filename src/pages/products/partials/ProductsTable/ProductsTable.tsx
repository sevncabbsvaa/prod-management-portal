import Card from '../../../../components/features/card/Card'
import Pagination from '../../../../components/features/Pagination/Pagination'
import ProductRow from '../../../../components/features/ProductRow/ProductRow'
import Table from '../../../../components/features/Table/Table'
import { PAGE_SIZE } from '../../../../utils/constants'

import type { ProductsTableProps } from './types'

function ProductsTable({ products, search, page, onPageChange, onDeleted }: ProductsTableProps) {
  if (products.length === 0) {
    return (
      <Card>
        <p className="py-10 text-center text-sm text-slate-500">
          No products found{search && <> for “{search}”</>}.
        </p>
      </Card>
    )
  }

  const lastPage = Math.max(1, Math.ceil(products.length / PAGE_SIZE))
  const currentPage = Math.min(page, lastPage)
  const pageProducts = products.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <>
      <Table headers={['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions']}>
        {pageProducts.map((product) => (
          <ProductRow key={product.id} product={product} showActions onDeleted={onDeleted} />
        ))}
      </Table>
      <Pagination
        totalItems={products.length}
        pageSize={PAGE_SIZE}
        page={currentPage}
        onPageChange={onPageChange}
      />
    </>
  )
}

export default ProductsTable