import { useId, useState } from 'react'
import type { ProgramModule } from '../api/course-program.api'
import Chevron from '../icon/Chevron'

type TeacherModuleCardProps = {
  module: ProgramModule
  // Number shown in the circle (1, 2, 3...)
  number: number
  isOpen: boolean
  onToggle: () => void
  // Creates a lesson with this title; resolves to true when it was created
  onAddLesson: (title: string) => Promise<boolean>
  onEditLesson: (lessonId: string) => void
  onDelete: () => void
}

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

// A module of the course, in an accordion: its lessons, a field to add one,
// and the deletion of the module
export function Teacher_Module_Card({
  module,
  number,
  isOpen,
  onToggle,
  onAddLesson,
  onEditLesson,
  onDelete,
}: TeacherModuleCardProps) {
  const panelId = useId()
  const fieldId = useId()
  const [newLesson, setNewLesson] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  const lessonCount = module.lessons.length
  const hasNewLesson = newLesson.trim().length > 0

  const addLesson = async () => {
    if (!hasNewLesson || isAdding) return
    setIsAdding(true)
    const isCreated = await onAddLesson(newLesson.trim())
    setIsAdding(false)
    if (isCreated) setNewLesson('')
  }

  // First click asks for confirmation, second click deletes
  const remove = () => {
    if (!isConfirmingDelete) {
      setIsConfirmingDelete(true)
      return
    }
    setIsConfirmingDelete(false)
    onDelete()
  }

  return (
    <div
      className={`rounded-xl border bg-surface transition ${
        isOpen ? 'border-brand-soft-line shadow-[0_10px_30px_rgba(31,28,140,0.07)]' : 'border-line'
      }`}
    >
      <button
        type="button"
        onClick={() => {
          setIsConfirmingDelete(false)
          onToggle()
        }}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3.5 text-left outline-none focus-visible:shadow-focus-ring"
      >
        <span className="flex size-6.5 flex-none items-center justify-center rounded-full bg-surface-subtle font-mono text-label text-ink-muted">
          {number}
        </span>
        <span className="flex min-w-0 flex-1 flex-col leading-snug">
          <span className="font-medium">{module.title}</span>
          <span className="text-body-sm text-ink-subtle">
            {lessonCount ? plural(lessonCount, 'leçon') : 'Aucune leçon'}
          </span>
        </span>
        <Chevron
          width={16}
          height={16}
          className={`flex-none text-ink-disabled transition-transform ${isOpen ? 'rotate-90' : ''}`}
        />
      </button>

      {isOpen && (
        <div id={panelId} className="flex animate-fade flex-col pr-4 pb-3.5 pl-14">
          <ul>
            {module.lessons.map((lesson) => (
              <li
                key={lesson.id}
                className="flex min-h-10.5 items-center gap-2.5 border-t border-line"
              >
                <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
                <button
                  type="button"
                  onClick={() => onEditLesson(lesson.id)}
                  aria-label={`Modifier la leçon ${lesson.title}`}
                  className="min-h-9 cursor-pointer px-1 text-body-sm font-medium text-brand transition-colors outline-none hover:text-brand-hover focus-visible:shadow-focus-ring"
                >
                  Modifier
                </button>
              </li>
            ))}
          </ul>

          {/* New lesson: created with its title, written afterwards in the modal */}
          <form
            onSubmit={(event) => {
              event.preventDefault()
              void addLesson()
            }}
            className="flex min-h-11 items-center gap-2.5 border-t border-line"
          >
            <span className="flex text-brand">
              <PlusIcon />
            </span>
            <label htmlFor={fieldId} className="sr-only">
              Nouvelle leçon
            </label>
            <input
              id={fieldId}
              type="text"
              value={newLesson}
              onChange={(event) => setNewLesson(event.target.value)}
              placeholder={lessonCount ? 'Ajouter une leçon' : 'Nom de la première leçon'}
              className="h-10 min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-ink-subtle"
            />
            {hasNewLesson && (
              <button
                type="submit"
                disabled={isAdding}
                className="min-h-8 animate-fade cursor-pointer rounded-full bg-brand px-3.5 text-body-sm font-semibold text-on-brand transition-colors outline-none hover:bg-brand-hover focus-visible:shadow-focus-ring disabled:cursor-not-allowed"
              >
                Ajouter
              </button>
            )}
          </form>

          <button
            type="button"
            onClick={remove}
            className={`mt-1.5 min-h-8.5 cursor-pointer self-end text-body-sm font-medium transition-colors outline-none focus-visible:shadow-focus-ring ${
              isConfirmingDelete ? 'text-danger' : 'text-ink-subtle hover:text-ink-muted'
            }`}
          >
            {isConfirmingDelete ? 'Confirmer la suppression' : 'Supprimer le module'}
          </button>
        </div>
      )}
    </div>
  )
}
