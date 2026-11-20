import { deleteCategory } from '../../../../api/categories/categories'
import ConfirmModal from '../../../../components/features/ConfirmModal/ConfirmModal'

import type { DeleteCategoryModalProps } from './types'

function DeleteCategoryModal({ category, onClose, onDeleted }: DeleteCategoryModalProps) {
  async function handleConfirm() {
    await deleteCategory(category.id)
    onDeleted()
  }

  return (
    <ConfirmModal
      title="Delete Category"
      message={`Are you sure you want to delete "${category.name}"? This action cannot be undone.`}
      confirmLabel="Delete"
      onConfirm={handleConfirm}
      onCancel={onClose}
    />
  )
}

export default DeleteCategoryModal