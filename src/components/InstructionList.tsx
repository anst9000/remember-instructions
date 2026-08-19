import type { Instruction } from "../types"

type InstructionListProps = {
  instructions: Array<Instruction>
  query: string
  setCurrentInstructionId: React.Dispatch<React.SetStateAction<string>>
}

const InstructionList = ({
  instructions,
  query,
  setCurrentInstructionId,
}: InstructionListProps) => {
  const hasNoResults = query !== "" && instructions.length === 0

  return (
    <div className="list-container">
      {hasNoResults ? (
        <p className="no-results">No instructions found</p>
      ) : (
        /* VIKTIGT: Denna klass MÅSTE finnas här för att CSS Grid ska aktiveras */
        <ul className="instruction-list-items">
          {instructions.map((instruction) => (
            <li key={instruction.id}>
              <button
                type="button"
                className="button list-item-btn"
                onClick={() => setCurrentInstructionId(instruction.id ?? "0")}
              >
                {instruction.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default InstructionList
