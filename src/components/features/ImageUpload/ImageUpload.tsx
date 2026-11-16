import type { ChangeEvent } from 'react'

import CloseIcon from '../../elements/Icons/CloseIcon'
import PlusIcon from '../../elements/Icons/PlusIcon'

import type { ImageUploadProps } from './types'

function readAsDataUrl(file: File) {
  return new Promise<string>((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.readAsDataURL(file)
  })
}

function ImageUpload({ images, onChange }: ImageUploadProps) {
  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    const added = await Promise.all(files.map(readAsDataUrl))
    onChange([...images, ...added])
    event.target.value = ''
  }

  return (
    <div className="flex flex-wrap gap-4">
      {images.map((src, index) => (
        <div key={index} className="group relative h-28 w-28">
          <img
            src={src}
            alt=""
            className="h-full w-full rounded-xl border border-slate-100 bg-white object-contain p-2"
          />
          <button
            type="button"
            aria-label="Remove image"
            onClick={() => onChange(images.filter((_, i) => i !== index))}
            className="absolute -right-2 -top-2 hidden h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-white group-hover:flex"
          >
            <CloseIcon />
          </button>
        </div>
      ))}

      <label className="flex h-28 w-36 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 text-xs text-slate-500 hover:border-blue-500 hover:text-blue-600">
        <PlusIcon />
        Add more images
        <input type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" />
      </label>
    </div>
  )
}

export default ImageUpload