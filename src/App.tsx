import { useMemo, useState } from "react";
import { Building2, FlaskConical, GraduationCap } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { BookingsList } from "@/components/BookingsList";
import { CurrentTimeCard, useNow } from "@/components/CurrentTimeCard";
import { RoomCard } from "@/components/RoomCard";
import { StatusMessage, type Status } from "@/components/StatusMessage";
import { Timeline } from "@/components/Timeline";
import { checkRoomAvailability, type CheckOutcome } from "@/lib/availability";
import type { Booking, Room } from "@/lib/types";

const ROOM: Room = {
  id: "a-201",
  name: "A-201",
  building: "Science Block",
  capacity: 40,
};

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "b1",
    start: "10:00",
    end: "11:00",
    bookedBy: "Dr. Patel",
    purpose: "Faculty meeting",
  },
];

const TEST_MODE_NOW_MINUTES = 8 * 60; // fixed reference time 08:00
const DEFAULT_START = "13:00";
const DEFAULT_DURATION = 60;

export default function App() {
  const now = useNow();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const [bookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [start, setStart] = useState(DEFAULT_START);
  const [duration, setDuration] = useState(DEFAULT_DURATION);
  const [blocked, setBlocked] = useState(false);
  const [testMode, setTestMode] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: null, message: "" });
  const [lastChecked, setLastChecked] = useState<{
    start: string;
    end: string;
    ok: boolean;
  } | null>(null);

  const referenceMinutes = testMode ? TEST_MODE_NOW_MINUTES : nowMinutes;
  const referenceLabel = testMode ? "08:00" : undefined;

  const outcome: CheckOutcome = useMemo(
    () =>
      checkRoomAvailability({
        start,
        durationMinutes: duration,
        bookings,
        blocked,
        nowMinutes: referenceMinutes,
      }),
    [start, duration, blocked, referenceMinutes, bookings],
  );

  function handleCheck() {
    const result = checkRoomAvailability({
      start,
      durationMinutes: duration,
      bookings,
      blocked,
      nowMinutes: referenceMinutes,
    });
    setStatus({ kind: result.available ? "success" : "error", message: result.message });
    setLastChecked({ start, end: result.end, ok: result.available });
  }

  function handleReset() {
    setStart(DEFAULT_START);
    setDuration(DEFAULT_DURATION);
    setBlocked(false);
    setStatus({ kind: null, message: "" });
    setLastChecked(null);
  }

  function toggleTestMode() {
    setTestMode((prev) => {
      const next = !prev;
      setStatus({ kind: null, message: "" });
      setLastChecked(null);
      if (!next) {
        setStart(DEFAULT_START);
        setDuration(DEFAULT_DURATION);
        setBlocked(false);
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-blush-50 bg-gradient-to-br from-blush-50 via-white to-lavender-50 text-ink">
      {/* Header */}
      <header className="bg-gradient-to-r from-blush-100 via-rose-200 to-lavender-200 text-ink shadow-soft">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/60 shadow-sm transition-transform duration-300 ease-smooth hover:scale-105">
              <GraduationCap className="h-6 w-6 text-rose-500" />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
                Smart Campus Room Availability Checker
              </h1>
              <p className="text-xs text-ink-500 sm:text-sm">
                Check and book study spaces in real time
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-white/50 px-4 py-2 text-xs font-semibold text-rose-700 shadow-sm sm:flex">
            <Building2 className="h-4 w-4 text-rose-400" />
            {ROOM.building}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {testMode && (
          <div
            role="status"
            className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-lavender-200 bg-lavender-50 p-4 text-sm text-ink"
          >
            <FlaskConical className="h-5 w-5 flex-shrink-0 text-lavender-500" aria-hidden="true" />
            <p className="font-medium leading-relaxed">
              Test mode is on. The current time is fixed to 08:00 so results are
              reproducible. Turn it off to use the real time.
            </p>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left column: room + time */}
          <div className="space-y-6 lg:col-span-1">
            <RoomCard room={ROOM} bookingCount={bookings.length} />
            <CurrentTimeCard testMode={testMode} testNowMinutes={TEST_MODE_NOW_MINUTES} />
          </div>

          {/* Right column: form + timeline + bookings */}
          <div className="space-y-6 lg:col-span-2">
            <BookingForm
              start={start}
              end={outcome.end}
              duration={duration}
              blocked={blocked}
              testMode={testMode}
              status={status}
              onStartChange={setStart}
              onDurationChange={setDuration}
              onBlockedChange={setBlocked}
              onTestModeToggle={toggleTestMode}
              onCheck={handleCheck}
              onReset={handleReset}
            />

            <Timeline
              bookings={bookings}
              pendingStart={lastChecked?.start ?? start}
              pendingEnd={lastChecked?.end ?? outcome.end}
              pendingOk={lastChecked !== null ? lastChecked.ok : outcome.available}
              nowMinutes={referenceMinutes}
            />

            <StatusMessage status={status} />

            <BookingsList bookings={bookings} />
          </div>
        </div>

        <footer className="mt-10 border-t border-blush-200 pt-6 text-center text-xs text-ink-400">
          Smart Campus · Room availability checks run entirely in your browser.
        </footer>
      </main>
    </div>
  );
}
