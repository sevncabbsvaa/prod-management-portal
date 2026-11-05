import { useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { fetchCategories } from '../../api/categories'
import { fetchProduct, updateProduct } from '../../api/products'
import Loading from '../../components/elements/Loading/Loading'
import ProductForm from '../../components/features/ProductForm/ProductForm'
import { useApi } from '../../hooks/useApi'
import ProductNotFound from '../productDetails/partials/ProductNotFound'

function EditProductPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const getProduct = useCallback(() => fetchProduct(id), [id])
  const { data: product, loading, error } = useApi(getProduct)
  const { data: categories } = useApi(fetchCategories)

  if (loading || (!error && !categories)) {
    return <Loading />
  }

  if (error || !product || !categories) {
    return <ProductNotFound message={error} />
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Edit Product</h1>
        <p className="mt-1 text-sm text-slate-500">Update product information.</p>
      </div>

      <ProductForm
        product={product}
        categories={categories}
        submitLabel="Save Changes"
        onSubmit={async (input) => {
          await updateProduct(product.id, input)
          navigate(`/products/${product.id}`)
        }}
        onCancel={() => navigate(`/products/${product.id}`)}
      />
    </div>
  )
}

export default EditProductPage