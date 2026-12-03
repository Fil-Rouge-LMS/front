import { useEffect, useState } from 'react'
import { fetchCatalogue, type CatalogueFilters, type CataloguePage } from '../api/catalogue.api'

type Result = {
  // filters the result was fetched for
  key: string
  page?: CataloguePage
  hasError: boolean
}

// Loads a catalogue page, and loads it again each time a filter changes.
// While the new page loads, the previous one stays displayed.
export function useCatalogue({ search, level, theme, page, limit }: CatalogueFilters) {
  const key = JSON.stringify([search, level, theme, page, limit])
  const [result, setResult] = useState<Result>()

  useEffect(() => {
    let isCancelled = false

    fetchCatalogue({ search, level, theme, page, limit })
      .then((data) => {
        if (!isCancelled) setResult({ key, page: data, hasError: false })
      })
      .catch(() => {
        if (!isCancelled) setResult((previous) => ({ key, page: previous?.page, hasError: true }))
      })

    // an older request that answers late must not replace a newer one
    return () => {
      isCancelled = true
    }
  }, [key, search, level, theme, page, limit])

  return {
    data: result?.page,
    isLoading: result?.key !== key,
    hasError: result?.key === key && result.hasError,
  }
}
