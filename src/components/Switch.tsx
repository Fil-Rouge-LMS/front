import { useState, type ButtonHTMLAttributes } from 'react'

export type SwitchProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onChange' | 'role' | 'type' | 'defaultChecked'
> & {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
}

export function Switch({
  checked,
  defaultChecked = false,
  onChange,
  disabled,
  className = '',
  ...props
}: SwitchProps) {
  const [localChecked, setLocalChecked] = useState(defaultChecked)
  const isOn = checked ?? localChecked

  const toggle = () => {
    if (checked === undefined) setLocalChecked(!isOn)
    onChange?.(!isOn)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      disabled={disabled}
      onClick={toggle}
      className={`relative inline-flex h-7 w-[46px] shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${isOn ? 'bg-brand' : 'bg-line-strong'} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`size-6 rounded-full bg-surface shadow-knob transition-transform ${isOn ? 'translate-x-[18px]' : 'translate-x-0'}`}
      />
    </button>
  )
}
