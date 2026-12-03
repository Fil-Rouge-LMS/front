import { useEffect, useState } from 'react'
import type { JSONContent } from '@tiptap/react'
import {
  createLesson,
  deleteLesson,
  fetchLesson,
  updateLesson,
  type Lesson,
} from '../api/lessons.api'
import { useToast } from '../hooks/useToast'
import { Danger_Text_Button } from './Danger_Text_Button'
import { Input } from './Input'
import { Lesson_Editor } from './Lesson_Editor'
import { Modal } from './Modal'
import { Small_Primary_Button } from './Small_Primary_Button'

type LessonModalProps = {
  open: boolean
  onClose: () => void
  // Module the lesson belongs to, its title is shown above the heading
  moduleId: string
  moduleTitle: string
  // Lesson to edit; without it, the modal creates a new lesson
  lessonId?: string
  onSaved?: (lesson: Lesson) => void
  onDeleted?: (lessonId: string) => void
}

// Messages for the failures that do not come with one from the API
const FAILURE_MESSAGES = {
  forbidden: 'Vous ne pouvez gérer que vos propres cours.',
  'not-found': 'Cette leçon n’existe plus.',
  unavailable: 'Le service est indisponible. Réessayez dans quelques instants.',
}

function failureMessage(
  result: { status: 'invalid'; message: string } | { status: keyof typeof FAILURE_MESSAGES },
) {
  return result.status === 'invalid' ? result.message : FAILURE_MESSAGES[result.status]
}

// Modal to write a lesson: title, then the content in the Tiptap editor.
// Creates the lesson, or edits and deletes an existing one.
export function Lesson_Modal({ open, onClose, lessonId, ...props }: LessonModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={props.moduleTitle}
      title={lessonId ? 'Modifier la leçon' : 'Nouvelle leçon'}
    >
      {/* The modal renders its content only while open: the form starts
          again from scratch each time it opens */}
      <Lesson_Form lessonId={lessonId} onClose={onClose} {...props} />
    </Modal>
  )
}

function Lesson_Form({
  moduleId,
  lessonId,
  onClose,
  onSaved,
  onDeleted,
}: Omit<LessonModalProps, 'open' | 'moduleTitle'>) {
  const showToast = useToast()
  const isEditing = lessonId !== undefined

  const [title, setTitle] = useState('')
  const [content, setContent] = useState<JSONContent>()
  // an existing lesson is loaded before the form is shown
  const [isLoading, setIsLoading] = useState(isEditing)
  const [isSaving, setIsSaving] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!lessonId) return
    let isCancelled = false

    void fetchLesson(lessonId).then((result) => {
      if (isCancelled) return
      if (result.status === 'success') {
        setTitle(result.lesson.title)
        setContent(result.lesson.content)
      } else {
        setError(failureMessage(result))
      }
      setIsLoading(false)
    })

    return () => {
      isCancelled = true
    }
  }, [lessonId])

  const hasTitle = title.trim().length > 0
  // as in the mockup, the content appears once the lesson has a title
  const showContent = hasTitle || isEditing

  const save = async () => {
    if (!hasTitle || isSaving) return
    setIsSaving(true)
    setError('')

    const input = { title: title.trim(), content }
    const result = lessonId
      ? await updateLesson(lessonId, input)
      : await createLesson(moduleId, input)

    setIsSaving(false)
    if (result.status !== 'success') {
      setError(failureMessage(result))
      return
    }
    showToast(isEditing ? 'Leçon enregistrée' : 'Leçon ajoutée')
    onSaved?.(result.lesson)
    onClose()
  }

  // First click asks for confirmation, second click deletes
  const remove = async () => {
    if (!lessonId || isSaving) return
    if (!isConfirmingDelete) {
      setIsConfirmingDelete(true)
      return
    }
    setIsSaving(true)
    setError('')

    const result = await deleteLesson(lessonId)

    setIsSaving(false)
    setIsConfirmingDelete(false)
    if (result.status !== 'success') {
      setError(failureMessage(result))
      return
    }
    showToast('Leçon supprimée')
    onDeleted?.(lessonId)
    onClose()
  }

  if (isLoading) {
    return (
      <p role="status" className="py-10 text-center text-body text-ink-muted">
        Chargement de la leçon…
      </p>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
      className="flex flex-col gap-5"
    >
      <Input
        aria-label="Titre de la leçon"
        placeholder="Titre de la leçon"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        autoFocus
      />

      {showContent && (
        <div className="animate-rise">
          <Lesson_Editor content={content} onChange={setContent} />
        </div>
      )}

      {error && (
        <p role="alert" className="text-body-sm text-danger">
          {error}
        </p>
      )}

      <div className="flex items-center gap-4">
        {isEditing && (
          <Danger_Text_Button onClick={() => void remove()}>
            {isConfirmingDelete ? 'Confirmer la suppression' : 'Supprimer'}
          </Danger_Text_Button>
        )}

        <span className="flex-1" />

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer px-1 text-body-sm font-semibold text-ink-subtle transition-colors outline-none hover:text-ink-muted focus-visible:text-ink"
        >
          Annuler
        </button>
        <Small_Primary_Button
          type="submit"
          status={isSaving ? 'pending' : hasTitle ? 'default' : 'disabled'}
        >
          Enregistrer
        </Small_Primary_Button>
      </div>
    </form>
  )
}
