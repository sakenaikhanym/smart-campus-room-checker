import { AlertCircle, CheckCircle2, Clock, FlaskConical, Timer } from "lucide-react";
import type { Status } from "./StatusMessage";

interface BookingFormProps {
  start: string;
  end: string;
  duration: number;
  blocked: boolean;
  testMode: boolean;
  status: Status;
  onStartChange: (v: string) => void;
  onDurationChange: (v: number) => void;
  onBlockedChange: (v: boolean) => void;
  onTestModeToggle: () => void;
  onCheck: () => void;
  onReset: () => void;
}

export function BookingForm({
  start,
  end,
  duration,
  blocked,
  testMode,
  status,
  onStartChange,
  onDurationChange,
  onBlockedChange,
  onTestModeToggle,
  onCheck,
  onReset,
}: BookingFormProps) {
  return (
        <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onCheck();
      }}
      className="rounded-3xl border border-blush-200 bg-white p-6 shadow-card transition-shadow duration-300 ease-smooth hover:shadow-soft-lg"
      aria-labelledby="check-heading"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-rose-400" />
          <h3 id="check-heading" className="text-lg font-bold text-ink">
            Check Availability
          </h3>
        </div>
        <label
          className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
            testMode
              ? "border-lavender-300 bg-lavender-100 text-lavender-700"
              : "border-blush-200 bg-blush-50 text-ink-500 hover:border-lavender-300 hover:text-lavender-600"
          }`}
        >
          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
          Test mode (08:00)
          <input
            type="checkbox"
            checked={testMode}
            onChange={onTestModeToggle}
            className="sr-only"
            aria-label="Toggle test mode with fixed reference time 08:00"
          />
          <span
            aria-hidden="true"
            className={`relative h-4 w-8 rounded-full transition-colors duration-200 ${
              testMode ? "bg-lavender-400" : "bg-blush-200"
            }`}
          >
            <span
              className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all duration-200 ${
                testMode ? "left-4.5" : "left-0.5"
              }`}
              style={{ left: testMode ? "18px" : "2px" }}
            />
          </span>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="start-time"
            className="mb-1.5 block text-sm font-semibold text-ink-500"
          >
            Start time
          </label>
          <input
            id="start-time"
            type="time"
            value={start}
            onChange={(e) => onStartChange(e.target.value)}
            className="w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3 py-2.5 text-ink outline-none transition duration-200 ease-smooth focus:border-rose-400 focus:bg-white focus:ring-2 focus:ring-rose-200"
            aria-describedby="start-help"
          />
          <p id="start-help" className="mt-1 text-xs text-ink-300">
            24-hour format (HH:MM), must be in the future
          </p>
        </div>
        <div>
          <label
            htmlFor="duration"
            className="mb-1.5 block text-sm font-semibold text-ink-500"
          >
            Duration (minutes)
          </label>
          <input
            id="duration"
            type="number"
            min={1}
            max={120}
            step={1}
            value={duration}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              onDurationChange(Number.isNaN(parsed) ? 0 : parsed);
            }}
            className="w-full rounded-xl border border-blush-200 bg-blush-50/50 px-3 py-2.5 text-ink outline-none transition duration-200 ease-smooth focus:border-rose-400 focus:bg-white focus:ring-2 focus:ring-rose-200"
            aria-describedby="duration-help"
          />
          <p id="duration-help" className="mt-1 text-xs text-ink-300">
            1–120 minutes
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div
          className="flex items-center gap-2 rounded-xl bg-blush-100 p-3 text-sm"
          role="group"
          aria-label="Room status"
        >
          <span className="text-ink-500">Room status:</span>
          <button
            type="button"
            aria-pressed={!blocked}
            onClick={() => onBlockedChange(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition duration-200 ease-smooth focus:outline-none focus:ring-2 focus:ring-rose-300 ${
              !blocked
                ? "bg-mint-500 text-white shadow-sm"
                : "bg-white text-ink-500 hover:bg-mint-100"
            }`}
          >
            Open
          </button>
          <button
            type="button"
            aria-pressed={blocked}
            onClick={() => onBlockedChange(true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition duration-200 ease-smooth focus:outline-none focus:ring-2 focus:ring-rose-300 ${
              blocked
                ? "bg-rose-600 text-white shadow-sm"
                : "bg-white text-ink-500 hover:bg-rose-100"
            }`}
          >
            Blocked
          </button>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-blush-100 p-3 text-sm">
          <Timer className="h-4 w-4 text-rose-500" />
          <span className="text-ink-500">Requested:</span>
          <span className="font-semibold text-ink tabular-nums">
            {start || "--:--"} – {end || "--:--"}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-rose-400 to-rose-500 px-5 py-2.5 font-semibold text-white shadow-soft transition duration-200 ease-smooth hover:from-rose-500 hover:to-rose-600 hover:shadow-soft-lg focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-offset-2"
        >
          Check Availability
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-blush-200 bg-white px-5 py-2.5 font-semibold text-ink-500 transition duration-200 ease-smooth hover:border-rose-300 hover:bg-blush-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-200"
        >
          Reset to Default
        </button>
      </div>

      <div className="mt-4">
        {status.kind && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              status.kind === "success"
                ? "border-mint-200 bg-mint-100 text-mint-600"
                : "border-rose-200 bg-rose-100 text-rose-700"
            }`}
          >
            {status.kind === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint-500" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-500" />
            )}
            <p className="font-medium leading-relaxed">{status.message}</p>
          </div>
        )}
      </div>
    </form>
  );
}
