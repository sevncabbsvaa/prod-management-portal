import Tag from '../../elements/Tag/Tag'
import ActionsMenu from '../ActionsMenu/ActionsMenu'

import type { CategoryRowProps } from './types'

function CategoryRow({ category, onEdit, onDelete }: CategoryRowProps) {
  return (
    <tr className="border-b border-slate-50 last:border-0">
      <td className="max-w-xs py-3 pr-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={category.image}
            alt=""
            className="h-10 w-10 shrink-0 rounded-lg border border-slate-100 bg-white object-cover"
          />
          <span className="truncate font-medium text-slate-900" title={category.name}>
            {category.name}
          </span>
        </div>
      </td>
      <td className="py-3 pr-3 text-slate-600">{category.productsCount}</td>
      <td className="whitespace-nowrap py-3 pr-3">
        <Tag variant={category.status === 'active' ? 'success' : 'neutral'}>
          {category.status === 'active' ? 'Active' : 'Inactive'}
        </Tag>
      </td>
      <td className="py-3">
        <ActionsMenu
          items={[
            { label: 'Edit', onClick: () => onEdit(category) },
            { label: 'Delete', danger: true, onClick: () => onDelete(category) },
          ]}
        />
      </td>
    </tr>
  )
}

export default CategoryRow