import { useNowMinutes } from "./CurrentTimeCard";
import { timeToMinutes } from "@/lib/availability";
import type { Booking } from "@/lib/types";

interface TimelineProps {
  bookings: Booking[];
  pendingStart?: string;
  pendingEnd?: string;
  pendingOk?: boolean;
  nowMinutes?: number;
}

const HOURS = Array.from({ length: 25 }, (_, i) => i); // 0..24

export function Timeline({
  bookings,
  pendingStart,
  pendingEnd,
  pendingOk,
  nowMinutes,
}: TimelineProps) {
  const liveNowMin = useNowMinutes();
  const nowMin = nowMinutes ?? liveNowMin;
  const nowPct = (nowMin / 1440) * 100;

  return (
    <div className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card transition-shadow duration-300 ease-smooth hover:shadow-soft-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-ink">24-Hour Schedule</h3>
        <div className="flex flex-wrap items-center gap-4 text-xs text-ink-500">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-gradient-to-r from-rose-300 to-lavender-300" />
            Booked
          </span>
          {pendingStart && pendingEnd && (
            <span
              className={`flex items-center gap-1.5 ${
                pendingOk ? "text-mint-600" : "text-rose-600"
              }`}
            >
              <span
                className={`h-3 w-3 rounded border ${
                  pendingOk
                    ? "border-mint-500 bg-mint-200"
                    : "border-rose-500 bg-rose-200"
                }`}
              />
              Your request
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-0.5 bg-rose-500" />
            Now
          </span>
        </div>
      </div>

      <div className="relative h-28 w-full overflow-hidden rounded-2xl bg-blush-50">
        {/* hour gridlines */}
        {HOURS.map((h) => (
          <div
            key={h}
            className="absolute top-0 bottom-0 border-l border-blush-200/60"
            style={{ left: `${(h / 24) * 100}%` }}
          />
        ))}

        {/* existing bookings */}
        {bookings.map((b) => {
          const s = (timeToMinutes(b.start) / 1440) * 100;
          const e = (timeToMinutes(b.end) / 1440) * 100;
          return (
            <div
              key={b.id}
              className="absolute top-3 bottom-3 rounded-lg bg-gradient-to-r from-rose-300 to-lavender-300 px-1.5 text-[10px] font-semibold text-white shadow-sm"
              style={{ left: `${s}%`, width: `${e - s}%` }}
              title={`${b.start}–${b.end}: ${b.purpose}`}
            >
              <span className="truncate">{b.start}</span>
            </div>
          );
        })}

        {/* pending request preview */}
        {pendingStart && pendingEnd && (
          (() => {
            const s = (timeToMinutes(pendingStart) / 1440) * 100;
            const e = (timeToMinutes(pendingEnd) / 1440) * 100;
            return (
              <div
                className={`absolute top-12 bottom-3 rounded-lg border-2 border-dashed transition-colors duration-200 ${
                  pendingOk
                    ? "border-mint-500 bg-mint-200/70"
                    : "border-rose-500 bg-rose-200/70"
                } px-1.5 text-[10px] font-semibold`}
                style={{ left: `${s}%`, width: `${Math.max(e - s, 0.5)}%` }}
                title={`Requested: ${pendingStart}–${pendingEnd}`}
              />
            );
          })()
        )}

        {/* now marker */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-rose-500"
          style={{ left: `${nowPct}%` }}
          aria-hidden="true"
        >
          <span className="absolute -top-0.5 -translate-x-1/2 rounded-sm bg-rose-500 px-1 text-[9px] font-bold text-white">
            NOW
          </span>
        </div>
      </div>

      {/* hour labels */}
      <div className="relative mt-1 h-4 w-full text-[10px] text-ink-400">
        {HOURS.filter((h) => h % 3 === 0).map((h) => (
          <span
            key={h}
            className="absolute -translate-x-1/2 tabular-nums"
            style={{ left: `${(h / 24) * 100}%` }}
          >
            {String(h).padStart(2, "0")}:00
          </span>
        ))}
      </div>
    </div>
  );
}
