using AnimalApi.Models;

namespace AnimalApi.Services;

public class PatientService
{
    // "Databasen": en lista i minnet med några exempelpatienter
    private readonly List<Patient> _patients =
    [
        new() { Id = 1, Name = "Fido",  Species = "Hund",  Age = 5, OwnerName = "Anna Svensson" },
        new() { Id = 2, Name = "Misse", Species = "Katt",  Age = 3, OwnerName = "Erik Johansson" },
        new() { Id = 3, Name = "Pelle", Species = "Kanin", Age = 2, OwnerName = "Sara Lind" }
    ];
    private int _nextId = 4;

    public List<Patient> GetAll() => _patients;

    public Patient? GetById(int id) => _patients.FirstOrDefault(p => p.Id == id);

    public Patient Add(Patient patient)
    {
        patient.Id = _nextId++;
        _patients.Add(patient);
        return patient;
    }

    public bool Update(int id, Patient updated)
    {
        var patient = GetById(id);
        if (patient is null)
            return false;

        patient.Name = updated.Name;
        patient.Species = updated.Species;
        patient.Age = updated.Age;
        patient.OwnerName = updated.OwnerName;
        return true;
    }

    public bool Delete(int id)
    {
        var patient = GetById(id);
        if (patient is null)
            return false;

        _patients.Remove(patient);
        return true;
    }
}
