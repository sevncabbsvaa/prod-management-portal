import type { Filters } from '../../../../utils/productFilters'

export type ProductFiltersProps = {
  filters: Filters
  categoryOptions: { value: string; label: string }[]
  onChange: (key: keyof Filters, value: string) => void
}