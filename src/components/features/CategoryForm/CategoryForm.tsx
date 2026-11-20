import { useState, type FormEvent } from 'react'

import Button from '../../elements/Button/Button'
import Input from '../../elements/Input/Input'
import Select from '../../elements/Select/Select'

import type { CategoryStatus } from '../../../types/types'
import type { CategoryFormProps } from './types'

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

function CategoryForm({ category, onSubmit, onCancel }: CategoryFormProps) {
  const [name, setName] = useState(category?.name ?? '')
  const [image, setImage] = useState(category?.image ?? '')
  const [status, setStatus] = useState<CategoryStatus>(category?.status ?? 'active')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      setSaving(true)
      setError('')
      await onSubmit({ name: name.trim(), image, status })
    } catch {
      setError('Could not save the category.')
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Name" required value={name} onChange={(e) => setName(e.target.value)} />
      <Input label="Image URL" required value={image} onChange={(e) => setImage(e.target.value)} />
      <Select
        label="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value as CategoryStatus)}
        options={STATUS_OPTIONS}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}

export default CategoryForm