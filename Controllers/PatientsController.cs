using AnimalApi.Models;
using Microsoft.AspNetCore.Mvc;

namespace AnimalApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatientsController : ControllerBase
{
    // "Databasen": en lista i minnet med några exempelpatienter
    private static readonly List<Patient> _patients = new()
    {
        new Patient { Id = 1, Name = "Fido",   Species = "Hund",  Age = 5, OwnerName = "Anna Svensson" },
        new Patient { Id = 2, Name = "Misse",  Species = "Katt",  Age = 3, OwnerName = "Erik Johansson" },
        new Patient { Id = 3, Name = "Pelle",  Species = "Kanin", Age = 2, OwnerName = "Sara Lind" }
    };
    private static int _nextId = 4;

    // GET api/patients
    [HttpGet]
    public ActionResult<List<Patient>> GetAll()
    {
        return Ok(_patients);
    }

    // GET api/patients/5
    [HttpGet("{id:int}")]
    public ActionResult<Patient> GetById(int id)
    {
        var patient = _patients.FirstOrDefault(p => p.Id == id);
        if (patient is null)
            return NotFound();

        return Ok(patient);
    }

    // POST api/patients
    [HttpPost]
    public ActionResult<Patient> Create(Patient patient)
    {
        patient.Id = _nextId++;
        _patients.Add(patient);
        return CreatedAtAction(nameof(GetById), new { id = patient.Id }, patient);
    }

    // PUT api/patients/5
    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Patient updated)
    {
        var patient = _patients.FirstOrDefault(p => p.Id == id);
        if (patient is null)
            return NotFound();

        patient.Name = updated.Name;
        patient.Species = updated.Species;
        patient.Age = updated.Age;
        patient.OwnerName = updated.OwnerName;
        return NoContent();
    }

    // DELETE api/patients/5
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var patient = _patients.FirstOrDefault(p => p.Id == id);
        if (patient is null)
            return NotFound();

        _patients.Remove(patient);
        return NoContent();
    }
}
