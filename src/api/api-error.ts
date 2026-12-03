import { isAxiosError } from 'axios'

// First message of a JSend "fail" body: { status: 'fail', data: { field: msg } }
export function failMessage(error: unknown): string | undefined {
  if (!isAxiosError(error)) return undefined
  const data: unknown = error.response?.data?.data
  if (typeof data !== 'object' || data === null) return undefined
  const first = Object.values(data)[0]
  return typeof first === 'string' ? first : undefined
}
