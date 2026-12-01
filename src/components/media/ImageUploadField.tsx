import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import type { UploadedImage } from '../../api/media.api'
import { useImageUpload } from '../../hooks/useImageUpload'
import {
  IMAGE_INPUT_ACCEPT,
  imageUrl,
  validateImageFile,
} from '../../media/image-file'
import { FIELD_CLASSES, fieldBorder } from '../form/field-classes'
import { Primary_Button } from '../Primary_Button'

const MAX_ALT_LENGTH = 255

type FieldErrors = { file?: string; alt?: string }

type ImageUploadFieldProps = {
  // set for an image inserted in a lesson, absent for a cover image
  lessonId?: string
  onUploaded?: (image: UploadedImage) => void
}

export function ImageUploadField({ lessonId, onUploaded }: ImageUploadFieldProps) {
  const { status, error, image, upload } = useImageUpload()
  const [file, setFile] = useState<File | null>(null)
  const [alt, setAlt] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const id = useId()
  const fileId = `${id}-file`
  const fileHelpId = `${id}-file-help`
  const fileErrorId = `${id}-file-error`
  const altId = `${id}-alt`
  const altHelpId = `${id}-alt-help`
  const altErrorId = `${id}-alt-error`

  // Local preview of the chosen file, before any upload: a temporary
  // blob: address that holds the file in memory until it is released.
  const previewRef = useRef<string | null>(null)

  function replacePreview(next: string | null) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    previewRef.current = next
    setPreviewUrl(next)
  }

  // release the last preview when the component disappears
  useEffect(
    () => () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    },
    [],
  )

  function handleFileChange(chosen: File | null) {
    const fileError = chosen ? validateImageFile(chosen) : null
    setFile(chosen)
    setFieldErrors((errors) => ({ ...errors, file: fileError ?? undefined }))
    replacePreview(chosen && !fileError ? URL.createObjectURL(chosen) : null)
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedAlt = alt.trim()
    const errors: FieldErrors = {
      file: file ? (validateImageFile(file) ?? undefined) : 'Choisissez une image.',
      alt: !trimmedAlt
        ? 'Le texte alternatif est obligatoire.'
        : trimmedAlt.length > MAX_ALT_LENGTH
          ? 'Le texte alternatif ne doit pas dépasser 255 caractères.'
          : undefined,
    }
    setFieldErrors(errors)
    if (errors.file || errors.alt || !file) return

    const uploaded = await upload(file, trimmedAlt, lessonId)
    if (uploaded) onUploaded?.(uploaded)
  }

  const isUploading = status === 'uploading'

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(event)}
      className="flex w-full flex-col gap-[22px]"
    >
      <div className="flex flex-col gap-2.5 text-left">
        <label htmlFor={fileId} className="font-medium">
          Image
        </label>
        <p id={fileHelpId} className="text-sm text-ink-muted">
          PNG, JPG ou WebP, 5 Mo maximum.
        </p>
        <input
          id={fileId}
          type="file"
          accept={IMAGE_INPUT_ACCEPT}
          disabled={isUploading}
          onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
          aria-invalid={Boolean(fieldErrors.file)}
          aria-describedby={
            fieldErrors.file ? `${fileHelpId} ${fileErrorId}` : fileHelpId
          }
          className="text-base file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-full file:border-0 file:bg-surface-subtle file:px-4 file:font-medium file:text-brand"
        />
        {fieldErrors.file && (
          <p id={fileErrorId} className="text-sm text-danger">
            {fieldErrors.file}
          </p>
        )}
        {previewUrl && (
          // the preview repeats the chosen file: decorative for a screen reader
          <img
            src={previewUrl}
            alt=""
            className="max-h-60 w-fit rounded-[14px] object-contain"
          />
        )}
      </div>

      <div className="flex flex-col gap-2.5 text-left">
        <label htmlFor={altId} className="font-medium">
          Texte alternatif
        </label>
        <p id={altHelpId} className="text-sm text-ink-muted">
          Décrivez ce que montre l'image, pour les personnes qui ne la voient
          pas.
        </p>
        <input
          id={altId}
          type="text"
          value={alt}
          maxLength={MAX_ALT_LENGTH}
          disabled={isUploading}
          onChange={(event) => setAlt(event.target.value)}
          aria-invalid={Boolean(fieldErrors.alt)}
          aria-describedby={
            fieldErrors.alt ? `${altHelpId} ${altErrorId}` : altHelpId
          }
          className={`${FIELD_CLASSES} ${fieldBorder(Boolean(fieldErrors.alt))}`}
        />
        {fieldErrors.alt && (
          <p id={altErrorId} className="text-sm text-danger">
            {fieldErrors.alt}
          </p>
        )}
      </div>

      <Primary_Button type="submit" status={isUploading ? 'pending' : 'default'}>
        Envoyer l'image
      </Primary_Button>

      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}

      {status === 'success' && image && (
        <figure className="flex flex-col gap-2 rounded-[14px] bg-surface-subtle p-4">
          <p role="status" className="text-sm text-ink-muted">
            Image enregistrée.
          </p>
          {/* served by the API, which redirects to the private bucket */}
          <img
            src={imageUrl(image.id)}
            alt={image.alt}
            className="max-h-60 w-fit rounded-[14px] object-contain"
          />
        </figure>
      )}
    </form>
  )
}
