using AnimalApi.Endpoints;
using AnimalApi.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<PatientService>();
builder.Services.AddOpenApi();

// Tillåt React-appen (Vite) att anropa API:et från en annan port
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapPatientEndpoints();

app.Run();
