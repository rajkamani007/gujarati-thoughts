import { useEffect, useState } from 'react'

function ImageUploadField({ label, name, value, previewUrl, onChange, required = false }) {
  const [preview, setPreview] = useState(previewUrl || '')

  useEffect(() => {
    setPreview(previewUrl || '')
  }, [previewUrl])

  useEffect(() => {
    if (value instanceof File) {
      const objectUrl = URL.createObjectURL(value)
      setPreview(objectUrl)
      return () => URL.revokeObjectURL(objectUrl)
    }
    return undefined
  }, [value])

  const handleChange = (event) => {
    const file = event.target.files?.[0] ?? null
    onChange(name, file)
  }

  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={name}>
        {label} {required && <span className="text-danger">*</span>}
      </label>
      <input
        id={name}
        type="file"
        className="form-control"
        accept="image/*"
        onChange={handleChange}
        required={required && !previewUrl}
      />
      {preview && (
        <div className="admin-image-preview mt-2">
          <img src={preview} alt="Preview" className="img-thumbnail" />
        </div>
      )}
    </div>
  )
}

export default ImageUploadField
