import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { NewPatient, Patient } from "./types";

interface Props {
  patient: Patient | null; // null = ny patient, annars redigering
  onSave: (data: NewPatient) => Promise<boolean>;
  onCancel: () => void;
}

const emptyForm = { name: "", species: "", age: "", ownerName: "" };

export default function PatientForm({ patient, onSave, onCancel }: Props) {
  const isEditing = patient !== null;

  const [form, setForm] = useState(
    patient
      ? { name: patient.name, species: patient.species, age: String(patient.age), ownerName: patient.ownerName }
      : emptyForm
  );

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ok = await onSave({ ...form, age: Number(form.age) });
    if (ok && !isEditing) setForm(emptyForm);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{isEditing ? `Redigera ${patient.name}` : "Ny patient"}</h2>

      <label>
        Namn
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        Art
        <input name="species" value={form.species} onChange={handleChange} placeholder="t.ex. Hund" required />
      </label>

      <label>
        Ålder (år)
        <input name="age" type="number" min="0" max="100" value={form.age} onChange={handleChange} required />
      </label>

      <label>
        Ägare
        <input name="ownerName" value={form.ownerName} onChange={handleChange} required />
      </label>

      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Spara ändringar" : "Lägg till patient"}
        </button>
        {isEditing && (
          <button type="button" className="btn" onClick={onCancel}>
            Avbryt
          </button>
        )}
      </div>
    </form>
  );
}
