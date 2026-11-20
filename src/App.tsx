import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import CategoriesPage from './pages/categories/CategoriesPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import NotFoundPage from './pages/NotFoundPage'
import EditProductPage from './pages/editProduct/editProductPage'
import ProductDetailsPage from './pages/productDetails/productDetailsPage'
import ProductsPage from './pages/products/ProductsPage'
import AddProductPage from './pages/addProduct/addProductPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/products/:id/edit" element={<EditProductPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App