import { describe, expect, it } from 'vitest'
import { loginPathForRoles, roleLabel } from './roles'

describe('loginPathForRoles', () => {
  it.each([
    [['STUDENT'], '/connexion'],
    [['TEACHER'], '/formateurs'],
    [['ADMIN'], '/admin'],
  ] as const)('sends %j to %s', (roles, path) => {
    expect(loginPathForRoles([...roles])).toBe(path)
  })

  it('uses the most privileged role when there are several', () => {
    expect(loginPathForRoles(['TEACHER', 'ADMIN'])).toBe('/admin')
  })

  it('falls back to the student login without any role', () => {
    expect(loginPathForRoles([])).toBe('/connexion')
  })
})

describe('roleLabel', () => {
  it('returns the French label', () => {
    expect(roleLabel('TEACHER')).toBe('Formateur')
  })
})
