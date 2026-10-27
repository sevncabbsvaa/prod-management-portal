import { Outlet } from 'react-router-dom'

import Header from './features/header/Header'
import Sidebar from './features/sidebar/Sidebar'

function Layout() {
  return (
    <div className="flex min-h-svh bg-slate-100">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout