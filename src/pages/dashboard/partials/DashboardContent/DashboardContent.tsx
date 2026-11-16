import type { DashboardContentProps } from './types'

import CategoryChart from '../CategoryChart/CategoryChart'
import RecentProductsTable from '../RecentProductsTable/RecentProductsTable'
import StatCard from '../StatCard/StatCard'

function DashboardContent({
  totalProducts,
  activeProducts,
  categoryCount,
  outOfStock,
  categorySlices,
  recentProducts,
}: DashboardContentProps) {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-500">
        Welcome back, here&apos;s what&apos;s happening with your store.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Products" value={totalProducts} icon="📦" iconBg="bg-blue-50" />
        <StatCard label="Active Products" value={activeProducts} icon="✓" iconBg="bg-green-50" />
        <StatCard label="Categories" value={categoryCount} icon="▦" iconBg="bg-blue-50" />
        <StatCard label="Out of Stock" value={outOfStock} icon="!" iconBg="bg-red-50" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <CategoryChart total={totalProducts} slices={categorySlices} />
        <RecentProductsTable products={recentProducts} />
      </div>
    </div>
  )
}

export default DashboardContent