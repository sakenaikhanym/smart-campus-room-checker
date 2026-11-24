import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { minutesToTime, timeToMinutes } from "@/lib/availability";

export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function useNowMinutes(testMode = false, testNowMinutes = 0): number {
  const now = useNow();
  if (testMode) return testNowMinutes;
  return timeToMinutes(`${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`);
}

function formatClock(d: Date): string {
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function CurrentTimeCard({
  testMode = false,
  testNowMinutes = 0,
}: {
  testMode?: boolean;
  testNowMinutes?: number;
}) {
  const now = useNow();
  const nowMinutes = testMode
    ? testNowMinutes
    : now.getHours() * 60 + now.getMinutes();
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-blush-200 bg-white/90 p-5 shadow-card transition-shadow duration-300 ease-smooth hover:shadow-soft-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-300 to-lavender-300 text-white shadow-sm">
        <Clock className="h-6 w-6" />
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
          {testMode ? "Fixed Test Time" : "Current Time"}
        </p>
        {testMode ? (
          <>
            <p className="text-2xl font-bold text-ink tabular-nums">08:00</p>
            <p className="text-sm text-ink-500">Fixed reference time for tests</p>
            <p className="mt-1 text-xs text-ink-300">
              Real time: {formatClock(now)} · Day position: {minutesToTime(nowMinutes)} (24h)
            </p>
          </>
        ) : (
          <>
            <p className="text-2xl font-bold text-ink tabular-nums">
              {formatClock(now)}
            </p>
            <p className="text-sm text-ink-500">{formatDate(now)}</p>
            <p className="mt-1 text-xs text-ink-300">
              Day position: {minutesToTime(nowMinutes)} (24h)
            </p>
          </>
        )}
      </div>
    </div>
  );
}
