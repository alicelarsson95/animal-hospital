# animal-hospital

VetJournal är ett litet journalsystem för ett djursjukhus, byggt som fullstackprojekt.

- **Backend:** ASP.NET Core Minimal API (C#, .NET 11) i `AnimalApi/`
- **Frontend:** React + TypeScript + Vite i `vet-journal-frontend/`

Datan sparas i en lista i minnet och nollställs när backenden startas om.

## API

| Metod  | URL                 | Beskrivning          |
|--------|---------------------|----------------------|
| GET    | `/api/patients`     | Hämta alla patienter |
| GET    | `/api/patients/{id}`| Hämta en patient     |
| POST   | `/api/patients`     | Skapa en patient     |
| PUT    | `/api/patients/{id}`| Uppdatera en patient |
| DELETE | `/api/patients/{id}`| Ta bort en patient   |

## Kom igång

Kräver [.NET 11 SDK](https://dotnet.microsoft.com/download) och [Node.js](https://nodejs.org/).

**1. Starta backenden** (http://localhost:5034)

```bash
cd AnimalApi
dotnet watch
```

**2. Starta frontenden** i en ny terminal (http://localhost:5173)

```bash
cd vet-journal-frontend
npm install
npm run dev
```

**3. Öppna** http://localhost:5173 i webbläsaren.
