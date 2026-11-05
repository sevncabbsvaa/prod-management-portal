import type { TabsProps } from './types'

function Tabs<T extends string>({ tabs, activeTab, onChange }: TabsProps<T>) {
  return (
    <div className="mt-6 flex gap-6 border-b border-slate-200" role="tablist">
      {tabs.map((name) => (
        <button
          key={name}
          type="button"
          role="tab"
          aria-selected={activeTab === name}
          onClick={() => onChange(name)}
          className={`-mb-px border-b-2 pb-3 text-sm font-medium ${
            activeTab === name
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  )
}

export default Tabs