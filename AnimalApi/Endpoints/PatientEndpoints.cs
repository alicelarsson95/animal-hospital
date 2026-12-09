using AnimalApi.Models;
using AnimalApi.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace AnimalApi.Endpoints;

public static class PatientEndpoints
{
    public static void MapPatientEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/patients");

        // GET /api/patients
        group.MapGet("/", (PatientService service) =>
            TypedResults.Ok(service.GetAll()));

        // GET /api/patients/5
        group.MapGet("/{id:int}", Results<Ok<Patient>, NotFound> (int id, PatientService service) =>
        {
            var patient = service.GetById(id);
            if (patient is null)
                return TypedResults.NotFound();

            return TypedResults.Ok(patient);
        });

        // POST /api/patients
        group.MapPost("/", (Patient patient, PatientService service) =>
        {
            var created = service.Add(patient);
            return TypedResults.Created($"/api/patients/{created.Id}", created);
        });

        // PUT /api/patients/5
        group.MapPut("/{id:int}", Results<NoContent, NotFound> (int id, Patient updated, PatientService service) =>
        {
            if (!service.Update(id, updated))
                return TypedResults.NotFound();

            return TypedResults.NoContent();
        });

        // DELETE /api/patients/5
        group.MapDelete("/{id:int}", Results<NoContent, NotFound> (int id, PatientService service) =>
        {
            if (!service.Delete(id))
                return TypedResults.NotFound();

            return TypedResults.NoContent();
        });
    }
}
