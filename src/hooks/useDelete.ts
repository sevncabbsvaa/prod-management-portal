import { useState } from 'react'

import { deleteProduct } from '../api/products'

export function useDelete(onSuccess?: () => void) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function open() {
    setIsOpen(true)
  }

  function close() {
    setIsOpen(false)
    setError(null)
  }

  async function confirm(id: number) {
    try {
      setIsDeleting(true)
      setError(null)
      await deleteProduct(id)
      setIsOpen(false)
      onSuccess?.()
    } catch {
      setError('Could not delete the product. Please try again.')
    } finally {
      setIsDeleting(false)
    }
  }

  return { isOpen, open, close, confirm, isDeleting, error }
}