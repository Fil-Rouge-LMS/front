import { Input, type InputProps } from './Input'

type SearchBarProps = Omit<InputProps, 'type' | 'leftSlot' | 'inputSize'>

export function Search_Bar({ className = '', ...props }: SearchBarProps) {
  return (
    <Input
      type="search"
      inputSize="sm"
      className={`[&::-webkit-search-cancel-button]:appearance-none ${className}`}
      {...props}
    />
  )
}
