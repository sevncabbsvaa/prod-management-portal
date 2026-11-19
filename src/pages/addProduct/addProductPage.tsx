import { useNavigate } from "react-router-dom"
import { fetchCategories } from "../../api/categories/categories"
import { createProduct } from "../../api/products"
import Loading from "../../components/elements/Loading/Loading"
import ProductForm from "../../components/features/ProductForm/ProductForm"
import { useApi } from "../../hooks/useApi"


export default function AddProductPage() {
    const navigate = useNavigate()
    const { data: categories, loading, error } = useApi(fetchCategories)


    if (loading) {
        return <Loading />
    }

    if (error || !categories) {
        return <p className="text-red-600">{error || 'Could not load categories.'}</p>
    }

    return (
        <div className="flex flex-col gap-4">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Add Product</h1>
                <p className="mt-1 text-sm text-slate-500">Fill in the product information.</p>
            </div>

            <ProductForm
                categories={categories.map((category) => category.name)}
                submitLabel="Add Product"
                onSubmit={async (input) => {
                    await createProduct(input)
                    navigate('/products')
                }}
                onCancel={() => navigate('/products')}
            />
        </div>
    )
}