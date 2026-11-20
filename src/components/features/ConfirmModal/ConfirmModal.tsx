import { useState } from 'react'
import Button from '../../elements/Button/Button'
import type { ConfirmModalProps } from './types'
import CategoriesModal from '../../elements/CategoriesModal/CategoriesModal'

function ConfirmModal({ title, message, confirmLabel, onConfirm, onCancel }: ConfirmModalProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleConfirm() {
    try {
      setBusy(true)
      setError('')
      await onConfirm()
    } catch {
      setError('Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return (
    <CategoriesModal title={title} onClose={onCancel}>
      <p className="text-sm text-slate-600">{message}</p>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={handleConfirm} disabled={busy}>
          {busy ? 'Deleting...' : confirmLabel}
        </Button>
      </div>
    </CategoriesModal>
  )
}

export default ConfirmModal