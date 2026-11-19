import type { ReactNode } from 'react'

export type CategoriesModalProps = {
  title: string
  onClose: () => void
  children: ReactNode
}