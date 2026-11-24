import { AlertCircle, CheckCircle2 } from "lucide-react";

export type StatusKind = "success" | "error" | null;

export interface Status {
  kind: StatusKind;
  message: string;
}

export function StatusMessage({ status }: { status: Status }) {
  if (!status.kind) return null;
  const isSuccess = status.kind === "success";
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-start gap-3 rounded-2xl border p-4 text-sm transition-colors duration-200 ${
        isSuccess
          ? "border-mint-200 bg-mint-100 text-mint-600"
          : "border-rose-200 bg-rose-100 text-rose-700"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint-500" />
      ) : (
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-500" />
      )}
      <p className="font-medium leading-relaxed">{status.message}</p>
    </div>
  );
}
