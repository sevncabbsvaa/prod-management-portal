import { Link } from 'react-router-dom'

import Tag from '../../../../components/elements/Tag/Tag'
import Card from '../../../../components/features/card/Card'
import {
  formatCategoryLabel,
  formatPrice,
  getStock,
  isOutOfStock,
} from '../../../../utils/productHelpers'

import type { RecentProductsTableProps } from './types'

function RecentProductsTable({ products }: RecentProductsTableProps) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Recent Products</h2>
        <Link to="/products" className="text-sm font-medium text-blue-600 hover:underline">
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-fixed text-left text-sm">
          <colgroup>
            <col className="w-[36%]" />
            <col className="w-[24%]" />
            <col className="w-[14%]" />
            <col className="w-[10%]" />
            <col className="w-[16%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-100 text-slate-500">
              <th className="pb-3 pr-3 font-medium">Product</th>
              <th className="pb-3 pr-3 font-medium">Category</th>
              <th className="pb-3 pr-3 font-medium">Price</th>
              <th className="pb-3 pr-3 font-medium">Stock</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const outOfStock = isOutOfStock(product)

              return (
                <tr key={product.id} className="border-b border-slate-50 last:border-0">
                  <td className="max-w-0 py-3 pr-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={product.image}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1"
                      />
                      <span
                        className="truncate font-medium text-slate-900"
                        title={product.title}
                      >
                        {product.title}
                      </span>
                    </div>
                  </td>
                  <td className="max-w-0 py-3 pr-3 text-slate-600">
                    <span className="line-clamp-2" title={formatCategoryLabel(product.category)}>
                      {formatCategoryLabel(product.category)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap py-3 pr-3 font-medium text-slate-900">
                    {formatPrice(product.price)}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-3 text-slate-600">
                    {getStock(product)}
                  </td>
                  <td className="whitespace-nowrap py-3">
                    <Tag variant={outOfStock ? 'danger' : 'success'}>
                      {outOfStock ? 'Out of stock' : 'Active'}
                    </Tag>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default RecentProductsTable