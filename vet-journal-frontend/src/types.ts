// Samma fält som Patient-klassen i C#-backenden
export interface Patient {
  id: number;
  name: string;
  species: string;
  age: number;
  ownerName: string;
}

// En ny patient har inget id än – det sätter servern
export type NewPatient = Omit<Patient, "id">;
