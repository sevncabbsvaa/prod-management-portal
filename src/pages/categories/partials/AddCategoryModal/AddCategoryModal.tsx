import { createCategory } from '../../../../api/categories/categories'
import CategoriesModal from '../../../../components/elements/CategoriesModal/CategoriesModal'
import CategoryForm from '../../../../components/features/CategoryForm/CategoryForm'

import type { CategoryInput } from '../../../../types/types'
import type { AddCategoryModalProps } from './types'

function AddCategoryModal({ onClose, onSaved }: AddCategoryModalProps) {
  async function handleSubmit(input: CategoryInput) {
    await createCategory(input)
    onSaved()
  }

  return (
    <CategoriesModal title="Add Category" onClose={onClose}>
      <CategoryForm onSubmit={handleSubmit} onCancel={onClose} />
    </CategoriesModal>
  )
}

export default AddCategoryModal