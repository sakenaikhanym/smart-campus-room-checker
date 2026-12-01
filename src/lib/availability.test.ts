import { describe, expect, it } from "vitest";
import {
  checkAvailability,
  checkRoomAvailability,
  formatDuration,
  getAvailabilitySlots,
  hasOverlap,
  isValidTime,
  minutesToTime,
  rangesOverlap,
  timeToMinutes,
  validateTimeRange,
} from "./availability";
import type { Booking } from "./types";

const bookings: Booking[] = [
  { id: "1", start: "10:00", end: "11:00", bookedBy: "Dr. Patel", purpose: "Faculty meeting" },
];

describe("isValidTime", () => {
  it("accepts valid 24-hour times", () => {
    expect(isValidTime("00:00")).toBe(true);
    expect(isValidTime("09:30")).toBe(true);
    expect(isValidTime("23:59")).toBe(true);
  });
  it("rejects invalid times", () => {
    expect(isValidTime("24:00")).toBe(false);
    expect(isValidTime("9:30")).toBe(false);
    expect(isValidTime("ab:cd")).toBe(false);
    expect(isValidTime("")).toBe(false);
    expect(isValidTime("10:60")).toBe(false);
  });
});

describe("timeToMinutes / minutesToTime", () => {
  it("converts both directions", () => {
    expect(timeToMinutes("00:00")).toBe(0);
    expect(timeToMinutes("09:30")).toBe(570);
    expect(timeToMinutes("23:59")).toBe(1439);
    expect(minutesToTime(570)).toBe("09:30");
    expect(minutesToTime(0)).toBe("00:00");
  });
});

describe("formatDuration", () => {
  it("formats hours and minutes", () => {
    expect(formatDuration(60)).toBe("1 hour");
    expect(formatDuration(30)).toBe("30 minutes");
    expect(formatDuration(90)).toBe("1 hour and 30 minutes");
    expect(formatDuration(0)).toBe("0 minutes");
    expect(formatDuration(120)).toBe("2 hours");
  });
});

describe("rangesOverlap", () => {
  it("detects overlaps and boundaries (touching ranges do NOT overlap)", () => {
    expect(rangesOverlap(10, 11, 9, 10)).toBe(false); // adjacent, touching boundary
    expect(rangesOverlap(10, 11, 11, 12)).toBe(false); // adjacent, touching boundary
    expect(rangesOverlap(10, 11, 10, 11)).toBe(true); // identical
    expect(rangesOverlap(10, 12, 11, 13)).toBe(true); // partial overlap
    expect(rangesOverlap(10, 12, 10, 12)).toBe(true);
    expect(rangesOverlap(10, 12, 9, 13)).toBe(true); // contained
  });
});

describe("hasOverlap", () => {
  it("finds an overlapping booking", () => {
    expect(hasOverlap("10:30", "11:30", bookings)).not.toBeNull();
    expect(hasOverlap("10:00", "10:30", bookings)).not.toBeNull();
  });
  it("returns null for adjacent, non-overlapping times", () => {
    expect(hasOverlap("09:00", "10:00", bookings)).toBeNull();
    expect(hasOverlap("11:00", "12:00", bookings)).toBeNull();
  });
  it("returns null for a fully available slot", () => {
    expect(hasOverlap("13:00", "14:00", bookings)).toBeNull();
  });
});

describe("validateTimeRange", () => {
  it("rejects empty inputs", () => {
    expect(validateTimeRange("", "11:00").ok).toBe(false);
    expect(validateTimeRange("09:00", "").ok).toBe(false);
  });
  it("rejects invalid formats", () => {
    expect(validateTimeRange("9:30", "11:00").ok).toBe(false);
    expect(validateTimeRange("09:00", "25:00").ok).toBe(false);
  });
  it("rejects reversed ranges", () => {
    const r = validateTimeRange("12:00", "09:00");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kind).toBe("reversed");
  });
  it("rejects zero-duration ranges", () => {
    const r = validateTimeRange("09:00", "09:00");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kind).toBe("zero_duration");
  });
  it("accepts valid ranges and reports duration", () => {
    const r = validateTimeRange("09:30", "10:00");
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.durationMinutes).toBe(30);
  });
});

describe("checkAvailability", () => {
  it("returns overlap error for conflicting booking", () => {
    const r = checkAvailability("10:30", "11:30", bookings);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.kind).toBe("overlap");
      if (r.kind === "overlap") expect(r.conflictWith).toBeDefined();
    }
  });
  it("returns overlap when default requested 09:30–10:00 overlaps 10:00 boundary? no — adjacent", () => {
    // 09:30–10:00 ends exactly when 10:00–11:00 starts => NOT an overlap
    const r = checkAvailability("09:30", "10:00", bookings);
    expect(r.ok).toBe(true);
  });
  it("returns ok for a clearly available slot", () => {
    const r = checkAvailability("13:00", "14:00", bookings);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.durationMinutes).toBe(60);
  });
  it("returns validation error for reversed times", () => {
    const r = checkAvailability("12:00", "09:00", bookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kind).toBe("reversed");
  });
  it("returns validation error for empty inputs", () => {
    const r = checkAvailability("", "", bookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kind).toBe("empty_start");
  });
});

describe("getAvailabilitySlots", () => {
  it("returns free slots around bookings across a full day", () => {
    const slots = getAvailabilitySlots(bookings, 0, 24 * 60);
    // Expect: 00:00–10:00 and 11:00–24:00
    expect(slots).toEqual([
      { start: "00:00", end: "10:00" },
      { start: "11:00", end: "24:00" },
    ]);
  });
  it("returns a single full-day slot when no bookings", () => {
    const slots = getAvailabilitySlots([], 0, 24 * 60);
    expect(slots).toEqual([{ start: "00:00", end: "24:00" }]);
  });
  it("handles multiple bookings and merges adjacent gaps", () => {
    const many: Booking[] = [
      { id: "a", start: "09:00", end: "10:00", bookedBy: "x", purpose: "y" },
      { id: "b", start: "10:00", end: "11:00", bookedBy: "x", purpose: "y" },
      { id: "c", start: "14:00", end: "15:00", bookedBy: "x", purpose: "y" },
    ];
    const slots = getAvailabilitySlots(many, 8 * 60, 18 * 60);
    expect(slots).toEqual([
      { start: "08:00", end: "09:00" },
      { start: "11:00", end: "14:00" },
      { start: "15:00", end: "18:00" },
    ]);
  });
});
describe("checkRoomAvailability - duration limit (Issue #2)", () => {
  const base = { start: "13:00", bookings, blocked: false, nowMinutes: 8 * 60 };

  it("rejects 0 minutes", () => {
    const r = checkRoomAvailability({ ...base, durationMinutes: 0 });
    expect(r.available).toBe(false);
    expect(r.reason).toBe("ZERO_DURATION");
  });

  it("accepts exactly 120 minutes", () => {
    const r = checkRoomAvailability({ ...base, durationMinutes: 120 });
    expect(r.available).toBe(true);
    expect(r.reason).toBe("OK");
    expect(r.end).toBe("15:00");
  });

  it("rejects 121 minutes with a message showing the limit and the entered value", () => {
    const r = checkRoomAvailability({ ...base, durationMinutes: 121 });
    expect(r.available).toBe(false);
    expect(r.reason).toBe("DURATION_TOO_LONG");
    expect(r.message).toContain("120");
    expect(r.message).toContain("121");
  });

  it("does not modify existing bookings", () => {
    const before = JSON.stringify(bookings);
    checkRoomAvailability({ ...base, durationMinutes: 121 });
    expect(JSON.stringify(bookings)).toBe(before);
  });
});
