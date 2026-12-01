import type {
  AvailabilitySlot,
  Booking,
  CheckResult,
  ReasonCode,
  TimeString,
  ValidationKind,
} from "./types";

export const MAX_DURATION_MINUTES = 120;

const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function isValidTime(time: string): time is TimeString {
  return TIME_REGEX.test(time);
}

export function timeToMinutes(time: TimeString): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function minutesToTime(minutes: number): TimeString {
  // Allow 24:00 as a valid end boundary; clamp out-of-range otherwise.
  if (minutes >= 1440) return "24:00";
  if (minutes < 0) return "00:00";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function formatDuration(minutes: number): string {
  if (minutes <= 0) return "0 minutes";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const parts: string[] = [];
  if (h > 0) parts.push(`${h} hour${h > 1 ? "s" : ""}`);
  if (m > 0) parts.push(`${m} minute${m > 1 ? "s" : ""}`);
  return parts.join(" and ");
}

export function rangesOverlap(
  aStart: number,
  aEnd: number,
  bStart: number,
  bEnd: number,
): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export function hasOverlap(
  start: TimeString,
  end: TimeString,
  bookings: Booking[],
): Booking | null {
  const s = timeToMinutes(start);
  const e = timeToMinutes(end);
  for (const b of bookings) {
    if (rangesOverlap(s, e, timeToMinutes(b.start), timeToMinutes(b.end))) {
      return b;
    }
  }
  return null;
}

const VALIDATION_MESSAGES: Record<ValidationKind, string> = {
  empty_start: "Please enter a start time.",
  empty_end: "Please enter an end time.",
  invalid_start: "Start time is not a valid 24-hour time (HH:MM).",
  invalid_end: "End time is not a valid 24-hour time (HH:MM).",
  reversed: "End time must be later than the start time.",
  zero_duration: "Start and end time cannot be the same.",
};

export function validateTimeRange(
  start: string,
  end: string,
): { ok: true; durationMinutes: number } | { ok: false; kind: ValidationKind; message: string } {
  if (!start) return { ok: false, kind: "empty_start", message: VALIDATION_MESSAGES.empty_start };
  if (!end) return { ok: false, kind: "empty_end", message: VALIDATION_MESSAGES.empty_end };
  if (!isValidTime(start)) return { ok: false, kind: "invalid_start", message: VALIDATION_MESSAGES.invalid_start };
  if (!isValidTime(end)) return { ok: false, kind: "invalid_end", message: VALIDATION_MESSAGES.invalid_end };

  const s = timeToMinutes(start);
  const e = timeToMinutes(end);
  if (s === e) return { ok: false, kind: "zero_duration", message: VALIDATION_MESSAGES.zero_duration };
  if (e < s) return { ok: false, kind: "reversed", message: VALIDATION_MESSAGES.reversed };
  return { ok: true, durationMinutes: e - s };
}

export function checkAvailability(
  start: string,
  end: string,
  bookings: Booking[],
): CheckResult {
  const validation = validateTimeRange(start, end);
  if (!validation.ok) return validation;

  const conflict = hasOverlap(start as TimeString, end as TimeString, bookings);
  if (conflict) {
    return {
      ok: false,
      kind: "overlap",
      message: `The selected time overlaps an existing booking (${conflict.start}–${conflict.end}).`,
      conflictWith: conflict,
    };
  }
  return { ok: true, durationMinutes: validation.durationMinutes };
}

export interface CheckRequest {
  start: string;
  durationMinutes: number;
  bookings: Booking[];
  blocked: boolean;
  nowMinutes: number;
}

export interface CheckOutcome {
  available: boolean;
  reason: ReasonCode;
  message: string;
  end: string;
  conflictWith?: Booking;
}

export function checkRoomAvailability(req: CheckRequest): CheckOutcome {
  const { start, durationMinutes, bookings, blocked, nowMinutes } = req;

  if (!isValidTime(start)) {
    return {
      available: false,
      reason: "INVALID_TIME",
      message: "Start time is not a valid 24-hour time (HH:MM).",
      end: start,
    };
  }
  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    return {
      available: false,
      reason: "ZERO_DURATION",
      message: "Duration must be greater than zero minutes.",
      end: start,
    };
  }
  if (durationMinutes > MAX_DURATION_MINUTES) {
    return {
      available: false,
      reason: "DURATION_TOO_LONG",
      message: `Maximum booking duration is ${MAX_DURATION_MINUTES} minutes. You entered ${durationMinutes} minutes. Please shorten your booking.`,
      end: start,
    };
  }
  if (timeToMinutes(start as TimeString) <= nowMinutes) {
    return {
      available: false,
      reason: "PAST_START",
      message: "Start time must be in the future.",
      end: start,
    };
  }

  const end = minutesToTime(timeToMinutes(start as TimeString) + durationMinutes);

  if (blocked) {
    return {
      available: false,
      reason: "BLOCKED",
      message: "Room A-201 is blocked and cannot be booked at this time.",
      end,
    };
  }

  const conflict = hasOverlap(start as TimeString, end, bookings);
  if (conflict) {
    return {
      available: false,
      reason: "OVERLAP",
      message: `The selected time overlaps an existing booking (${conflict.start}–${conflict.end}).`,
      end,
      conflictWith: conflict,
    };
  }

  return {
    available: true,
    reason: "OK",
    message: `Room A-201 is available from ${start} to ${end} (${formatDuration(durationMinutes)}).`,
    end,
  };
}

export function getAvailabilitySlots(
  bookings: Booking[],
  dayStart: number = 0,
  dayEnd: number = 24 * 60,
): AvailabilitySlot[] {
  const sorted = [...bookings].sort(
    (a, b) => timeToMinutes(a.start) - timeToMinutes(b.start),
  );
  const slots: AvailabilitySlot[] = [];
  let cursor = dayStart;
  for (const b of sorted) {
    const bs = timeToMinutes(b.start);
    const be = timeToMinutes(b.end);
    if (bs > cursor) {
      slots.push({ start: minutesToTime(cursor), end: minutesToTime(bs) });
    }
    cursor = Math.max(cursor, be);
  }
  if (cursor < dayEnd) {
    slots.push({ start: minutesToTime(cursor), end: minutesToTime(dayEnd) });
  }
  return slots;
}
