import { useState, type FormEvent } from 'react'

import { formatCategoryLabel, isOutOfStock } from '../../../utils/productHelpers'
import Button from '../../elements/Button/Button'
import Input from '../../elements/Input/Input'
import Select from '../../elements/Select/Select'
import Textarea from '../../elements/Textarea/Textarea'
import Card from '../card/Card'
import ImageUpload from '../ImageUpload/ImageUpload'

import type { ProductFormProps } from './types'

function ProductForm({ product, categories, submitLabel, onSubmit, onCancel }: ProductFormProps) {
  const [title, setTitle] = useState(product?.title ?? '')
  const [category, setCategory] = useState(product?.category ?? categories[0] ?? '')
  const [price, setPrice] = useState(product ? String(product.price) : '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [images, setImages] = useState(product ? [product.image] : [])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const categoryOptions = categories.map((name) => ({ value: name, label: formatCategoryLabel(name) }))
  const statusLabel = product && isOutOfStock(product) ? 'Out of stock' : 'Active'

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      setSaving(true)
      setError('')
      await onSubmit({
        title,
        category,
        price: Number(price),
        description,
        image: images[0] ?? product?.image ?? '',
      })
    } catch {
      setError('Could not save the product.')
      setSaving(false)
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Input label="Product Name" required value={title} onChange={(e) => setTitle(e.target.value)} />
          <Select
            label="Category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categoryOptions}
          />
          <Input
            label="Price"
            required
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          {/* The API has no stock or status, so these two are shown but cannot be edited */}
          <Input
            label="Stock Quantity"
            required
            type="number"
            value={product?.rating.count ?? 0}
            disabled
            readOnly
          />
          <Select label="Status" required options={[{ value: 'status', label: statusLabel }]} disabled />
          <Textarea
            label="Description"
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-slate-900">Product Images</p>
          <ImageUpload images={images} onChange={setImages} />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : submitLabel}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default ProductForm