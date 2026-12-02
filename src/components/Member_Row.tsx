import { Avatar } from './Avatar'
import { Status, type StatusType } from './Status'
import { Action_Menu, type ActionMenuItem } from './Action_Menu'

export type Member = {
  id: string
  name: string
  email: string
  // Role shown after the email
  role: string
  status: StatusType
}

type MemberRowProps = {
  member: Member
  // Actions for the "⋯" menu (without actions, no menu)
  actions?: ActionMenuItem[]
}

// List row: avatar, name, email · role, status and actions menu
export function Member_Row({ member, actions }: MemberRowProps) {
  return (
    <li className="flex items-center gap-4 border-b border-line py-4">
      <Avatar name={member.name} size="sm" />

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-body-strong text-ink">{member.name}</span>
        <span className="truncate text-body-sm text-ink-subtle">
          {member.email} · {member.role}
        </span>
      </div>

      <Status status={member.status} />

      {actions && (
        <Action_Menu aria-label={`Actions pour ${member.name}`} items={actions} />
      )}
    </li>
  )
}
