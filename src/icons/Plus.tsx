import type { SVGProps } from 'react'

// Les dimensions sont fixées par le composant : on les retire des props acceptées
type PlusProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'>

export function Plus(props: PlusProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
      width={16}
      height={16}
      className={`size-4 shrink-0 ${props.className ?? ''}`}
    >
      {/* Trait vertical (M12 5v14) puis trait horizontal (M5 12h14),
          qui se croisent au centre de la grille 24x24 */}
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
