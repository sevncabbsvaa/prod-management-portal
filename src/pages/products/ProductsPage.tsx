import { useEffect, useState } from 'react'

import Loading from '../../components/elements/Loading/Loading'
import { fetchCategories } from '../../api/categories'
import { fetchProducts } from '../../api/products'
import type { Product } from '../../types/types'
import { isActive, isOutOfStock } from '../../utils/productHelpers'
import Table from './partials/Table'



function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    async function load() {
        const [productsData] = await Promise.all([
          fetchProducts(),
        ])
        setProducts(productsData)
    }

    load()
  }, [])


  return (
    <Table products={products}>
    </Table>
  )
}

export default ProductsPage