import { useEffect, useState } from "react";
import type { NewPatient, Patient } from "./types";
import * as api from "./api";
import PatientForm from "./PatientForm";

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadPatients() {
    try {
      setPatients(await api.getPatients());
      setError(null);
    } catch {
      setError("Kunde inte nå API:et. Är backenden igång på http://localhost:5034?");
    } finally {
      setLoading(false);
    }
  }

  // Hämta patienterna en gång när sidan laddas
  useEffect(() => {
    loadPatients();
  }, []);

  async function handleSave(data: NewPatient): Promise<boolean> {
    try {
      if (editing) {
        await api.updatePatient(editing.id, data);
        setEditing(null);
      } else {
        await api.createPatient(data);
      }
      await loadPatients();
      return true;
    } catch {
      setError("Kunde inte spara patienten.");
      return false;
    }
  }

  async function handleDelete(patient: Patient) {
    if (!confirm(`Vill du ta bort ${patient.name}?`)) return;
    try {
      await api.deletePatient(patient.id);
      if (editing?.id === patient.id) setEditing(null);
      await loadPatients();
    } catch {
      setError("Kunde inte ta bort patienten.");
    }
  }

  // Sökfiltret körs i webbläsaren, på listan vi redan har hämtat
  const query = search.trim().toLowerCase();
  const filtered = patients.filter(
    (p) => p.name.toLowerCase().includes(query) || p.ownerName.toLowerCase().includes(query)
  );

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-mark" aria-hidden="true">+</span>
            VetJournal
          </div>
          <span className="header-sub">Alice djursjukhus AB</span>
        </div>
      </header>

      <main className="container">
        {error && <div className="alert">{error}</div>}

        <div className="layout">
          <section className="card">
            <div className="card-header">
              <h2>Patienter</h2>
              <span className="badge">{filtered.length} st</span>
            </div>

            <input
              className="search"
              type="search"
              placeholder="Sök på namn eller ägare…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading ? (
              <p className="muted">Laddar patienter…</p>
            ) : filtered.length === 0 ? (
              <p className="muted">Inga patienter hittades.</p>
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Namn</th>
                      <th>Art</th>
                      <th>Ålder</th>
                      <th>Ägare</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr key={p.id} className={editing?.id === p.id ? "selected" : ""}>
                        <td className="name">{p.name}</td>
                        <td><span className="tag">{p.species}</span></td>
                        <td>{p.age} år</td>
                        <td>{p.ownerName}</td>
                        <td className="actions">
                          <button className="btn btn-small" onClick={() => setEditing(p)}>
                            Redigera
                          </button>
                          <button className="btn btn-small btn-danger" onClick={() => handleDelete(p)}>
                            Ta bort
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <aside className="card">
            <PatientForm
              key={editing?.id ?? "new"}
              patient={editing}
              onSave={handleSave}
              onCancel={() => setEditing(null)}
            />
          </aside>
        </div>
      </main>
    </>
  );
}
