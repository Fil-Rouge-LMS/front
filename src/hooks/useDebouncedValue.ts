import { useEffect, useState } from 'react'

// Returns the value once it has stopped changing for `delay` ms. Used for the
// search field, so that the API is called when the user stops typing rather
// than on every key.
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay)
    // a new value before the end of the delay cancels the previous timer
    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
