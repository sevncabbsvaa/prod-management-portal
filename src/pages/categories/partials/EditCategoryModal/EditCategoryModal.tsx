import { updateCategory } from '../../../../api/categories/categories'
import CategoriesModal from '../../../../components/elements/CategoriesModal/CategoriesModal'
import CategoryForm from '../../../../components/features/CategoryForm/CategoryForm'

import type { CategoryInput } from '../../../../types/types'
import type { EditCategoryModalProps } from './types'

function EditCategoryModal({ category, onClose, onSaved }: EditCategoryModalProps) {
  async function handleSubmit(input: CategoryInput) {
    await updateCategory(category.id, input)
    onSaved()
  }

  return (
    <CategoriesModal title="Edit Category" onClose={onClose}>
      <CategoryForm category={category} onSubmit={handleSubmit} onCancel={onClose} />
    </CategoriesModal>
  )
}

export default EditCategoryModal