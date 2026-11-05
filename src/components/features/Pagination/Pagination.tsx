import ChevronLeftIcon from '../../elements/Icons/ChevronLeftIcon'
import ChevronRightIcon from '../../elements/Icons/ChevronRightIcon'

import type { PaginationProps } from './types'

const buttonStyles =
  'flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-sm disabled:cursor-not-allowed disabled:opacity-40'

function Pagination({ page, pageSize, totalItems, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const from = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, totalItems)
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="flex flex-col items-center gap-3 pt-4 text-sm text-slate-500 sm:flex-row sm:justify-between">
      <span>
        Showing {from}-{to} of {totalItems} results
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className={`${buttonStyles} text-slate-600 hover:bg-slate-100`}
        >
          <ChevronLeftIcon />
        </button>

        {pages.map((number) => (
          <button
            key={number}
            type="button"
            aria-current={number === page ? 'page' : undefined}
            onClick={() => onPageChange(number)}
            className={`${buttonStyles} ${
              number === page ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {number}
          </button>
        ))}

        <button
          type="button"
          aria-label="Next page"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className={`${buttonStyles} text-slate-600 hover:bg-slate-100`}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  )
}

export default Pagination