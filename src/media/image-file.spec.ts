import { describe, expect, it } from 'vitest'
import { MAX_IMAGE_SIZE, imageUrl, validateImageFile } from './image-file'

describe('validateImageFile', () => {
  it.each(['image/png', 'image/jpeg', 'image/webp'])('accepts %s', (type) => {
    expect(validateImageFile({ type, size: 1000 })).toBeNull()
  })

  it('accepts exactly 5 MB', () => {
    expect(
      validateImageFile({ type: 'image/png', size: MAX_IMAGE_SIZE }),
    ).toBeNull()
  })

  it.each(['image/svg+xml', 'image/gif', 'application/pdf', ''])(
    'refuses the type %j',
    (type) => {
      expect(validateImageFile({ type, size: 1000 })).toBe(
        'Format non accepté : PNG, JPG ou WebP uniquement.',
      )
    },
  )

  it('refuses an empty file', () => {
    expect(validateImageFile({ type: 'image/png', size: 0 })).toBe(
      'Le fichier est vide.',
    )
  })

  it('refuses a file above 5 MB', () => {
    expect(
      validateImageFile({ type: 'image/png', size: MAX_IMAGE_SIZE + 1 }),
    ).toBe("L'image ne doit pas dépasser 5 Mo.")
  })
})

describe('imageUrl', () => {
  it('points to the display route of the API', () => {
    expect(imageUrl('10b2c72b')).toMatch(/\/api\/media\/images\/10b2c72b$/)
  })
})
