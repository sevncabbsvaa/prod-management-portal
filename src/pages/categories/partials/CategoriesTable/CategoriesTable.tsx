import Card from '../../../../components/features/card/Card'
import CategoryRow from '../../../../components/features/CategoryRow/CategoryRow'
import Pagination from '../../../../components/features/Pagination/Pagination'
import Table from '../../../../components/features/Table/Table'
import { PAGE_SIZE } from '../../../../utils/constants'

import type { CategoriesTableProps } from './types'

function CategoriesTable({
  categories,
  search,
  page,
  onPageChange,
  onEdit,
  onDelete,
}: CategoriesTableProps) {
  const pageCategories = categories.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  if (categories.length === 0) {
    return (
      <Card>
        <p className="py-10 text-center text-sm text-slate-500">
          No categories found{search && <> for “{search}”</>}.
        </p>
      </Card>
    )
  }

  return (
    <>
      <Table headers={['Name', 'Products', 'Status', 'Actions']}>
        {pageCategories.map((category) => (
          <CategoryRow key={category.id} category={category} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </Table>
      <Pagination
        totalItems={categories.length}
        pageSize={PAGE_SIZE}
        page={page}
        onPageChange={onPageChange}
      />
    </>
  )
}

export default CategoriesTable