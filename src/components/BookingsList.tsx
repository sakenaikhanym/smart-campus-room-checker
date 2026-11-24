import { CalendarDays } from "lucide-react";
import type { Booking } from "@/lib/types";

export function BookingsList({ bookings }: { bookings: Booking[] }) {
  return (
    <div className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card transition-shadow duration-300 ease-smooth hover:shadow-soft-lg">
      <div className="mb-4 flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-rose-400" />
        <h3 className="text-lg font-bold text-ink">Existing Bookings</h3>
      </div>

      {bookings.length === 0 ? (
        <p className="rounded-xl bg-blush-50 p-4 text-sm text-ink-500">
          No bookings for this room today.
        </p>
      ) : (
        <ul className="divide-y divide-blush-200">
          {bookings.map((b) => (
            <li
              key={b.id}
              className="group flex flex-wrap items-center justify-between gap-2 py-3.5 transition-colors duration-200 hover:bg-blush-50/60"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-16 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-rose-300 to-lavender-300 text-white shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-white/80">
                    Time
                  </span>
                  <span className="text-xs font-bold tabular-nums">
                    {b.start}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-ink">{b.purpose}</p>
                  <p className="text-xs text-ink-400">
                    {b.start}–{b.end} · {b.bookedBy}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold text-rose-700 transition-colors duration-200 group-hover:bg-rose-200">
                ends {b.end}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
