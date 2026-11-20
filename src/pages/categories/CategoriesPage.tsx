import { useState } from 'react'

import { fetchCategories } from '../../api/categories/categories'
import Loading from '../../components/elements/Loading/Loading'
import { useApi } from '../../hooks/useApi'

import CategoriesTable from './partials/CategoriesTable/CategoriesTable'
import CategoriesToolbar from './partials/CategoriesToolbar/CategoriesToolbar'
import DeleteCategoryModal from './partials/DeleteCategoryModal/DeleteCategoryModal'
import EditCategoryModal from './partials/EditCategoryModal/EditCategoryModal'

import type { Category } from '../../types/types'
import AddCategoryModal from './partials/AddCategoryModal/AddCategoryModal'

function CategoriesPage() {
  const { data, loading, error, reload } = useApi(fetchCategories)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<Category | null>(null)
  const [deleting, setDeleting] = useState<Category | null>(null)
  const [creating, setCreating] = useState(false)

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p className="text-red-600">{error}</p>
  }

  const query = search.trim().toLowerCase()
  const categories = (data ?? []).filter((category) => category.name.toLowerCase().includes(query))

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  function handleSaved() {
    setEditing(null)
    reload()
  }

  function handleDeleted() {
    setDeleting(null)
    reload()
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Categories</h1>
        <p className="mt-1 text-slate-500">Manage your product categories</p>
      </div>
      <CategoriesToolbar search={search} onSearchChange={handleSearchChange} onAdd={() => setCreating(true)}/>
      <CategoriesTable
        categories={categories}
        search={search.trim()}
        page={page}
        onPageChange={setPage}
        onEdit={setEditing}
        onDelete={setDeleting}
      />
      {editing && (
        <EditCategoryModal
          category={editing}
          onClose={() => setEditing(null)}
          onSaved={handleSaved}
        />
      )}
      {deleting && (
        <DeleteCategoryModal
          category={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={handleDeleted}
        />
      )}
      {creating && (
        <AddCategoryModal
          onClose={() => setCreating(false)}
          onSaved={() => {
            setCreating(false)
            reload()
          }}
        />
      )}
    </div>
  )
}

export default CategoriesPage