import type { SVGProps } from 'react'

export type ChevronStatus = 'left' | 'right' | 'up' | 'down'

type ChevronProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & {
  status?: ChevronStatus
}

// Un tracé par direction : la pointe du chevron indique le côté demandé
const PATHS: Record<ChevronStatus, string> = {
  // Pointe vers la gauche
  left: 'M15 6l-6 6 6 6',
  // Pointe vers la droite (symétrique de "left")
  right: 'M9 6l6 6-6 6',
  // Pointe vers le haut (symétrique de "down")
  up: 'M6 15l6-6 6 6',
  // Pointe vers le bas : tracé de la capture d'écran
  down: 'M6 9l6 6 6-6',
}

export function Chevron({ status = 'down', ...props }: ChevronProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
      width={18}
      height={18}
      className={`size-[18px] shrink-0 ${props.className ?? ''}`}
    >
      <path d={PATHS[status]} />
    </svg>
  )
}
