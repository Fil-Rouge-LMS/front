import type { SVGProps } from 'react'

/*
 * Les quatre variantes de la coche :
 * - default  : coche verte seule (16px)
 * - checkbox : coche bleue dans un carré arrondi, comme une case cochée (16px)
 * - circle   : coche blanche dans un rond vert plein (28px)
 * - tile     : coche verte dans un carré vert pâle (40px)
 */
export type CheckStatus = 'default' | 'checkbox' | 'circle' | 'tile'

type CheckProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'children'> & {
  status?: CheckStatus
}

// Taille de la coche (en px), classe Tailwind équivalente et épaisseur du trait selon le statut
const ICON_STYLES: Record<CheckStatus, { size: number; sizeClass: string; strokeWidth: number }> = {
  default: { size: 16, sizeClass: 'size-4', strokeWidth: 2.4 },
  checkbox: { size: 16, sizeClass: 'size-4', strokeWidth: 1.9 },
  circle: { size: 14, sizeClass: 'size-3.5', strokeWidth: 2.6 },
  tile: { size: 18, sizeClass: 'size-[18px]', strokeWidth: 2.2 },
}

// Couleur du trait quand la coche n'a pas de fond (le trait suit currentColor)
const ICON_COLORS: Record<CheckStatus, string> = {
  default: 'text-success', // #0B6B44
  checkbox: 'text-brand', // #1F1C8C
  circle: '', // la couleur vient du conteneur
  tile: '', // la couleur vient du conteneur
}

// Fond, forme et couleur du conteneur pour les statuts qui en ont un
const CONTAINER_CLASSES: Record<'circle' | 'tile', string> = {
  circle: 'size-7 rounded-full bg-success text-on-brand', // 28px, rond, fond vert, coche blanche
  tile: 'size-10 rounded-md bg-success-soft text-success', // 40px, arrondi 12px, fond vert pâle, coche verte
}

export function Check({ status = 'default', className, ...props }: CheckProps) {
  const { size, sizeClass, strokeWidth } = ICON_STYLES[status]
  const hasContainer = status === 'circle' || status === 'tile'

  const icon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
      width={size}
      height={size}
      /* Sans conteneur, la className reçue s'applique directement au <svg> */
      className={`${sizeClass} shrink-0 ${ICON_COLORS[status]} ${hasContainer ? '' : (className ?? '')}`}
    >
      {status === 'checkbox' ? (
        <>
          {/* Cadre de la case */}
          <rect x="4" y="4" width="16" height="16" rx="3" />
          {/* Petite coche au centre de la case */}
          <path d="M9 11l2 2 4-4" />
        </>
      ) : (
        /* Coche simple : petit trait à gauche, grand trait à droite */
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      )}
    </svg>
  )

  // Statuts sans fond : on renvoie la coche seule
  if (status !== 'circle' && status !== 'tile') return icon

  // Statuts avec fond : la coche est centrée dans un conteneur,
  // et la className reçue s'applique au conteneur (utile pour le placer)
  return (
    <span
      aria-hidden="true"
      className={`flex flex-none items-center justify-center ${CONTAINER_CLASSES[status]} ${className ?? ''}`}
    >
      {icon}
    </span>
  )
}
