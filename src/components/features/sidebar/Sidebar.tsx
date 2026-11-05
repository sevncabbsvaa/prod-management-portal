import NavLinkItem from '../../elements/NavLink/Navlink'

import { sidebarNavItems } from './constants'

function Sidebar() {
  return (
    <aside className="flex h-screen w-56 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
          P
        </div>
        <span className="font-semibold text-slate-900">ProductPortal</span>
      </div>

      <nav className="space-y-1">
        {sidebarNavItems.map((item) => (
          <NavLinkItem key={item.to} to={item.to} label={item.label} end={item.end} />
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-3 border-t border-slate-100 px-2 pt-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-medium">
          AU
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">Admin User</p>
          <p className="text-xs text-slate-500">admin@store.com</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar