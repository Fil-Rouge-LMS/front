import type { HTMLAttributes } from 'react'

export type ProgressBarThickness = 'thin' | 'thick'

type ProgressBarProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  // Progress percentage
  value: number
  thickness?: ProgressBarThickness
}

const THICKNESS_CLASSES: Record<ProgressBarThickness, string> = {
  thin: 'h-1',
  thick: 'h-2',
}

// Blue progress bar --> turns green at 100%
export function Progress_Bar({
  value,
  thickness = 'thin',
  className = '',
  ...props
}: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, value))
  const isComplete = percent === 100

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      className={`w-full overflow-hidden rounded-full bg-line ${THICKNESS_CLASSES[thickness]} ${className}`}
      {...props}
    >
      <div
        className={`h-full rounded-full transition-[width,background-color] duration-300 ${isComplete ? 'bg-success-dot' : 'bg-brand'}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
