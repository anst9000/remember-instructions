import { useEffect, useMemo, useState } from "react";
import AddInstructionModal from "./components/AddInstructionModal";
import InstructionData from "./components/InstructionData";
import InstructionList from "./components/InstructionList";
import SearchSection from "./components/SearchSection";
import type { Instruction } from "./types";

const API_URL = "http://localhost:5000/instructions";

function App() {
  const [query, setQuery] = useState<string>("");
  const [currentInstructionId, setCurrentInstructionId] = useState<string>("0");
  const [instructions, setInstructions] = useState<Array<Instruction>>([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setInstructions(data));
  }, []);

  // Track which instruction is being edited (null means standard create mode)
  const [editingInstruction, setEditingInstruction] =
    useState<Instruction | null>(null);

  // Unified Save/Update handler engine
  const handleSaveInstruction = async (itemPayload: Instruction) => {
    if (itemPayload.id) {
      // ---- PUT REQUEST (EDIT MODE) ----
      const response = await fetch(`${API_URL}/${itemPayload.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemPayload),
      });

      if (response.ok) {
        const updated: Instruction = await response.json();
        setInstructions((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item)),
        );
      }
    } else {
      // ---- POST REQUEST (CREATE MODE) ----
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemPayload),
      });

      if (response.ok) {
        const saved: Instruction = await response.json();
        setInstructions((prev) => [...prev, saved]);
      }
    }
  };

  // Raderingsfunktion för API och lokalt tillstånd
  const handleDeleteInstruction = async (id: string) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      setInstructions((prev) => prev.filter((item) => item.id !== id));
      setCurrentInstructionId("0");
    }
  };

  // Helper helper function to close modal and reset target selection clean
  const handleCloseModal = () => {
    setModalIsOpen(false);
    setEditingInstruction(null);
  };

  const filteredInstructions = useMemo(() => {
    return instructions.filter((instruction: Instruction) =>
      instruction.title.toLowerCase().includes(query.toLowerCase()),
    );
  }, [instructions, query]);

  // Hitta den valda instruktionen baserat på ID
  const selectedInstruction = useMemo(() => {
    return instructions.find((ins) => ins.id === currentInstructionId);
  }, [instructions, currentInstructionId]);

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
          onEditToggle={() => {
            setEditingInstruction(selectedInstruction);
            setModalIsOpen(true);
          }}
        />
      ) : (
        <InstructionList
          instructions={filteredInstructions}
          query={query}
          setCurrentInstructionId={setCurrentInstructionId}
          onDelete={handleDeleteInstruction}
        />
      )}
    </div>
  );
}

export default App;
