import { useState } from 'react'

type PaginationProps = {
  // Nombre total d'éléments
  totalItems: number
  // Nombre d'éléments par page
  pageSize: number
  // Mode contrôlé : page en cours
  page?: number
  // Mode libre : page de départ
  defaultPage?: number
  onPageChange?: (page: number) => void
  // Nom des éléments dans le texte de gauche
  itemLabel?: string
  className?: string
}

function getPageList(current: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1)

  const start = Math.max(2, current - 1)
  const end = Math.min(totalPages - 1, current + 1)
  const pages: (number | 'ellipsis')[] = [1]

  if (start > 2) pages.push('ellipsis')
  for (let page = start; page <= end; page++) pages.push(page)
  if (end < totalPages - 1) pages.push('ellipsis')
  pages.push(totalPages)

  return pages
}

export function Pagination({
  totalItems,
  pageSize,
  page,
  defaultPage = 1,
  onPageChange,
  itemLabel = 'éléments',
  className = '',
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const [localPage, setLocalPage] = useState(defaultPage)
  const currentPage = Math.min(Math.max(1, page ?? localPage), totalPages)

  const goTo = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return
    if (page === undefined) setLocalPage(newPage)
    onPageChange?.(newPage)
  }

  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const lastItem = Math.min(currentPage * pageSize, totalItems)
  const summary =
    totalItems === 0
      ? `0 ${itemLabel}`
      : `${firstItem}–${lastItem} sur ${totalItems} ${itemLabel}`

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <p className="text-body text-ink-subtle">{summary}</p>

      {/* Pas de numéros de page s'il n'y a qu'une seule page */}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1">
          {getPageList(currentPage, totalPages).map((item, index) =>
            item === 'ellipsis' ? (
              <span
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="inline-flex size-9 items-center justify-center text-body text-ink-subtle"
              >
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === currentPage ? 'page' : undefined}
                onClick={() => goTo(item)}
                className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-body font-semibold tabular-nums transition-colors outline-none focus-visible:shadow-focus-ring ${
                  item === currentPage
                    ? 'bg-brand text-on-brand'
                    : 'text-ink-muted hover:bg-surface-subtle'
                }`}
              >
                {item}
              </button>
            ),
          )}
        </nav>
      )}
    </div>
  )
}
