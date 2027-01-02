"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import type { ActionResult } from "@/app/dashboard/actions";

const buttonClassName =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:opacity-60";

/** Asks once more before deleting, because a deleted item cannot be restored. */
export function DeleteButton({ label, onDelete }: { label: string; onDelete: () => Promise<ActionResult> }) {
  const [isAsking, setIsAsking] = useState(false);
  const [error, setError] = useState("");
  const [isDeleting, startDeleting] = useTransition();

  if (!isAsking) {
    return (
      <button aria-label={label} className={`${buttonClassName} text-red-700 hover:bg-red-50`} onClick={() => setIsAsking(true)} type="button">
        <Trash2 aria-hidden="true" size={18} />
        حذف
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        autoFocus
        className={`${buttonClassName} bg-red-600 text-white hover:bg-red-700`}
        disabled={isDeleting}
        onClick={() => startDeleting(async () => setError((await onDelete()).error))}
        type="button"
      >
        {isDeleting ? "نحذف..." : "احذف نهائيًا"}
      </button>
      <button className={`${buttonClassName} hover:bg-slate-100`} disabled={isDeleting} onClick={() => setIsAsking(false)} type="button">
        تراجع
      </button>
      <p className="w-full text-xs font-bold text-red-700 empty:hidden" role="alert">
        {error}
      </p>
    </div>
  );
}
