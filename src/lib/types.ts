export type TimeString = string; // "HH:MM" 24-hour format

export interface Booking {
  id: string;
  start: TimeString;
  end: TimeString;
  bookedBy: string;
  purpose: string;
}

export interface Room {
  id: string;
  name: string; // e.g. "A-201"
  building: string;
  capacity: number;
}

export type ValidationKind =
  | "empty_start"
  | "empty_end"
  | "invalid_start"
  | "invalid_end"
  | "reversed"
  | "zero_duration";

export type ReasonCode =
  | "OK"
  | "OVERLAP"
  | "BLOCKED"
  | "ZERO_DURATION"
  | "DURATION_TOO_LONG"
  | "PAST_START"
  | "INVALID_TIME";

export type CheckResult =
  | { ok: true; durationMinutes: number }
  | { ok: false; kind: ValidationKind; message: string }
  | { ok: false; kind: "overlap"; message: string; conflictWith?: Booking };

export interface AvailabilitySlot {
  start: TimeString;
  end: TimeString;
}
