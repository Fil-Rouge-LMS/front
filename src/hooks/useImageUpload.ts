import { useState } from 'react'
import {
  uploadImage,
  type UploadedImage,
  type UploadImageResult,
} from '../api/media.api'

export type ImageUploadStatus = 'idle' | 'uploading' | 'success' | 'error'

const UPLOAD_ERRORS: Record<
  Exclude<UploadImageResult['status'], 'success' | 'invalid'>,
  string
> = {
  forbidden: "Vous n'avez pas le droit d'ajouter cette image.",
  'upload-failed': "L'envoi de l'image a échoué. Réessayez.",
  unavailable: "Impossible d'enregistrer l'image pour le moment. Réessayez plus tard.",
}

export function useImageUpload() {
  const [status, setStatus] = useState<ImageUploadStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [image, setImage] = useState<UploadedImage | null>(null)

  async function upload(file: File, alt: string, lessonId?: string) {
    setStatus('uploading')
    setError(null)

    const result = await uploadImage(file, alt, lessonId)
    if (result.status === 'success') {
      setImage(result.image)
      setStatus('success')
      return result.image
    }

    setError(
      result.status === 'invalid' ? result.message : UPLOAD_ERRORS[result.status],
    )
    setStatus('error')
    return null
  }

  return { status, error, image, upload }
}
