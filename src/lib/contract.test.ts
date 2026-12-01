import { describe, expect, it } from "vitest";
import { checkRoomAvailability } from "./availability";
import type { Booking } from "./types";

// Common contract (common-contract.md) test cases T1–T8.
// Fixed reference time: now = 08:00 (480 minutes).

const bookings: Booking[] = [
  { id: "1", start: "10:00", end: "11:00", bookedBy: "Dr. Patel", purpose: "Faculty meeting" },
];

const NOW = 8 * 60;

function check(start: string, durationMinutes: number, blocked = false) {
  return checkRoomAvailability({
    start,
    durationMinutes,
    bookings,
    blocked,
    nowMinutes: NOW,
  });
}

describe("Common contract test cases", () => {
  it("T1: valid free interval is available", () => {
    const r = check("13:00", 60);
    expect(r.available).toBe(true);
    expect(r.reason).toBe("OK");
    expect(r.end).toBe("14:00");
    expect(r.message).toContain("available");
  });

  it("T2: overlapping booking is unavailable", () => {
    const r = check("10:30", 30);
    expect(r.available).toBe(false);
    expect(r.reason).toBe("OVERLAP");
    expect(r.message).toContain("10:00–11:00");
    expect(r.conflictWith).toBeDefined();
  });

  it("T3: blocked room is unavailable", () => {
    const r = check("13:00", 30, true);
    expect(r.available).toBe(false);
    expect(r.reason).toBe("BLOCKED");
    expect(r.message).toContain("blocked");
  });

  it("T4: duration = 0 is rejected", () => {
    const r = check("13:00", 0);
    expect(r.available).toBe(false);
    expect(r.reason).toBe("ZERO_DURATION");
  });

  it("T5: duration = 121 minutes is rejected", () => {
    const r = check("13:00", 121);
    expect(r.available).toBe(false);
    expect(r.reason).toBe("DURATION_TOO_LONG");
  });

  it("T5b: 121 minutes message shows the limit and the entered value", () => {
    const r = check("13:00", 121);
    expect(r.message).toContain("120");
    expect(r.message).toContain("121");
  });
  
  it("T6: past start time is rejected", () => {
    const r = check("07:00", 30);
    expect(r.available).toBe(false);
    expect(r.reason).toBe("PAST_START");
  });

  it("T7: adjacent non-overlapping interval is available (boundary-exclusive)", () => {
    const r = check("11:00", 60);
    expect(r.available).toBe(true);
    expect(r.reason).toBe("OK");
    expect(r.end).toBe("12:00");
  });

  it("T8: checks never modify existing bookings", () => {
    const snapshot = bookings.map((b) => ({ ...b }));
    check("13:00", 60);
    check("10:30", 30);
    check("13:00", 30, true);
    check("13:00", 0);
    check("13:00", 121);
    check("07:00", 30);
    check("11:00", 60);
    expect(bookings).toEqual(snapshot);
    expect(bookings).toHaveLength(1);
    expect(bookings[0]).toEqual({
      id: "1",
      start: "10:00",
      end: "11:00",
      bookedBy: "Dr. Patel",
      purpose: "Faculty meeting",
    });
  });
});
