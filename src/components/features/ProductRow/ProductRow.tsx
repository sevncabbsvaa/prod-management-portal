import { Link, useNavigate } from 'react-router-dom'

import ActionsMenu from '../ActionsMenu/ActionsMenu'
import Price from '../../elements/Price/Price'
import Tag from '../../elements/Tag/Tag'
import { formatCategoryLabel } from '../../../utils/productHelpers'

import type { ProductRowProps } from './types'

function ProductRow({ product, showActions = false }: ProductRowProps) {
  const navigate = useNavigate()
  const outOfStock = product.rating.count === 0

  return (
    <tr className="border-b border-slate-50 last:border-0">
      <td className="max-w-xs py-3 pr-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={product.image}
            alt=""
            className="h-10 w-10 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1"
          />
          <Link
            to={`/products/${product.id}`}
            className="truncate font-medium text-slate-900 hover:text-blue-600"
            title={product.title}
          >
            {product.title}
          </Link>
        </div>
      </td>
      <td className="py-3 pr-3 text-slate-600">{formatCategoryLabel(product.category)}</td>
      <td className="whitespace-nowrap py-3 pr-3 font-medium text-slate-900">
        <Price value={product.price} />
      </td>
      <td className="py-3 pr-3 text-slate-600">{product.rating.count}</td>
      <td className={`whitespace-nowrap py-3 ${showActions ? 'pr-3' : ''}`.trim()}>
        <Tag variant={outOfStock ? 'danger' : 'success'}>
          {outOfStock ? 'Out of stock' : 'Active'}
        </Tag>
      </td>
      {showActions && (
        <td className="py-3">
          <ActionsMenu items={[{ label: 'Edit', onClick: () => navigate(`/products/${product.id}/edit`) }, { label: 'Delete', danger: true }]} />
        </td>
      )}
    </tr>
  )
}

export default ProductRow