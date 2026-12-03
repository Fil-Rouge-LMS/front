import type { SVGProps } from 'react'

type CloseProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'>

export function Close(props: CloseProps) {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}
