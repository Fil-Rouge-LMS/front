import { EditorContent, useEditor, useEditorState, type JSONContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

type LessonEditorProps = {
  // Initial Tiptap document; later changes are not applied to the editor
  content?: JSONContent
  // Called on every change, with the document to send to the API
  onChange?: (content: JSONContent) => void
  className?: string
}

// Styles of the lesson content: Tailwind resets headings and lists, so they
// are styled again inside the editor only
const CONTENT_CLASSES = [
  'min-h-64 px-4 py-3 text-body-lg text-ink outline-none',
  '[&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-title [&_h2:first-child]:mt-0',
  '[&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-headline',
  '[&_p]:my-2',
  '[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6',
  '[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6',
  '[&_blockquote]:my-2 [&_blockquote]:border-l-4 [&_blockquote]:border-line-strong [&_blockquote]:pl-4 [&_blockquote]:text-ink-muted',
  '[&_code]:rounded-xs [&_code]:bg-surface-subtle [&_code]:px-1 [&_code]:font-mono',
].join(' ')

type ToolbarButtonProps = {
  label: string
  // Name read by screen readers when the label is a symbol
  ariaLabel: string
  // Pressed state, for the toggle buttons (bold, heading...)
  isActive?: boolean
  isDisabled?: boolean
  onClick: () => void
}

function ToolbarButton({ label, ariaLabel, isActive, isDisabled, onClick }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={isActive}
      disabled={isDisabled}
      onClick={onClick}
      className={`min-w-9 cursor-pointer rounded-md px-2 py-1 text-body-sm font-semibold transition-colors outline-none focus-visible:shadow-focus-ring disabled:cursor-not-allowed disabled:text-ink-disabled ${
        isActive ? 'bg-brand-soft text-brand' : 'text-ink-secondary hover:bg-surface-hover'
      }`}
    >
      {label}
    </button>
  )
}

// Rich text editor for a lesson: headings, bold, italic, lists and quotes.
// The content is a Tiptap JSON document, the format stored by the API.
export function Lesson_Editor({ content, onChange, className = '' }: LessonEditorProps) {
  const editor = useEditor({
    // h1 is the lesson title, shown outside the editor
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] } })],
    content,
    editorProps: {
      attributes: {
        class: CONTENT_CLASSES,
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': 'Contenu de la leçon',
      },
    },
    onUpdate: ({ editor }) => onChange?.(editor.getJSON()),
  })

  // Since Tiptap 3, the component no longer re-renders on every change: the
  // toolbar subscribes only to the states it displays
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isBold: editor.isActive('bold'),
      isItalic: editor.isActive('italic'),
      isHeading2: editor.isActive('heading', { level: 2 }),
      isHeading3: editor.isActive('heading', { level: 3 }),
      isBulletList: editor.isActive('bulletList'),
      isOrderedList: editor.isActive('orderedList'),
      isQuote: editor.isActive('blockquote'),
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  })

  // focus() gives the focus back to the text after a click on the toolbar
  const run = () => editor.chain().focus()

  return (
    <div
      className={`overflow-hidden rounded-lg border border-line bg-surface focus-within:border-brand focus-within:shadow-focus-ring ${className}`}
    >
      <div
        role="toolbar"
        aria-label="Mise en forme"
        className="flex flex-wrap items-center gap-1 border-b border-line bg-surface-subtle px-2 py-1.5"
      >
        <ToolbarButton label="Titre" ariaLabel="Titre de section" isActive={state.isHeading2} onClick={() => run().toggleHeading({ level: 2 }).run()} />
        <ToolbarButton label="Sous-titre" ariaLabel="Sous-titre" isActive={state.isHeading3} onClick={() => run().toggleHeading({ level: 3 }).run()} />

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-strong" />

        <ToolbarButton label="G" ariaLabel="Gras" isActive={state.isBold} onClick={() => run().toggleBold().run()} />
        <ToolbarButton label="I" ariaLabel="Italique" isActive={state.isItalic} onClick={() => run().toggleItalic().run()} />

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-strong" />

        <ToolbarButton label="• Liste" ariaLabel="Liste à puces" isActive={state.isBulletList} onClick={() => run().toggleBulletList().run()} />
        <ToolbarButton label="1. Liste" ariaLabel="Liste numérotée" isActive={state.isOrderedList} onClick={() => run().toggleOrderedList().run()} />
        <ToolbarButton label="« Citation »" ariaLabel="Citation" isActive={state.isQuote} onClick={() => run().toggleBlockquote().run()} />

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-strong" />

        <ToolbarButton label="↶" ariaLabel="Annuler" isDisabled={!state.canUndo} onClick={() => run().undo().run()} />
        <ToolbarButton label="↷" ariaLabel="Rétablir" isDisabled={!state.canRedo} onClick={() => run().redo().run()} />
      </div>

      <EditorContent editor={editor} />
    </div>
  )
}
