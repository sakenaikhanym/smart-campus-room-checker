# Project memory

## Product intent & audience

- **Smart Campus Room Availability Checker** — a university dashboard for checking room availability and making time-slot bookings.
- Audience: campus users (students/faculty/staff) managing room reservations.
- Working application, not a visual mockup; logic is decoupled and unit-tested.

## Brand personality & voice

- Elegant feminine aesthetic inspired by Pinterest and premium SaaS dashboards.
- Sophisticated, minimal, modern — not childish; no decorative clutter or excessive emojis.
- Professional, production-worthy; not cookie-cutter.

## Visual design & UX direction

- Palette (current pink theme): background `#FFF7FA`, cards `#FFFFFF`, light pink `#F8D5E3`, dusty rose `#E9A4C2`, primary buttons `#C76B96`, lavender accent `#B6A0DF`, text `#38283B`; champagne and mint used as secondary accents.
- Soft gradients, delicate shadows, rounded corners (rounded-3xl cards), subtle hover lift effects, smooth transitions.
- Header: blush-to-rose-to-lavender gradient with white icon tile.
- Room A-201 card: rose-to-lavender gradient header strip.
- Availability form: blush-tinted borders/inputs, rose focus rings, rose-gradient Check Availability button.
- 24-hour timeline: rose/lavender booking blocks, mint (available) / rose (conflict) dashed preview, soft blush background, live "now" marker.
- Existing bookings list: gradient time badges, rose end-time pills, hover highlight.
- Status messages: mint for success, rose for error.
- Clean typography; fully responsive (desktop + mobile).
- Accessible: `aria-live` status banner, form labels, keyboard navigation.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite + Tailwind CSS (vite-react template).
- Global `.bolt/prompt` instructions exist (beauty, Tailwind/Lucide defaults, `@/` import alias) — not restated here.
- Availability logic isolated in `src/lib/availability.ts` — reusable, decoupled from UI.
- Time representation: 24-hour `HH:MM`; time↔minutes conversion helpers.
- Overlap detection is **boundary-exclusive**: adjacent ranges do NOT overlap.
- Full `checkAvailability` handles empty, invalid, reversed, zero-duration, and overlap cases.
- Free-slot computation merges multiple bookings across the day.
- Vitest unit tests in `src/lib/availability.test.ts` (21 tests): overlaps, boundaries, invalid/reversed/empty inputs, available slots, multi-booking merging.
- Sample data: Room A-201, existing booking 10:00–11:00, default requested 09:30–10:00 (available — adjacent).
- Visual redesign changed only styling/classes and Tailwind config; no business logic, validation rules, or test expectations modified.
- No extra packages installed beyond template defaults; icons from lucide-react.
- Verified after redesign: `npm test` 21/21 pass, `npm run typecheck` clean, `npm run build` succeeds.

## Open questions & assumptions

- Single room (A-201) only — multi-room support not requested.
- Sample data is hardcoded; no backend or persistence assumed.
- 24-hour timeline is visual only — no drag-to-book interaction.
- Pink palette is the current design direction; prior navy palette was superseded by explicit user request.