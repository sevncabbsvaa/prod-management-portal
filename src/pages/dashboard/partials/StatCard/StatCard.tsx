import Card from '../../../../components/features/card/Card'

import type { StatCardProps } from './types'

function StatCard({ label, value, icon, iconBg }: StatCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
        </div>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg ${iconBg}`}
        >
          {icon}
        </div>
      </div>
    </Card>
  )
}

export default StatCard