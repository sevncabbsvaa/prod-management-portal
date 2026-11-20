import Select from '../../../../components/elements/Select/Select'
import { SORT_OPTIONS, STATUS_OPTIONS } from '../../../../utils/constants'

import type { ProductFiltersProps } from './types'

function ProductFilters({ filters, categoryOptions, onChange }: ProductFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Select
        hideLabel
        label="Filter by category"
        value={filters.category}
        onChange={(event) => onChange('category', event.target.value)}
        options={categoryOptions}
      />
      <Select
        hideLabel
        label="Filter by status"
        value={filters.status}
        onChange={(event) => onChange('status', event.target.value)}
        options={STATUS_OPTIONS}
      />
      <Select
        hideLabel
        label="Sort products"
        value={filters.sort}
        onChange={(event) => onChange('sort', event.target.value)}
        options={SORT_OPTIONS}
      />
    </div>
  )
}

export default ProductFilters