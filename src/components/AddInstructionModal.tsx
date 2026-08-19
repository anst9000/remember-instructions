import { useEffect, useState } from "react"
import Modal from "react-modal"
import type { Instruction } from "../types"

Modal.setAppElement("#root")

type AddInstructionModalProps = {
  isOpen: boolean
  onClose: () => void
  onSave: (newItem: Omit<Instruction, "id">) => Promise<void>
  // 1. ADD: Optional instruction prop to detect Edit mode
  instructionToEdit?: Instruction | null
}

const AddInstructionModal = ({
  isOpen,
  onClose,
  onSave,
  instructionToEdit,
}: AddInstructionModalProps) => {
  const [title, setTitle] = useState("")
  const [command, setCommand] = useState("")
  const [explanation, setExplanation] = useState("")
  const [where, setWhere] = useState("")
  const [link, setLink] = useState("")

  const isEditMode = !!instructionToEdit

  // 2. SYNC: Sync form fields when opening the modal or shifting items
  useEffect(() => {
    if (instructionToEdit) {
      // Adding ?? "" protects against 'undefined' types cleanly
      setTitle(instructionToEdit.title ?? "")
      setCommand(instructionToEdit.command ?? "")
      setExplanation(instructionToEdit.explanation ?? "")
      setWhere(instructionToEdit.where ?? "")
      setLink(instructionToEdit.link || "")
    } else {
      // Clear fields if it's create mode
      setTitle("")
      setCommand("")
      setExplanation("")
      setWhere("")
      setLink("")
    }
  }, [instructionToEdit, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload: Instruction = {
      // Preserve the ID if editing, otherwise json-server appends a new one
      ...(isEditMode && { id: instructionToEdit?.id }),
      title,
      command,
      explanation,
      where,
      link: link.trim() !== "" ? link.trim() : undefined,
    }

    // Pass the built payload back up to App.tsx
    await onSave(payload)

    // Clear form inputs explicitly on close
    setTitle("")
    setCommand("")
    setExplanation("")
    setWhere("")
    setLink("")
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="Modal"
      overlayClassName="Overlay"
      contentLabel={
        isEditMode ? "Edit Instruction Modal" : "Add Instruction Modal"
      }
    >
      <button
        type="button"
        className="button modal-close-btn"
        onClick={onClose}
        aria-label="Close modal"
      >
        ✖
      </button>

      {/* 3. DYNAMIC HEADER TEXT */}
      <h2 className="modal-title">
        {isEditMode ? "Edit instruction" : "Add an instruction"}
      </h2>

      <form onSubmit={handleSubmit} className="modal-form">
        <div className="form-group">
          <label htmlFor="title">Title of command</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="command">Command</label>
          <input
            type="text"
            id="command"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="explanation">Explanation</label>
          <textarea
            id="explanation"
            rows={5}
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            required
            className="form-textarea" /* Added a dedicated class for textareas */
          />
        </div>
        <div className="form-group">
          <label htmlFor="where">Where is it</label>
          <input
            type="text"
            id="where"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="link">Link of command</label>
          <input
            type="text"
            id="link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>

        {/* 4. DYNAMIC SUBMIT BUTTON */}
        <button type="submit" className="button submit-btn">
          {isEditMode ? "Update" : "Save"}
        </button>
      </form>
    </Modal>
  )
}

export default AddInstructionModal
