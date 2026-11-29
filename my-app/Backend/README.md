# Library Tracker – Backend

Node + Express + MongoDB (Mongoose) API for booking library study hours and forecasting how busy each library will be.

## Setup

1. **Install Node 18.11 or newer**, then in this folder run:
   ```bash
   npm install
   ```
2. **Add your password to `.env`.** Replace `<db_password>` in `MONGODB_URI` with your Atlas database user's password. If it contains special characters such as `@ : / ? # %`, URL-encode them, for example `@` becomes `%40`.
3. **Allow your IP in Atlas.** Go to Atlas → Network Access → Add IP Address → "Add Current IP Address".
4. **Load sample data (optional, but the graph is empty without it):**
   ```bash
   npm run seed          # only runs if the database is empty
   npm run seed:reset    # wipes everything and reseeds
   ```
5. **Start the API:**
   ```bash
   npm run dev           # restarts when you save a file
   # or
   npm start
   ```
   Check it's working at http://localhost:4000/api/health

## Endpoints

Base URL: `http://localhost:4000/api`. Dates are always `YYYY-MM-DD`, and hours are 0–23.

### Libraries
| Method | Path | Body / query | What it does |
|---|---|---|---|
| GET | `/libraries` | | List all libraries |
| POST | `/libraries` | `{ name, floor, maxCapacity, openHour?, closeHour? }` | Create a library (default hours 8–22) |
| GET | `/libraries/:id` | | One library |
| PATCH | `/libraries/:id` | any of the fields above | Update a library; changing capacity updates future seat counts |
| DELETE | `/libraries/:id` | | Delete; only works if it has no bookings |
| GET | `/libraries/:id/slots` | `?date=2026-11-30` (default today) | Seats left for each open hour |
| GET | `/libraries/:id/forecast` | `?day=monday&weeks=4` | Expected students per hour. Leave out `day` to get all 7 days |

### Students
| Method | Path | Body / query | What it does |
|---|---|---|---|
| GET | `/students` | | List students |
| POST | `/students` | `{ name, email }` | Register a student |
| GET | `/students/:id` | | One student |
| GET | `/students/:id/bookings` | `?upcoming=true` | A student's bookings |

### Bookings
| Method | Path | Body / query | What it does |
|---|---|---|---|
| GET | `/bookings` | `?libraryId=&studentId=&date=&status=` | Search bookings |
| GET | `/bookings/:id` | | One booking |
| POST | `/bookings` | `{ studentId, libraryId, date, timeHr }` | Book a seat; takes 1 from the slot |
| PATCH | `/bookings/:id/cancel` | | Cancel; gives the seat back |
| PATCH | `/bookings/:id/checkin` | | Mark the student as arrived |
| PATCH | `/bookings/:id/no-show` | | Mark the student as never arrived |

Errors always come back as `{ "error": "message" }` with a 400, 404 or 409 status. For example, booking a full hour returns **409 "That hour is fully booked"**.

### Example responses

`GET /libraries/:id/slots?date=2026-11-30`
```json
{
  "library": { "_id": "...", "name": "Main Library", "floor": 1, "maxCapacity": 30, "openHour": 8, "closeHour": 22 },
  "date": "2026-11-30",
  "slots": [
    { "hour": 8, "available": 30, "booked": 0, "maxCapacity": 30, "isFull": false, "isPast": false }
  ]
}
```

`GET /libraries/:id/forecast?day=monday`
```json
{
  "library": { "_id": "...", "name": "Main Library", "maxCapacity": 30 },
  "weeks": 4,
  "from": "2026-11-01",
  "to": "2026-11-28",
  "days": [
    { "day": "monday", "hours": [ { "hour": 8, "expected": 4.5, "percentFull": 15 } ] }
  ]
}
```

## Using it from React

```jsx
const API = "http://localhost:4000/api";

// Forecast for a bar chart
const res = await fetch(`${API}/libraries/${libraryId}/forecast?day=monday`);
const data = await res.json();
const chartData = data.days[0].hours; // [{ hour, expected, percentFull }, ...]

// Make a booking
const r = await fetch(`${API}/bookings`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ studentId, libraryId, date: "2026-11-30", timeHr: 14 }),
});
if (!r.ok) alert((await r.json()).error);
```

If your React app runs on a port other than 5173 or 3000, add it to `CLIENT_URL` in `.env`.

## How it works

- **Collections.** The API uses four: `libraries`, `students`, `slots` (live seats left per library, date and hour) and `bookings`.
- **Slots are created on the first booking for that hour.** An hour with no slot means every seat is free.
- **Booking is one transaction.** Taking a seat and creating the booking happen together, so two students can't take the last seat at the same moment.
- **Double-booking is blocked.** A student can't book two places in the same hour; a unique index enforces this.
- **Bookings are never deleted.** Cancelling changes the status. The history is what the forecast uses.
- **How the forecast is calculated.** It counts `booked` and `checked_in` bookings over the last N full weeks (not including today), grouped by weekday and hour, then divides by N.
