import { useEffect, useRef, useState } from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import "./styles.css"

const PAGE_HEIGHT = 1120 // A4 height in px
const PAGE_MARGIN = 96   // 1 inch margin
const CONTENT_HEIGHT = PAGE_HEIGHT - PAGE_MARGIN * 2

export default function PaginatedEditor() {
  const editorWrapperRef = useRef(null)
  const [pages, setPages] = useState([1])

  const editor = useEditor({
    extensions: [StarterKit],
    content: `
      <h1>Sample Legal Cover Letter</h1>
      <p>This editor demonstrates real-time pagination exactly as seen in Google Docs or Microsoft Word.</p>
      <p>Keep typing to see page boundaries appear automatically.</p>
    `,
    onUpdate: () => {
      calculatePages()
    },
  })

  const calculatePages = () => {
    if (!editorWrapperRef.current) return
    const editorContent = editorWrapperRef.current.querySelector(".ProseMirror")
    if (!editorContent) return

    const contentHeight = editorContent.scrollHeight
    const totalPages = Math.max(1, Math.ceil(contentHeight / CONTENT_HEIGHT))
    setPages(Array.from({ length: totalPages }, (_, i) => i + 1))
  }

  useEffect(() => {
    calculatePages()
    window.addEventListener("resize", calculatePages)
    return () => window.removeEventListener("resize", calculatePages)
  }, [])

  return (
    <div className="editor-wrapper" ref={editorWrapperRef}>
      {/* PAGE BREAK OVERLAYS */}
      {pages.map((page, i) => {
        if (i === 0) return null
        return (
          <div
            key={page}
            className="page-overlay"
            style={{ top: i * CONTENT_HEIGHT + PAGE_MARGIN }}
          >
            <div className="page-number" style={{ top: CONTENT_HEIGHT - PAGE_MARGIN / 2 }}>
              Page {page}
            </div>
          </div>
        )
      })}

      {/* Tiptap Editor */}
      <EditorContent editor={editor} className="editor" />
    </div>
  )
}
