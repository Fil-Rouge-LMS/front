import { useId, useState } from 'react'
import { Link, useParams } from 'react-router'
import { failureText } from '../../api/api-error'
import type { CourseStatus } from '../../api/course-program.api'
import { createLesson } from '../../api/lessons.api'
import { createModule, deleteModule } from '../../api/modules.api'
import { Lesson_Modal } from '../../components/Lesson_Modal'
import { Teacher_Module_Card } from '../../components/Teacher_Module_Card'
import { useCourseProgram } from '../../hooks/useCourseProgram'
import { useToast } from '../../hooks/useToast'
import Chevron from '../../icon/Chevron'
import { LEVEL_LABELS } from '../../utils/levels'

const STATUS: Record<CourseStatus, { label: string; dot: string }> = {
  DRAFT: { label: 'Brouillon', dot: 'bg-ink-disabled' },
  PUBLISHED: { label: 'Publié', dot: 'bg-success-dot' },
  ARCHIVED: { label: 'Archivé', dot: 'bg-warning-dot' },
}

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`

// Lesson open in the modal; without lessonId, a new lesson
type LessonTarget = { moduleId: string; moduleTitle: string; lessonId?: string }

// Teacher view of a course: its modules and lessons, to build its program
export function TeacherCoursePage() {
  const { courseId = '' } = useParams()
  const { program, failure, isLoading, reload } = useCourseProgram(courseId)
  const showToast = useToast()
  const newModuleId = useId()

  const [openModuleId, setOpenModuleId] = useState<string | null>(null)
  const [lessonTarget, setLessonTarget] = useState<LessonTarget | null>(null)
  const [newModule, setNewModule] = useState('')
  const [isAddingModule, setIsAddingModule] = useState(false)

  if (isLoading) {
    return (
      <p role="status" className="p-10 text-center text-body text-ink-muted">
        Chargement du cours…
      </p>
    )
  }
  if (!program) {
    return (
      <p role="alert" className="p-10 text-center text-body text-ink-muted">
        {failure?.status === 'not-found'
          ? 'Ce cours est introuvable.'
          : failureText(failure ?? { status: 'unavailable' })}
      </p>
    )
  }

  const lessonCount = program.modules.reduce((total, module) => total + module.lessons.length, 0)
  const status = STATUS[program.status]

  const addLesson = async (moduleId: string, title: string) => {
    const result = await createLesson(moduleId, { title })
    if (result.status !== 'success') {
      showToast(failureText(result))
      return false
    }
    showToast('Leçon ajoutée')
    reload()
    return true
  }

  const addModule = async () => {
    const title = newModule.trim()
    if (!title || isAddingModule) return
    setIsAddingModule(true)
    const result = await createModule(program.id, title)
    setIsAddingModule(false)
    if (result.status !== 'success') {
      showToast(failureText(result))
      return
    }
    setNewModule('')
    // the new module opens, ready for its first lesson
    setOpenModuleId(result.module.id)
    reload()
  }

  const removeModule = async (moduleId: string) => {
    const result = await deleteModule(moduleId)
    if (result.status !== 'success') {
      showToast(failureText(result))
      return
    }
    showToast('Module supprimé')
    setOpenModuleId(null)
    reload()
  }

  return (
    <div className="mx-auto flex w-full max-w-[760px] animate-fade flex-col gap-7 px-10 pt-10 pb-30">
      <Link
        to="/formateur"
        className="-ml-0.5 flex items-center gap-1 self-start text-body-sm font-medium text-ink-subtle transition-colors outline-none hover:text-ink focus-visible:shadow-focus-ring"
      >
        <Chevron direction="left" width={14} height={14} />
        Mes cours
      </Link>

      <header className="flex flex-col gap-1.5">
        <h1 className="text-display">{program.title}</h1>
        <p className="flex items-center gap-2 text-body-sm text-ink-subtle">
          <span aria-hidden="true" className={`size-2 rounded-full ${status.dot}`} />
          {status.label} · {LEVEL_LABELS[program.level]} · {plural(program.modules.length, 'module')} ·{' '}
          {plural(lessonCount, 'leçon')}
        </p>
      </header>

      <section aria-label="Contenu du cours" className="flex flex-col gap-2.5">
        {program.modules.map((module, index) => (
          <Teacher_Module_Card
            key={module.id}
            module={module}
            number={index + 1}
            isOpen={openModuleId === module.id}
            onToggle={() => setOpenModuleId(openModuleId === module.id ? null : module.id)}
            onAddLesson={(title) => addLesson(module.id, title)}
            onEditLesson={(lessonId) =>
              setLessonTarget({ moduleId: module.id, moduleTitle: module.title, lessonId })
            }
            onDelete={() => void removeModule(module.id)}
          />
        ))}

        {/* New module, added at the end of the course */}
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void addModule()
          }}
          className="flex items-center gap-3 rounded-xl border border-dashed border-line-dashed py-1.5 pr-2 pl-4"
        >
          <span aria-hidden="true" className="flex text-brand">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <label htmlFor={newModuleId} className="sr-only">
            Nouveau module
          </label>
          <input
            id={newModuleId}
            type="text"
            value={newModule}
            onChange={(event) => setNewModule(event.target.value)}
            placeholder={program.modules.length ? 'Ajouter un module' : 'Nom du premier module'}
            className="h-11 min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-ink-subtle"
          />
          {newModule.trim() && (
            <button
              type="submit"
              disabled={isAddingModule}
              className="min-h-9 animate-fade cursor-pointer rounded-full bg-brand px-4 text-body-sm font-semibold text-on-brand transition-colors outline-none hover:bg-brand-hover focus-visible:shadow-focus-ring disabled:cursor-not-allowed"
            >
              Ajouter
            </button>
          )}
        </form>
      </section>

      <Lesson_Modal
        open={lessonTarget !== null}
        onClose={() => setLessonTarget(null)}
        moduleId={lessonTarget?.moduleId ?? ''}
        moduleTitle={lessonTarget?.moduleTitle ?? ''}
        lessonId={lessonTarget?.lessonId}
        onSaved={reload}
        onDeleted={reload}
      />
    </div>
  )
}
