export type TabsProps<T extends string> = {
  tabs: readonly T[]
  activeTab: T
  onChange: (tab: T) => void
}