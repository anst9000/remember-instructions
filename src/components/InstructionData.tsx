import { useState } from "react"
import type { Instruction } from "../types"

type InstructionDataProps = {
  instruction: Instruction
  setCurrentInstructionId: React.Dispatch<React.SetStateAction<string>>
  onEditToggle: () => void // Triggers the modal flow up in App.tsx
}

const InstructionData = ({
  instruction,
  setCurrentInstructionId,
  onEditToggle,
}: InstructionDataProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(instruction.command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="instruction">
      <h2 className="instruction-header">{instruction.title}</h2>

      <dl className="instruction-body">
        <div
          className="instruction-body-partial copyable-command"
          onClick={handleCopy}
          title="Click to copy command"
        >
          <dt
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>Command</span>
            <span className={`copy-badge ${copied ? "copied" : ""}`}>
              {copied ? "Copied!" : "Click to copy"}
            </span>
          </dt>
          <dd className="code-text">{instruction.command}</dd>
        </div>

        <div className="instruction-body-partial">
          <dt>How to</dt>
          <dd>{instruction.explanation}</dd>
        </div>

        <div className="instruction-body-partial">
          <dt>Where</dt>
          <dd>{instruction.where}</dd>
        </div>
      </dl>

      <div className="instruction-footer">
        {instruction.link && (
          <a
            href={instruction.link}
            className="instruction-link"
            target="_blank"
            rel="noreferrer"
          >
            {instruction.link}
          </a>
        )}

        {/* ACTION BUTTON HUB */}
        <div className="instruction-actions">
          <button
            type="button"
            className="button instruction-edit-btn"
            onClick={onEditToggle} /* Opens modal prefilled in App.tsx */
          >
            Edit
          </button>
          <button
            type="button"
            className="button instruction-close"
            onClick={() => setCurrentInstructionId("0")}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default InstructionData
