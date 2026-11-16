import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { fetchProduct } from '../../api/products'
import ChevronLeftIcon from '../../components/elements/Icons/ChevronLeftIcon'
import Loading from '../../components/elements/Loading/Loading'
import Button from '../../components/elements/Button/Button'
import Price from '../../components/elements/Price/Price'
import Tabs from '../../components/elements/Tabs/Tabs'
import Tag from '../../components/elements/Tag/Tag'
import Card from '../../components/features/card/Card'
import { useApi } from '../../hooks/useApi'
import { formatCategoryLabel, isOutOfStock } from '../../utils/productHelpers'
import ProductNotFound from './partials/ProductNotFound'
import type { Tab } from './types'
import ConfirmDialog from '../../components/features/ConfirmDialog/ConfirmDialog'
import { useDelete } from '../../hooks/useDelete'

const TABS: Tab[] = ['Overview', 'Reviews']

function ProductDetailsPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('Overview')
  const getProduct = useCallback(() => fetchProduct(id), [id])
  const { data: product, loading, error } = useApi(getProduct)

  const del = useDelete(() => navigate('/products'))

  if (loading) {
    return <Loading />
  }

  if (error || !product) {
    return <ProductNotFound message={error} />
  }

  const outOfStock = isOutOfStock(product)


  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
        >
          <ChevronLeftIcon />
          Back to products
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Product Details</h1>
      </div>

      <Card>
        <div className="flex flex-wrap items-start gap-6">
          <img
            src={product.image}
            alt={product.title}
            className="h-40 w-40 shrink-0 rounded-xl border border-slate-100 bg-white object-contain p-3"
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold text-slate-900">{product.title}</h2>
              <Tag variant={outOfStock ? 'danger' : 'success'}>
                {outOfStock ? 'Out of stock' : 'Active'}
              </Tag>
            </div>
            <p className="mt-1 text-sm text-slate-500">{formatCategoryLabel(product.category)}</p>
            <Price value={product.price} className="mt-4 block text-2xl font-bold text-slate-900" />
            <p className="mt-1 text-sm text-slate-500">{product.rating.count} in stock</p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-40">
            <Button variant="primary" onClick={() => navigate(`/products/${product.id}/edit`)}>
              Edit Product
            </Button>
            <Button variant="secondary" onClick={del.open}>Delete</Button>
          </div>
        </div>

        <Tabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {tab === 'Overview' ? (
          <div className="pt-5">
            <p className="text-sm leading-6 text-slate-700">{product.description}</p>

            <dl className="mt-6 grid grid-cols-[8rem_1fr] gap-y-4 text-sm">
              <dt className="font-medium text-slate-900">Product ID</dt>
              <dd className="text-slate-600">{product.id}</dd>
              <dt className="font-medium text-slate-900">Category</dt>
              <dd className="text-slate-600">{formatCategoryLabel(product.category)}</dd>
              <dt className="font-medium text-slate-900">Price</dt>
              <dd className="text-slate-600"><Price value={product.price} /></dd>
            </dl>
          </div>
        ) : (
          <dl className="grid grid-cols-[8rem_1fr] gap-y-4 pt-5 text-sm">
            <dt className="font-medium text-slate-900">Rating</dt>
            <dd className="text-slate-600">{product.rating.rate} / 5</dd>
            <dt className="font-medium text-slate-900">Reviews</dt>
            <dd className="text-slate-600">{product.rating.count}</dd>
          </dl>
        )}
      </Card>
      <ConfirmDialog
        open={del.isOpen}
        title="Delete product"
        message={`Are you sure you want to delete "${product.title}"? This action cannot be undone.`}
        error={del.error}
        loading={del.isDeleting}
        onConfirm={() => del.confirm(product.id)}
        onCancel={del.close}
      />
    </div>
  )
}

export default ProductDetailsPage