'use client'

import { EditorContent, useEditor } from '@tiptap/react'
import CharacterCount from '@tiptap/extension-character-count'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import StarterKit from '@tiptap/starter-kit'

interface TipTapEditorProps {
  content: object | null
  onChange: (json: object) => void
}

export function TipTapEditor({ content, onChange }: TipTapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ HTMLAttributes: { class: 'max-w-full rounded-md' } }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Write your article here...' }),
      CharacterCount,
    ],
    content: content ?? '',
    immediatelyRender: false,
    onUpdate: ({ editor: activeEditor }) => onChange(activeEditor.getJSON()),
    editorProps: {
      attributes: {
        class: 'min-h-[400px] p-4 focus:outline-none',
      },
    },
  })

  return (
    <div className="overflow-hidden rounded-md border border-slate-300">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 p-2">
        <button className="rounded border px-2 py-1 font-semibold" onClick={() => editor?.chain().focus().toggleBold().run()} type="button">
          B
        </button>
        <button className="rounded border px-2 py-1 italic" onClick={() => editor?.chain().focus().toggleItalic().run()} type="button">
          I
        </button>
        <button className="rounded border px-2 py-1" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} type="button">
          H2
        </button>
        <button className="rounded border px-2 py-1" onClick={() => editor?.chain().focus().toggleBulletList().run()} type="button">
          List
        </button>
      </div>
      <EditorContent editor={editor} />
      <div className="border-t border-slate-200 p-2 text-xs text-slate-500">
        {editor?.storage.characterCount.words() ?? 0} words
      </div>
    </div>
  )
}
