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
      className={`size-[18px] shrink-0 ${props.className ?? ''}`}
    >
      {/* Battant de la cloche */}
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />

      {hasNotification ? (
        <>
          <path d="M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673 9 9 0 0 1-.585-.665" />
          <circle cx="18" cy="8" r="3" className="fill-brand stroke-brand" />
        </>
      ) : (
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
      )}
    </svg>
  )
}
