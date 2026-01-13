import { useEffect, useRef, useState } from "react"
import "./styles.css"

const PAGE_HEIGHT = 1120 // A4 height
const PAGE_MARGIN = 96   // 1 inch margin
const CONTENT_HEIGHT = PAGE_HEIGHT - PAGE_MARGIN * 2

export default function App() {
  const editorRef = useRef(null)
  const [pages, setPages] = useState([1])

  const calculatePages = () => {
    if (!editorRef.current) return

    const contentHeight = editorRef.current.scrollHeight
    const totalPages = Math.max(
      1,
      Math.ceil(contentHeight / CONTENT_HEIGHT)
    )

    setPages(Array.from({ length: totalPages }, (_, i) => i + 1))
  }

  useEffect(() => {
    calculatePages()
  }, [])

  return (
    <div className="editor-wrapper">
      {/* PAGE BREAKS + PAGE NUMBERS */}
      {pages.map((page, i) => {
        if (i === 0) return null

        return (
          <div
            key={page}
            className="page-overlay"
            style={{
              top: i * CONTENT_HEIGHT + PAGE_MARGIN
            }}
          >
            <div
              className="page-number"
              style={{
                top: CONTENT_HEIGHT - PAGE_MARGIN / 2
              }}
            >
              Page {page}
            </div>
          </div>
        )
      })}

      {/* EDITOR */}
      <div
        ref={editorRef}
        className="editor"
        contentEditable
        suppressContentEditableWarning
        onInput={calculatePages}
      >
        <h1>Sample Legal Cover Letter</h1>

        <p>
          This editor demonstrates real-time pagination exactly as seen in
          Google Docs or Microsoft Word.
        </p>

        <p>
          Keep typing to see page boundaries appear automatically.
        </p>
      </div>
    </div>
  )
}
