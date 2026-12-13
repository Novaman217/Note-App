import { useEffect, useState } from "react"

const formatAddedAgo = (createdAt, now) => {
  if (!createdAt) return "added just now"
  const seconds = Math.max(0, Math.floor((now - createdAt) / 1000))
  if (seconds < 60) return "added just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `added ${minutes} min ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `added ${hours} hr ago`
  const days = Math.floor(hours / 24)
  return `added ${days} day${days === 1 ? "" : "s"} ago`
}

const DisplayNote = ({ notes, setNotes }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState("")
  const [now, setNow] = useState(Date.now())

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const startEditing = (note) => {
    setEditingId(note.id)
    setEditText(note.text)
  }

  const saveEdit = (id) => {
    if (editText.trim()) {
      setNotes(
        notes.map((note) =>
          note.id === id ? { ...note, text: editText.trim() } : note
        )
      )
    }
    setEditingId(null)
    setEditText("")
  }

  const handleEditKeyDown = (e, id) => {
    if (e.key === "Enter") {
      saveEdit(id)
    } else if (e.key === "Escape") {
      setEditingId(null)
      setEditText("")
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem("notes")
    if (saved) {
      setNotes(JSON.parse(saved))
      setShowToast(true)
      const toastTimer = setTimeout(() => setShowToast(false), 2500)
      setIsLoaded(true)
      return () => clearTimeout(toastTimer)
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("notes", JSON.stringify(notes))
    }
  }, [notes, isLoaded])

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 15000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      {showToast && (
        <div className="mb-2 inline-block rounded bg-stone-200 px-3 py-1 text-sm">
          loaded from storage ✅
        </div>
      )}

      <ul className="space-y-2">
        {notes.map((note) => (
          <li
            key={note.id}
            className="flex items-center justify-between gap-3 border-b pb-1"
          >
            <div className="flex flex-col">
              {editingId === note.id ? (
                <input
                  type="text"
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(note.id)}
                  onKeyDown={(e) => handleEditKeyDown(e, note.id)}
                  className="border-2 border-black-600 px-2 py-0.5"
                />
              ) : (
                <span
                  onClick={() => startEditing(note)}
                  className="cursor-pointer"
                  title="Click to edit"
                >
                  {note.text}
                </span>
              )}

              <span className="text-xs text-gray-500">
                {formatAddedAgo(note.createdAt, now)}
              </span>
            </div>

            <svg
              onClick={() => deleteNote(note.id)}
              className="w-8 cursor-pointer shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
            >
              {/*<!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->*/}
              <path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DisplayNote