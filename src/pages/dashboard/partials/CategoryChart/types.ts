export type CategoryChartProps = {
  total: number
  slices: CategorySlice[]
}

export type CategorySlice = {
  name: string
  count: number
  percent: number
  color: string
}