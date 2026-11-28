# DoctorCare Frontend

Angular standalone frontend for the ASP.NET Core DoctorCare API in the supplied `Doctorcare.zip`.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- The DoctorCare ASP.NET Core API running locally

## Run
```bash
npm install
npm start
```
Open `http://localhost:4200`.

## API configuration
The API base URL is configured in `src/environments/environment.ts`:
```ts
apiUrl: 'https://localhost:7057/api'
```
Change it if your backend uses a different HTTPS port.

## Backend CORS requirement
The supplied `Program.cs` currently configures this origin:
```csharp
.WithOrigins("  http://localhost:62964/")
```
That does not match Angular's default `http://localhost:4200`. Update the backend policy to:
```csharp
.WithOrigins("http://localhost:4200")
.AllowAnyHeader()
.AllowAnyMethod();
```
Restart the backend after changing CORS. If the browser reports a certificate error, trust the ASP.NET development certificate:
```bash
dotnet dev-certs https --trust
```

## Included screens
- Patient registration and login
- Patient dashboard and appointment overview
- Doctor directory with specialty filtering and search
- Doctor availability and appointment booking
- Patient appointment history and cancellation

## API contract notes
This frontend follows the routes and request shapes found in the uploaded backend. Booking sends `patientId` as a query parameter because the API's `POST /api/appointments` action expects it there. Consultation mode values follow the backend enum (`1 = InPerson`, `2 = Online`); appointment status values are `1 = Booked`, `2 = Completed`, `3 = Cancelled`.

The current backend does not expose a doctor-appointment list to a logged-in doctor, role-based admin authorization, or a payment workflow, so those features are not represented as functional frontend screens.
