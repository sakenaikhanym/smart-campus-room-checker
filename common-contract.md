# Common Contract — Practice #12, Task 02

Scope: Smart Campus Room Availability Checker (Room A-201, Science Block, capacity 40).
This document records the agreed behavior only. No application, design, booking data, or
business rule has been modified in this task.

## Existing booking data (unchanged)

| Field    | Value             |
| -------- | ----------------- |
| Room     | A-201             |
| Booking  | 10:00 – 11:00     |
| Booked by| Dr. Patel         |
| Purpose  | Faculty meeting   |

## User Story

As a student, I want to check room availability for a selected start time and duration
so that I can find a free study space.

## Acceptance Criteria

- **AC1** — Start time must be in the future (after the current time at the moment of the check).
- **AC2** — Duration must be greater than zero and at most 120 minutes.
- **AC3** — Overlapping bookings are unavailable.
- **AC4** — Blocked room is unavailable.
- **AC5** — Display a clear decision (available / unavailable) without changing existing bookings.
- **AC6** — Invalid input receives understandable feedback.

## Inputs

| Input          | Type            | Notes                                        |
| -------------- | --------------- | -------------------------------------------- |
| `start time`   | Time "HH:MM"    | 24-hour format; must satisfy AC1             |
| `duration`     | Integer minutes | Must satisfy AC2 (1–120)                     |
| `blocked flag` | Boolean         | Whether the room is blocked at check time    |
| `bookings`     | List            | The existing fictional booking data above    |

## Outputs

| Output              | Type    | Notes                                                        |
| ------------------- | ------- | ------------------------------------------------------------ |
| `availability`      | Boolean | true = room is available for the requested interval          |
| `reason code`       | String  | Machine-readable outcome, e.g. `OK`, `OVERLAP`, `BLOCKED`, `ZERO_DURATION`, `DURATION_TOO_LONG`, `PAST_START`, `INVALID_TIME` |
| `visible message`   | String  | Human-readable feedback shown to the user (per AC5/AC6)      |

## Reference "now" for test cases

All test times are defined against a fixed reference point so they are consistent with
the future-time requirement (AC1): **now = 08:00 on the test day**.
Every test case's requested start time is 08:00 or later; the past-start case (T6) uses
07:00 deliberately, as the only past-time case.

## Common Test Cases (expected results only)

| ID  | Inputs (start, duration, blocked)                          | availability | reason code      | Visible message (expected)                                            |
| --- | ---------------------------------------------------------- | ------------ | ---------------- | ----------------------------------------------------------------------- |
| T1  | 13:00, 60 min, not blocked                                 | true         | `OK`             | Room A-201 is available from 13:00 to 14:00 (1 hour).                   |
| T2  | 10:30, 30 min, not blocked (overlaps 10:00–11:00 booking)  | false        | `OVERLAP`        | The selected time overlaps an existing booking (10:00–11:00).           |
| T3  | 13:00, 30 min, blocked = true                              | false        | `BLOCKED`        | Room A-201 is blocked and cannot be booked at this time.                |
| T4  | 13:00, 0 min, not blocked                                  | false        | `ZERO_DURATION`  | Start and end time cannot be the same.                                  |
| T5  | 13:00, 121 min, not blocked                                | false        | `DURATION_TOO_LONG` | Duration must be at most 120 minutes.                                |
| T6  | 07:00, 30 min, not blocked (start before now = 08:00)      | false        | `PAST_START`     | Start time must be in the future.                                       |
| T7  | 11:00, 60 min, not blocked (starts exactly when booking ends) | true      | `OK`             | Room A-201 is available from 11:00 to 12:00 (1 hour).                   |
| T8  | Any of T1–T7 executed, then inspect booking list            | —            | —                | Booking list still shows exactly one booking: 10:00–11:00, Dr. Patel, Faculty meeting. No booking is added, edited, or removed. |

### Notes on expected results

- T1 and T7 are expected to be available (AC5 success path). T7 is the boundary-adjacent
  case: the request touching the existing 10:00–11:00 booking at its end boundary must
  NOT count as an overlap (AC3).
- T2, T3, T4, T5, T6 are expected to be unavailable with a distinct reason code and an
  understandable message (AC3, AC4, AC2, AC1, AC6).
- T8 verifies AC5: checks are read-only; existing bookings remain unchanged in all cases.
- Reason codes are the shared vocabulary for later tasks; exact message wording may be
  refined, but each code must map to one clear, understandable message.
