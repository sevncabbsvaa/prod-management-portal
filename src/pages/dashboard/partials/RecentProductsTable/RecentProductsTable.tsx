import { Link } from 'react-router-dom'

import ProductRow from '../../../../components/features/ProductRow/ProductRow'
import Table from '../../../../components/features/Table/Table'

import type { RecentProductsTableProps } from './types'

function RecentProductsTable({ products }: RecentProductsTableProps) {
  return (
    <Table
      headers={['Product', 'Category', 'Price', 'Stock', 'Status']}
      title="Recent Products"
      action={
        <Link to="/products" className="text-sm font-medium text-blue-600 hover:underline">
          View all
        </Link>
      }
    >
      {products.map((product) => (
        <ProductRow key={product.id} product={product} />
      ))}
    </Table>
  )
}

export default RecentProductsTable