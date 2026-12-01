import { describe, expect, it } from 'vitest'
import { validateRegistration } from './validate-registration'

const complete = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  password: 'Password1',
}

describe('validateRegistration', () => {
  it('accepts a complete form', () => {
    expect(validateRegistration(complete)).toEqual({})
  })

  it('reports every invalid field at once', () => {
    expect(
      validateRegistration({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
      }),
    ).toEqual({
      firstName: 'Renseignez votre prénom.',
      lastName: 'Renseignez votre nom.',
      email: 'Saisissez une adresse e-mail valide.',
      password: 'Choisissez un mot de passe de 8 caractères minimum.',
    })
  })

  it.each([
    ['firstName', '   '],
    ['lastName', '   '],
    ['email', 'ada@'],
  ])('refuses %s set to %j', (field, value) => {
    const errors = validateRegistration({ ...complete, [field]: value })

    expect(Object.keys(errors)).toEqual([field])
  })

  it('refuses a password shorter than 8 characters', () => {
    expect(
      validateRegistration({ ...complete, password: '1234567' }).password,
    ).toContain('8 caractères minimum')
  })

  it('refuses a password above the API limit', () => {
    expect(
      validateRegistration({ ...complete, password: 'a'.repeat(129) }).password,
    ).toContain('128')
  })

  it.each([8, 128])('accepts a password of %i characters', (length) => {
    expect(
      validateRegistration({ ...complete, password: 'a'.repeat(length) }),
    ).toEqual({})
  })
})
