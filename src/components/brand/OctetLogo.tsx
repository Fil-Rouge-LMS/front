export function OctetLogo() {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden="true" className="relative block size-[34px] flex-none">
        <span className="octet-tile absolute top-px left-0 size-6 -rotate-12 rounded-lg" />
        <span className="octet-glass font-mono absolute right-0 bottom-0 flex size-[27px] items-center justify-center rounded-lg text-xs font-bold tracking-tighter text-brand">
          &gt;_
        </span>
      </span>
      <span className="text-[19px] font-semibold tracking-tight">Octet</span>
    </span>
  )
}
