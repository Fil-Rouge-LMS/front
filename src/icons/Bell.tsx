import type { SVGProps } from 'react'

export type BellStatus = 'default' | 'notification'

type BellProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & {
  status?: BellStatus
}

export function Bell({ status = 'default', ...props }: BellProps) {
  const hasNotification = status === 'notification'

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
      width={18}
      height={18}
      className={`size-[18px] shrink-0 overflow-visible ${props.className ?? ''}`}
    >
      {/* Corps de la cloche */}
      <path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" />
      {/* Battant de la cloche */}
      <path d="M10 20a2 2 0 0 0 4 0" />

      {/* La pastille de notification dépasse légèrement du cadre de l'icône : 
          c'est pourquoi le <svg> a la classe overflow-visible. */}
      {hasNotification && (
        <circle
          cx="18.67"
          cy="2.67"
          r="6.67"
          strokeWidth={2.67}
          /* la bordure de la pastille est blanche. 
          Si la cloche est posée sur un fond coloré
          remplacer stroke-surface par la variable de ce fond. */
          className="fill-brand stroke-surface"
        />
      )}
    </svg>
  )
}
