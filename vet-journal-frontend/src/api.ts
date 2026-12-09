import type { NewPatient, Patient } from "./types";

const BASE_URL = "http://localhost:5034/api/patients";

// GET /api/patients
export async function getPatients(): Promise<Patient[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Kunde inte hämta patienter");
  return res.json();
}

// GET /api/patients/{id}
export async function getPatient(id: number): Promise<Patient> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Kunde inte hämta patienten");
  return res.json();
}

// POST /api/patients
export async function createPatient(patient: NewPatient): Promise<Patient> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patient),
  });
  if (!res.ok) throw new Error("Kunde inte skapa patienten");
  return res.json();
}

// PUT /api/patients/{id}
export async function updatePatient(id: number, patient: NewPatient): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patient),
  });
  if (!res.ok) throw new Error("Kunde inte uppdatera patienten");
}

// DELETE /api/patients/{id}
export async function deletePatient(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Kunde inte ta bort patienten");
}
