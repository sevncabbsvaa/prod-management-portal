import { useState } from 'react'

import DotsIcon from '../../elements/Icons/DotsIcon'

import type { ActionsMenuProps } from './types'

function ActionsMenu({ items }: ActionsMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block">
      <button
        type="button"
        aria-label="Actions"
        onClick={() => setOpen(!open)}
        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
      >
        <DotsIcon />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-1 w-32 rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.onClick?.()
                  setOpen(false)
                }}
                className={`block w-full px-4 py-2 text-left text-sm hover:bg-slate-50 ${
                  item.danger ? 'text-red-600' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default ActionsMenu