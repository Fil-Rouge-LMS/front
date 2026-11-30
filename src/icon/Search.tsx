import type { SVGProps } from 'react'

// Les dimensions sont fixées à 18px : on empêche de les surcharger via les props
type SearchProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'>

export function Search(props: SearchProps) {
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
      {/* Verre de la loupe */}
      <circle cx="11" cy="11" r="8" />

      {/* Manche de la loupe, orienté vers le bas à droite */}
      <path d="m21 21-4.34-4.34" />
    </svg>
  )
}
