import axios, { AxiosError, type AxiosResponse } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from './client'
import { uploadImage } from './media.api'

vi.mock('./client', () => ({
  apiClient: { post: vi.fn() },
}))
// keep the real isAxiosError; only the request to the bucket is faked
vi.mock('axios', async (importOriginal) => {
  const actual = await importOriginal<typeof import('axios')>()
  return { ...actual, default: { ...actual.default, put: vi.fn() } }
})

const post = vi.mocked(apiClient.post)
const put = vi.mocked(axios.put)

const file = new File([new Uint8Array(1000)], 'clavier.png', {
  type: 'image/png',
})
const signed = {
  uploadUrl: 'https://bucket.example.com/images/abc.png?X-Amz-Signature=x',
  key: 'images/abc.png',
  expiresIn: 300,
}
const image = {
  id: 'image-1',
  key: signed.key,
  alt: 'Un clavier',
  lessonId: null,
  uploadedAt: '2026-12-01T15:00:00.000Z',
}

function httpError(status: number, data?: unknown): AxiosError {
  return new AxiosError('failed', undefined, undefined, undefined, {
    status,
    data,
  } as AxiosResponse)
}

describe('uploadImage', () => {
  beforeEach(() => {
    post.mockReset()
    put.mockReset()
  })

  it('asks for a URL, sends the file to the bucket, then records it', async () => {
    post
      .mockResolvedValueOnce({ data: { data: signed } })
      .mockResolvedValueOnce({ data: { data: image } })
    put.mockResolvedValue({})

    await expect(uploadImage(file, 'Un clavier', 'lesson-1')).resolves.toEqual({
      status: 'success',
      image,
    })
    expect(post).toHaveBeenNthCalledWith(1, '/media/upload-url', {
      contentType: 'image/png',
      size: 1000,
    })
    expect(put).toHaveBeenCalledWith(signed.uploadUrl, file, {
      headers: { 'Content-Type': 'image/png' },
    })
    expect(post).toHaveBeenNthCalledWith(2, '/media/images', {
      key: signed.key,
      alt: 'Un clavier',
      lessonId: 'lesson-1',
    })
  })

  it('passes on the message of a refused request', async () => {
    post.mockRejectedValue(
      httpError(400, {
        status: 'fail',
        data: { size: "L'image ne doit pas dépasser 5 Mo." },
      }),
    )

    await expect(uploadImage(file, 'x')).resolves.toEqual({
      status: 'invalid',
      message: "L'image ne doit pas dépasser 5 Mo.",
    })
    expect(put).not.toHaveBeenCalled()
  })

  it('reports a forbidden upload', async () => {
    post.mockRejectedValue(httpError(403))

    await expect(uploadImage(file, 'x')).resolves.toEqual({
      status: 'forbidden',
    })
  })

  it('stops when the bucket refuses the file, without recording it', async () => {
    post.mockResolvedValueOnce({ data: { data: signed } })
    put.mockRejectedValue(httpError(403))

    await expect(uploadImage(file, 'x')).resolves.toEqual({
      status: 'upload-failed',
    })
    expect(post).toHaveBeenCalledTimes(1)
  })

  it('reports the API as unavailable on a server or network error', async () => {
    post.mockRejectedValue(httpError(500))

    await expect(uploadImage(file, 'x')).resolves.toEqual({
      status: 'unavailable',
    })
  })
})
