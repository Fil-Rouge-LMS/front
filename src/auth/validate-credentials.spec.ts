import { describe, expect, it } from 'vitest'
import { validateCredentials } from './validate-credentials'

describe('validateCredentials', () => {
  it('accepts a valid email and a password', () => {
    expect(validateCredentials(' ada@example.com ', 'secret')).toEqual({})
  })

  it.each(['', 'ada', 'ada@example', 'ada example@test.fr'])(
    'refuses the email %j',
    (email) => {
      expect(validateCredentials(email, 'secret').email).toBeDefined()
    },
  )

  it('refuses an empty password', () => {
    expect(validateCredentials('ada@example.com', '').password).toBeDefined()
  })

  it('does not trim the password', () => {
    expect(validateCredentials('ada@example.com', ' ')).toEqual({})
  })
})
