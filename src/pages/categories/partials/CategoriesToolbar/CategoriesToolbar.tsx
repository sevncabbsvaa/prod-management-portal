import Button from '../../../../components/elements/Button/Button'
import PlusIcon from '../../../../components/elements/Icons/PlusIcon'
import SearchIcon from '../../../../components/elements/Icons/SearchIcon'

import type { CategoriesToolbarProps } from './types'

function CategoriesToolbar({ search, onSearchChange, onAdd }: CategoriesToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <SearchIcon />
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search categories..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
        />
      </div>
      <Button variant="primary" className="inline-flex items-center gap-2" onClick={onAdd}>
        <PlusIcon />
        Add Category
      </Button>
    </div>
  )
}

export default CategoriesToolbar