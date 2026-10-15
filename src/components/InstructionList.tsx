import type { Instruction } from "../types";

type InstructionListProps = {
  instructions: Array<Instruction>;
  query: string;
  setCurrentInstructionId: React.Dispatch<React.SetStateAction<string>>;
  onDelete: (id: string) => Promise<void>;
};

const InstructionList = ({
  instructions,
  setCurrentInstructionId,
  onDelete,
}: InstructionListProps) => {
  return (
    <div className="list-container">
      <ul className="instruction-list-items">
        {instructions.map((ins: Instruction) => (
          <li key={ins.id}>
            <button
              type="button"
              className="button list-item-btn"
              onClick={() => setCurrentInstructionId(ins.id || "0")}
            >
              {ins.title}

              {/* DISKRET KVADRATISKT KRYSS INUTI BOXEN */}
              <span
                role="button"
                tabIndex={0}
                className="discrete-delete-box"
                onClick={(e) => {
                  e.stopPropagation(); // Hindrar kortet från att öppnas
                  if (window.confirm(`Delete "${ins.title}"?`)) {
                    onDelete(ins.id!);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.stopPropagation();
                    if (window.confirm(`Delete "${ins.title}"?`)) {
                      onDelete(ins.id!);
                    }
                  }
                }}
                title="Delete instruction"
              >
                ✕
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InstructionList;
