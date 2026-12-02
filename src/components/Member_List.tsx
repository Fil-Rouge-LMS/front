import { Member_Row, type Member } from './Member_Row'
import type { ActionMenuItem } from './Action_Menu'

type MemberListProps = {
  // Members to display: one array item = one row
  members: Member[]
  // Actions for each row's "⋯" menu, computed per member
  getActions?: (member: Member) => ActionMenuItem[]
  className?: string
}

// List of members, one row per person
export function Member_List({ members, getActions, className = '' }: MemberListProps) {
  return (
    <ul className={`flex flex-col ${className}`}>
      {members.map((member) => (
        <Member_Row key={member.id} member={member} actions={getActions?.(member)} />
      ))}
    </ul>
  )
}
