import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CUSTOM_INSTRUCTION_MAX_LENGTH } from "@/lib/constants";
import { useModelStore } from "@/stores/useModelStore";
import { useUIStore } from "@/stores/useUIStore";

export function InstructionModal() {
  const open = useUIStore((state) => state.instructionModalOpen);
  const close = useUIStore((state) => state.closeInstructionModal);

  if (!open) return null;
  return <InstructionForm onClose={close} />;
}

function InstructionForm({ onClose }: { onClose: () => void }) {
  const instruction = useModelStore((state) => state.instruction);
  const setInstruction = useModelStore((state) => state.setInstruction);
  const [value, setValue] = useState(instruction);
  const fieldId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setInstruction(value);
    onClose();
  };

  return (
    <Modal title="Instruction personnalisée" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <p className="text-sm leading-6 text-muted">
          Ajoutée au comportement de base de Calvis pour toutes tes discussions. Elle est
          enregistrée dans ce navigateur et envoyée à Google avec chaque message. Laisse vide pour
          la retirer.
        </p>

        <div>
          <label htmlFor={fieldId} className="sr-only">
            Instruction personnalisée
          </label>
          <textarea
            id={fieldId}
            data-modal-autofocus
            rows={5}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            maxLength={CUSTOM_INSTRUCTION_MAX_LENGTH}
            placeholder="Ex. : Réponds toujours en trois phrases maximum."
            className="block w-full resize-y rounded-input border border-line bg-field px-3 py-2.5 text-sm leading-6 text-ink placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
          />
          <p className="mt-1 text-right text-[11px] leading-4 text-muted">
            {value.length}/{CUSTOM_INSTRUCTION_MAX_LENGTH}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button type="submit">Enregistrer</Button>
        </div>
      </form>
    </Modal>
  );
}
