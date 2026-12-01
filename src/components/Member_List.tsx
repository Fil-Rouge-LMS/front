import { Member_Row, type Member } from './Member_Row'
import type { ActionMenuItem } from './Action_Menu'

type MemberListProps = {
  // Membres à afficher : un élément du tableau = une ligne
  members: Member[]
  // Actions du menu « ⋯ » de chaque ligne, calculées pour chaque membre (facultatif)
  getActions?: (member: Member) => ActionMenuItem[]
  className?: string
}

// Liste de membres, une ligne par personne
export function Member_List({ members, getActions, className = '' }: MemberListProps) {
  return (
    <ul className={`flex flex-col ${className}`}>
      {members.map((member) => (
        <Member_Row key={member.id} member={member} actions={getActions?.(member)} />
      ))}
    </ul>
  )
}
