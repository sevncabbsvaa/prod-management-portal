import { useState } from 'react'
import { createCategory, deleteCategory, fetchCategories, updateCategory } from '../../api/categories/categories'
import Button from '../../components/elements/Button/Button'
import PlusIcon from '../../components/elements/Icons/PlusIcon'
import SearchIcon from '../../components/elements/Icons/SearchIcon'
import Loading from '../../components/elements/Loading/Loading'
import Card from '../../components/features/card/Card'
import CategoryForm from '../../components/features/CategoryForm/CategoryForm'
import ConfirmModal from '../../components/features/ConfirmModal/ConfirmModal'
import CategoryRow from '../../components/features/CategoryRow/CategoryRow'
import Pagination from '../../components/features/Pagination/Pagination'
import Table from '../../components/features/Table/Table'
import { useApi } from '../../hooks/useApi'
import { PAGE_SIZE } from '../../utils/constants'
import type { Category, CategoryInput } from '../../types/types'
import CategoriesModal from '../../components/elements/CategoriesModal/CategoriesModal'

function CategoriesPage() {
  const { data, loading, error, reload } = useApi(fetchCategories)
  const categories = data ?? []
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
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(query),
  )
  const pageCategories = filteredCategories.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  async function handleSave(input: CategoryInput) {
    if (!editing) {
      return
    }
    await updateCategory(editing.id, input)
    setEditing(null)
    reload()
  }

  async function handleCreate(input: CategoryInput) {
    await createCategory(input)
    setCreating(false)
    reload()
  }

  async function handleDelete() {
    if (!deleting) {
      return
    }
    await deleteCategory(deleting.id)
    setDeleting(null)
    reload()
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Categories</h1>
        <p className="mt-1 text-slate-500">Manage your product categories</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
          />
        </div>
        <Button variant="primary" className="inline-flex items-center gap-2" onClick={() => setCreating(true)}>
          <PlusIcon />
          Add Category
        </Button>
      </div>
      {categories.length > 0 && filteredCategories.length === 0 ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">
            No categories found{search.trim() && <> for “{search.trim()}”</>}.
          </p>
        </Card>
      ) : (
        <>
          <Table headers={['Name', 'Products', 'Status', 'Actions']}>
            {pageCategories.map((category) => (
              <CategoryRow
                key={category.id}
                category={category}
                onEdit={setEditing}
                onDelete={setDeleting}
              />
            ))}
          </Table>
          <Pagination totalItems={filteredCategories.length} pageSize={PAGE_SIZE} page={page} onPageChange={setPage} />
        </>
      )}
      {deleting && (
        <ConfirmModal
          title="Delete Category"
          message={`Are you sure you want to delete "${deleting.name}"? This action cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
      {editing && (
        <CategoriesModal title="Edit Category" onClose={() => setEditing(null)}>
          <CategoryForm category={editing} onSubmit={handleSave} onCancel={() => setEditing(null)} />
        </CategoriesModal>
      )}
      {creating && (
        <CategoriesModal title="Add Category" onClose={() => setCreating(false)}>
          <CategoryForm onSubmit={handleCreate} onCancel={() => setCreating(false)} />
        </CategoriesModal>
      )}
    </div>
  )
}

export default CategoriesPage