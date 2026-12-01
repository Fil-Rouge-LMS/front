export const FIELD_CLASSES =
  'h-[52px] w-full min-w-0 rounded-[14px] border bg-surface-subtle px-4 text-base text-ink placeholder:text-ink-muted focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(31,28,140,0.10)] focus:outline-none disabled:opacity-60'

export function fieldBorder(hasError: boolean) {
  return hasError ? 'border-danger' : 'border-transparent'
}
