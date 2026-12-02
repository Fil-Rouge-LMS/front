// 'prompt' shows the Octet `>_` mark instead of a drawn icon.
export type LoginEmblemIcon = 'lock' | 'book' | 'shield' | 'user-plus' | 'prompt'

const ICON_PATHS: Record<Exclude<LoginEmblemIcon, 'prompt'>, string[]> = {
  lock: [
    'M7 10.5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z',
    'M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5',
    'M12 14.5v2',
  ],
  book: [
    'M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z',
    'M13 4h5.5A1.5 1.5 0 0 1 20 5.5v12a1.5 1.5 0 0 1-1.5 1.5H13z',
  ],
  'user-plus': [
    'M10 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
    'M3.5 20c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5',
    'M18.5 8v6M15.5 11h6',
  ],
  shield: ['M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z', 'M9 12l2 2 4-4'],
}

export function LoginEmblem({ icon }: { icon: LoginEmblemIcon }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[136px] w-[220px] items-center justify-center"
    >
      <div className="octet-grid absolute inset-0" />
      <div className="octet-glow absolute size-28 rounded-full" />
      <div className="octet-tile absolute size-[66px] translate-x-[-16px] translate-y-[-11px] -rotate-10 rounded-[20px]" />
      <div className="octet-glass relative flex size-20 translate-x-[9px] translate-y-[5px] items-center justify-center rounded-[22px] text-brand">
        {icon === 'prompt' ? (
          <span className="font-mono text-xl font-semibold tracking-tight">
            &gt;_
          </span>
        ) : (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {ICON_PATHS[icon].map((path) => (
              <path key={path} d={path} />
            ))}
          </svg>
        )}
      </div>
    </div>
  )
}
