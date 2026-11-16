import type { ReactNode } from "react"

export type TableProps = {
  headers: string[]
  title?: string
  action?: ReactNode
  children: ReactNode
}