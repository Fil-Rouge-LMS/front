export type Role = 'ADMIN' | 'TEACHER' | 'STUDENT'

export const LOGIN_PATHS: Record<Role, string> = {
  STUDENT: '/connexion',
  TEACHER: '/formateurs',
  ADMIN: '/admin',
}

const ROLE_LABELS: Record<Role, string> = {
  STUDENT: 'Apprenant',
  TEACHER: 'Formateur',
  ADMIN: 'Administrateur',
}

// When a user holds several roles, the most privileged one decides.
const ROLES_BY_PRIORITY: Role[] = ['ADMIN', 'TEACHER', 'STUDENT']

export function loginPathForRoles(roles: Role[]): string {
  const role = ROLES_BY_PRIORITY.find((candidate) => roles.includes(candidate))
  return role ? LOGIN_PATHS[role] : LOGIN_PATHS.STUDENT
}

export function roleLabel(role: Role): string {
  return ROLE_LABELS[role]
}
