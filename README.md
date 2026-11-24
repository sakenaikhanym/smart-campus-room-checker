# Smart Campus Room Availability Checker

A premium university dashboard for checking whether a campus room (A-201) is available for a requested time range. It validates user input, detects overlaps with existing bookings, shows a live 24-hour timeline, and lists current bookings.

## Features

- Room A-201 card with capacity, building, and booking count
- Live current time and date
- Start/end time entry with automatic duration calculation
- Overlap detection against existing bookings
- Clear success and error messages (empty, invalid, reversed, zero-duration, overlap)
- Visual 24-hour schedule timeline with a "now" marker
- Existing bookings list
- Sample data: Room A-201 with booking 10:00–11:00; default requested time 09:30–10:00

## Tech Stack

- React 18 + TypeScript
- Vite 7
- Tailwind CSS 3
- lucide-react (icons)
- Vitest (unit tests)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Tests

Run the unit test suite once:

```bash
npm test
```

Run in watch mode:

```bash
npm run test:watch
```

Run type checking:

```bash
npm run typecheck
```

### What is tested

The availability logic in `src/lib/availability.ts` is covered by `src/lib/availability.test.ts`:

- Time string validation (valid and invalid 24-hour formats)
- Time <-> minutes conversion
- Duration formatting
- Range overlap logic including boundary cases (adjacent ranges do **not** overlap)
- Overlap detection against bookings
- Time range validation: empty, invalid format, reversed, zero-duration
- Full `checkAvailability` flow (overlap, available, validation errors)
- Free-slot computation across a full day

## Project Structure

```
src/
  App.tsx                         # Page layout + state wiring
  components/
    BookingForm.tsx               # Time entry form with labels
    BookingsList.tsx              # Existing bookings list
    CurrentTimeCard.tsx           # Live clock + useNow hook
    RoomCard.tsx                  # Room header card
    StatusMessage.tsx             # Success/error message banner
    Timeline.tsx                  # 24-hour visual schedule
  lib/
    availability.ts               # Reusable availability logic
    availability.test.ts          # Unit tests (Vitest)
    types.ts                      # Shared types
```

## Notes

- Availability logic is fully decoupled from the UI in `src/lib/availability.ts`, so it can be reused or tested independently.
- The form uses accessible labels (`htmlFor`), keyboard-navigable inputs, and an `aria-live` status region.
