import { AxiosError, type AxiosResponse } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  fetchCurrentUser,
  isSessionLostError,
  signIn,
  signOut,
  signUp,
} from './auth.api'
import { apiClient } from './client'

vi.mock('./client', () => ({
  apiClient: { get: vi.fn(), post: vi.fn() },
}))

const get = vi.mocked(apiClient.get)
const post = vi.mocked(apiClient.post)

function httpError(status: number, url = '/users/me'): AxiosError {
  return new AxiosError(
    'failed',
    undefined,
    { url } as AxiosError['config'],
    undefined,
    { status } as AxiosResponse,
  )
}

describe('auth api', () => {
  beforeEach(() => {
    get.mockReset()
    post.mockReset()
  })

  describe('signIn', () => {
    it('posts the credentials and reports a success', async () => {
      post.mockResolvedValue({})

      await expect(signIn('ada@example.com', 'secret')).resolves.toBe('success')
      expect(post).toHaveBeenCalledWith('/auth/sign-in/email', {
        email: 'ada@example.com',
        password: 'secret',
      })
    })

    it.each([
      [401, 'invalid-credentials'],
      [400, 'invalid-credentials'],
      [429, 'too-many-requests'],
      [500, 'unavailable'],
    ])('maps the status %i to %s', async (status, result) => {
      post.mockRejectedValue(httpError(status))

      await expect(signIn('ada@example.com', 'secret')).resolves.toBe(result)
    })

    it('reports a network failure as unavailable', async () => {
      post.mockRejectedValue(new AxiosError('Network Error'))

      await expect(signIn('ada@example.com', 'secret')).resolves.toBe(
        'unavailable',
      )
    })
  })

  describe('signUp', () => {
    const call = () => signUp('Ada', 'Lovelace', 'ada@example.com', 'Password1')

    it('posts only the account fields and reports a success', async () => {
      post.mockResolvedValue({})

      await expect(call()).resolves.toBe('success')
      expect(post).toHaveBeenCalledWith('/auth/sign-up/email', {
        name: 'Ada Lovelace',
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.com',
        password: 'Password1',
      })
    })

    it.each([
      [422, 'email-taken'],
      [400, 'invalid'],
      [429, 'too-many-requests'],
      [500, 'unavailable'],
    ])('maps the status %i to %s', async (status, result) => {
      post.mockRejectedValue(httpError(status))

      await expect(call()).resolves.toBe(result)
    })
  })

  describe('fetchCurrentUser', () => {
    it('unwraps the JSend response', async () => {
      const user = { id: 'u1', roles: ['STUDENT'] }
      get.mockResolvedValue({ data: { status: 'success', data: user } })

      await expect(fetchCurrentUser()).resolves.toEqual(user)
      expect(get).toHaveBeenCalledWith('/users/me')
    })

    it('returns null when nobody is signed in', async () => {
      get.mockRejectedValue(httpError(401))

      await expect(fetchCurrentUser()).resolves.toBeNull()
    })

    it('throws on any other failure', async () => {
      get.mockRejectedValue(httpError(500))

      await expect(fetchCurrentUser()).rejects.toThrow()
    })
  })

  describe('isSessionLostError', () => {
    it('is true for a 401 on an application route', () => {
      expect(isSessionLostError(httpError(401, '/catalogue'))).toBe(true)
    })

    it.each([
      ['a 401 on a Better Auth route', httpError(401, '/auth/sign-in/email')],
      ['a 403', httpError(403)],
      ['a network failure', new AxiosError('Network Error')],
      ['another error', new Error('boom')],
    ])('is false for %s', (_label, error) => {
      expect(isSessionLostError(error)).toBe(false)
    })
  })

  it('signOut posts to the sign-out route', async () => {
    post.mockResolvedValue({})

    await signOut()

    expect(post).toHaveBeenCalledWith('/auth/sign-out', {})
  })
})
