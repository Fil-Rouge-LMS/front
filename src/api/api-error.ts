import { isAxiosError } from 'axios'

// First message of a JSend "fail" body: { status: 'fail', data: { field: msg } }
export function failMessage(error: unknown): string | undefined {
  if (!isAxiosError(error)) return undefined
  const data: unknown = error.response?.data?.data
  if (typeof data !== 'object' || data === null) return undefined
  const first = Object.values(data)[0]
  return typeof first === 'string' ? first : undefined
}

export type ApiFailure =
  // refused by the API: the message comes from it, already in French
  | { status: 'invalid'; message: string }
  | { status: 'forbidden' }
  | { status: 'not-found' }
  | { status: 'unavailable' }

export function apiFailure(error: unknown): ApiFailure {
  const status = isAxiosError(error) ? error.response?.status : undefined
  if (status === 403) return { status: 'forbidden' }
  if (status === 404) return { status: 'not-found' }
  const message = failMessage(error)
  // 400 (validation) and 409 (e.g. the last lesson of a published module)
  if (status && status >= 400 && status < 500 && message) {
    return { status: 'invalid', message }
  }
  return { status: 'unavailable' }
}

const FAILURE_MESSAGES: Record<Exclude<ApiFailure['status'], 'invalid'>, string> = {
  forbidden: 'Vous ne pouvez gérer que vos propres cours.',
  'not-found': 'Cet élément n’existe plus. Rechargez la page.',
  unavailable: 'Le service est indisponible. Réessayez dans quelques instants.',
}

// Text shown to the user for a failure
export function failureText(failure: ApiFailure): string {
  return failure.status === 'invalid' ? failure.message : FAILURE_MESSAGES[failure.status]
}
