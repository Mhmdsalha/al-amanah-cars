"use client";

import { useState, useTransition } from "react";
import type { ActionResult } from "@/app/dashboard/actions";

type StatusSelectProps<Status extends string> = {
  label: string;
  labels: Record<Status, string>;
  onSave: (status: Status) => Promise<ActionResult>;
  value: Status;
};

export function StatusSelect<Status extends string>({ label, labels, onSave, value }: StatusSelectProps<Status>) {
  const [error, setError] = useState("");
  const [isSaving, startSaving] = useTransition();

  return (
    <div className="grid gap-1">
      <select
        aria-label={label}
        className="min-h-11 rounded-full border border-slate-300 bg-white px-4 text-sm font-bold text-navy-950 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-60 [color-scheme:light]"
        disabled={isSaving}
        onChange={(event) => {
          const status = event.target.value as Status;

          startSaving(async () => setError((await onSave(status)).error));
        }}
        value={value}
      >
        {(Object.entries(labels) as Array<[Status, string]>).map(([status, text]) => (
          <option key={status} value={status}>
            {text}
          </option>
        ))}
      </select>
      <p className="text-xs font-bold text-red-700 empty:hidden" role="alert">
        {error}
      </p>
    </div>
  );
}
