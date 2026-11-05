import Card from '../card/Card'
import type { TableProps } from './types'


function Table({ headers, title, action, children }: TableProps) {
  return (
    <Card>
      {title && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          {action}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-160 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-slate-500">
              {headers.map((header) => (
                <th key={header} className="whitespace-nowrap pb-3 pr-3 font-medium last:pr-0">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </Card>
  )
}

export default Table