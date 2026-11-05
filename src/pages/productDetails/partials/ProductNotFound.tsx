import { Link } from 'react-router-dom'

import BoxIcon from '../../../components/elements/Icons/BoxIcon'
import Card from '../../../components/features/card/Card'

import type { ProductNotFoundProps } from './types'

function ProductNotFound({ message }: ProductNotFoundProps) {
  return (
    <Card className="mx-auto mt-10 flex max-w-lg flex-col items-center py-14 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <BoxIcon />
      </div>
      <h1 className="mt-6 text-xl font-semibold text-slate-900">Product not found</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        {message ?? "The product you're looking for doesn't exist or may have been removed."}
      </p>
      <Link
        to="/products"
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Back to products
      </Link>
    </Card>
  )
}

export default ProductNotFound