import axios, { isAxiosError } from 'axios'
import { apiClient } from './client'

export type UploadedImage = {
  id: string
  key: string
  alt: string
  lessonId: string | null
  uploadedAt: string
}

export type UploadImageResult =
  | { status: 'success'; image: UploadedImage }
  // refused by the API: the message comes from it, already in French
  | { status: 'invalid'; message: string }
  | { status: 'forbidden' }
  // the bucket refused or did not receive the file
  | { status: 'upload-failed' }
  | { status: 'unavailable' }

type UploadUrl = { uploadUrl: string; key: string; expiresIn: number }

// First message of a JSend "fail" body: { status: 'fail', data: { field: msg } }
function failMessage(error: unknown): string | undefined {
  if (!isAxiosError(error)) return undefined
  const data: unknown = error.response?.data?.data
  if (typeof data !== 'object' || data === null) return undefined
  const first = Object.values(data)[0]
  return typeof first === 'string' ? first : undefined
}

function apiFailure(error: unknown): UploadImageResult {
  const status = isAxiosError(error) ? error.response?.status : undefined
  if (status === 403) return { status: 'forbidden' }
  const message = failMessage(error)
  if (status && status >= 400 && status < 500 && message) {
    return { status: 'invalid', message }
  }
  return { status: 'unavailable' }
}

// The three steps of an upload (see .doc/guide-stockage-images.md):
// 1. the API signs an upload URL for this type and this size;
// 2. the browser sends the file directly to the bucket;
// 3. the API records the image and returns its id.
export async function uploadImage(
  file: File,
  alt: string,
  lessonId?: string,
): Promise<UploadImageResult> {
  let signed: UploadUrl
  try {
    const { data } = await apiClient.post<{ data: UploadUrl }>(
      '/media/upload-url',
      { contentType: file.type, size: file.size },
    )
    signed = data.data
  } catch (error) {
    return apiFailure(error)
  }

  try {
    // Plain axios, not apiClient: the request goes to the bucket, not to the
    // API, and must not carry the session cookie. The type must be the one
    // that was signed; the browser sets the size itself.
    await axios.put(signed.uploadUrl, file, {
      headers: { 'Content-Type': file.type },
    })
  } catch {
    return { status: 'upload-failed' }
  }

  try {
    const { data } = await apiClient.post<{ data: UploadedImage }>(
      '/media/images',
      { key: signed.key, alt, lessonId },
    )
    return { status: 'success', image: data.data }
  } catch (error) {
    return apiFailure(error)
  }
}
