import Card from '../../../../components/features/card/Card'
import { formatCategoryLabel } from '../../../../utils/productHelpers'

import { getDonutGradient } from '../../helpers/chartHelpers'
import type { CategoryChartProps } from './types'

function CategoryChart({ total, slices }: CategoryChartProps) {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-slate-900">Products by Category</h2>

      <div className="mt-6 flex flex-col items-center gap-8 md:flex-row md:items-center">
        <div className="relative h-44 w-44 shrink-0">
          <div
            className="h-full w-full rounded-full"
            style={{ background: getDonutGradient(slices) }}
          />
          <div className="absolute inset-0 m-auto flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-center">
            <span className="text-2xl font-semibold text-slate-900">{total}</span>
            <span className="text-xs text-slate-500">Total Products</span>
          </div>
        </div>

        <ul className="w-full space-y-3">
          {slices.map((slice) => (
            <li key={slice.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="text-slate-700">{formatCategoryLabel(slice.name)}</span>
              </div>
              <span className="font-medium text-slate-900">{slice.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}

export default CategoryChart