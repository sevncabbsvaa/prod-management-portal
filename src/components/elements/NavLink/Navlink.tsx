import { NavLink } from 'react-router-dom'

type NavLinkItemProps = {
  to: string
  label: string
  end?: boolean
}

function NavLinkItem({ to, label, end }: NavLinkItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `block rounded-lg px-3 py-2 text-sm ${
          isActive
            ? 'bg-blue-50 font-medium text-blue-700'
            : 'text-slate-600 hover:bg-slate-50'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

export default NavLinkItem