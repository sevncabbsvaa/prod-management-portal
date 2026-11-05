export type ActionsMenuItem = {
  label: string
  onClick?: () => void
  danger?: boolean
}

export type ActionsMenuProps = {
  items: ActionsMenuItem[]
}