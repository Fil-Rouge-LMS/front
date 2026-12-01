import { describe, expect, it } from 'vitest'
import {
  DEFAULT_PATH_AFTER_SIGN_IN,
  redirectPathAfterSignIn,
} from './redirect-after-sign-in'

describe('redirectPathAfterSignIn', () => {
  it('returns the page that was asked for, with its query and hash', () => {
    const state = {
      from: { pathname: '/cours/12', search: '?lecon=3', hash: '#quiz' },
    }

    expect(redirectPathAfterSignIn(state)).toBe('/cours/12?lecon=3#quiz')
  })

  it.each([
    ['no state', null],
    ['a state without from', {}],
    ['an external URL', { from: { pathname: '//evil.example' } }],
    ['a relative path', { from: { pathname: 'cours' } }],
    ['a pathname that is not a string', { from: { pathname: 42 } }],
  ])('falls back to the dashboard with %s', (_label, state) => {
    expect(redirectPathAfterSignIn(state)).toBe(DEFAULT_PATH_AFTER_SIGN_IN)
  })
})
