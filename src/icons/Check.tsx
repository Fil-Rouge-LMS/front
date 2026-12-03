import type { SVGProps } from 'react'

/*
 * The four checkmark variations:
 * - default: green checkmark only (16px)
 * - checkbox: blue checkmark inside a rounded square, like a checked box (16px)
 * - circle: white checkmark inside a solid green circle (28px)
 * - tile: green checkmark inside a pale green square (40px)
*/
export type CheckStatus = 'default' | 'checkbox' | 'circle' | 'tile'

type CheckProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'children'> & {
  status?: CheckStatus
}

const ICON_STYLES: Record<CheckStatus, { size: number; sizeClass: string; strokeWidth: number }> = {
  default: { size: 16, sizeClass: 'size-4', strokeWidth: 2.4 },
  checkbox: { size: 16, sizeClass: 'size-4', strokeWidth: 1.9 },
  circle: { size: 14, sizeClass: 'size-3.5', strokeWidth: 2.6 },
  tile: { size: 18, sizeClass: 'size-[18px]', strokeWidth: 2.2 },
}

const ICON_COLORS: Record<CheckStatus, string> = {
  default: 'text-success', // #0B6B44
  checkbox: 'text-brand', // #1F1C8C
  circle: '',
  tile: '',
}

const CONTAINER_CLASSES: Record<'circle' | 'tile', string> = {
  circle: 'size-7 rounded-full bg-success text-on-brand', // 28px, circle, green background, white check mark
  tile: 'size-10 rounded-md bg-success-soft text-success', // 40px, 12px rounded corners, pale green background, green checkmark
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
      /* Without a container, the received `className` is applied directly to the `<svg>` */
      className={`${sizeClass} shrink-0 ${ICON_COLORS[status]} ${hasContainer ? '' : (className ?? '')}`}
    >
      {status === 'checkbox' ? (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 11l2 2 4-4" />
        </>
      ) : (
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      )}
    </svg>
  )

  if (status !== 'circle' && status !== 'tile') return icon

  return (
    <span
      aria-hidden="true"
      className={`flex flex-none items-center justify-center ${CONTAINER_CLASSES[status]} ${className ?? ''}`}
    >
      {icon}
    </span>
  )
}
