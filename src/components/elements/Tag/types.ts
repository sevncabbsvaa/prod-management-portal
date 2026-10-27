export type TagVariant = 'success' | 'danger' | 'neutral'

export type TagProps = {
  variant: TagVariant
  children: string
}