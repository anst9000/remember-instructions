import { useEffect, useMemo, useState } from "react"
import AddInstructionModal from "./components/AddInstructionModal"
import InstructionData from "./components/InstructionData"
import InstructionList from "./components/InstructionList"
import SearchSection from "./components/SearchSection"
import type { Instruction } from "./types"

const API_URL = "http://localhost:5000/instructions"

function App() {
  const [query, setQuery] = useState<string>("")
  const [currentInstructionId, setCurrentInstructionId] = useState<string>("0")
  const [instructions, setInstructions] = useState<Array<Instruction>>([])
  const [modalIsOpen, setModalIsOpen] = useState(false)

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setInstructions(data))
  }, [])

  // Track which instruction is being edited (null means standard create mode)
  const [editingInstruction, setEditingInstruction] =
    useState<Instruction | null>(null)

  // Unified Save/Update handler engine
  const handleSaveInstruction = async (itemPayload: Instruction) => {
    if (itemPayload.id) {
      // ---- PUT REQUEST (EDIT MODE) ----
      const response = await fetch(`${API_URL}/${itemPayload.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemPayload),
      })

      if (response.ok) {
        const updated: Instruction = await response.json()
        setInstructions((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item)),
        )
      }
    } else {
      // ---- POST REQUEST (CREATE MODE) ----
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemPayload),
      })

      if (response.ok) {
        const saved: Instruction = await response.json()
        setInstructions((prev) => [...prev, saved])
      }
    }
  }

  // Helper helper function to close modal and reset target selection clean
  const handleCloseModal = () => {
    setModalIsOpen(false)
    setEditingInstruction(null)
  }

  // 3. CREATE Data Function
  const addInstruction = async (newItem: Omit<Instruction, "id">) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    })

    if (response.ok) {
      const savedItem: Instruction = await response.json()
      // Update state so the new item shows up instantly in the search list
      setInstructions((prev) => [...prev, savedItem])
    }
  }

  const filteredInstructions = useMemo(() => {
    return instructions.filter((instruction: Instruction) =>
      instruction.title.toLowerCase().includes(query.toLowerCase()),
    )
  }, [instructions, query])

  // Hitta den valda instruktionen baserat på ID (säkrare än index-1 ifall listan filtreras/sorteras)
  const selectedInstruction = useMemo(() => {
    return instructions.find((ins) => ins.id === currentInstructionId)
  }, [instructions, currentInstructionId])

  return (
    <div className="container vt323-regular">
      <div className="header-section">
        <h1>Instructions</h1>
        <button
          type="button"
          className="button add-button"
          onClick={() => setModalIsOpen(true)}
        >
          +
        </button>
      </div>

      <SearchSection
        query={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
      />

      <AddInstructionModal
        isOpen={modalIsOpen}
        onClose={handleCloseModal}
        onSave={handleSaveInstruction}
        instructionToEdit={editingInstruction}
      />

      {selectedInstruction ? (
        <InstructionData
          instruction={selectedInstruction}
          setCurrentInstructionId={setCurrentInstructionId}
          // 1. ADD THIS TRIGGER TO ENTER EDIT MODE:
          onEditToggle={() => {
            setEditingInstruction(selectedInstruction) // Tells the modal WHICH item to load
            setModalIsOpen(true) // Opens the modal framework layer
          }}
        />
      ) : (
        <InstructionList
          instructions={filteredInstructions}
          query={query}
          setCurrentInstructionId={setCurrentInstructionId}
        />
      )}
    </div>
  )
}

export default App
