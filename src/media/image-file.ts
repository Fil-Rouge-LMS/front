// Same rules as the API (rule 5). Checked here first to answer at once,
// without a request; the API checks them again, since a browser can be
// bypassed.
export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp']
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024

// Value of the `accept` attribute of the file input: the file picker only
// shows these formats.
export const IMAGE_INPUT_ACCEPT = ACCEPTED_IMAGE_TYPES.join(',')

// Returns the message to show, or null when the file is valid.
export function validateImageFile(file: { type: string; size: number }) {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return 'Format non accepté : PNG, JPG ou WebP uniquement.'
  }
  if (file.size === 0) {
    return 'Le fichier est vide.'
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return "L'image ne doit pas dépasser 5 Mo."
  }
  return null
}

// Address to use as <img src>: the API redirects to the private bucket.
// Only the id is stored in the content, never this address.
export function imageUrl(imageId: string): string {
  return `${import.meta.env.VITE_API_URL ?? ''}/api/media/images/${imageId}`
}
