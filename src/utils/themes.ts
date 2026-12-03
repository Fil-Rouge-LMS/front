// Course themes, as sent by the API
export type Theme = 'COMPUTER_BASICS' | 'PROGRAMMING_BASICS' | 'INTERNET_BASICS'

// Display name for each theme
export const THEME_LABELS: Record<Theme, string> = {
  COMPUTER_BASICS: 'Bases de l’informatique',
  PROGRAMMING_BASICS: 'Bases de la programmation',
  INTERNET_BASICS: 'Bases d’Internet',
}
