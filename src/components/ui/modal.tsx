"use client";

import { type ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  className?: string;
};

export function Modal({ children, className, description, isOpen, onClose, title }: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-navy-950/80 px-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={onClose}
    >
      <section
        aria-modal="true"
        className={cn(
          "w-full max-w-xl rounded-xl border border-white/10 bg-navy-900 p-6 text-start text-body-copy shadow-2xl",
          className,
        )}
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="grid gap-2">
            <h2 className="font-heading text-2xl font-bold">{title}</h2>
            {description ? <p className="text-sm leading-6 text-body-copy/75">{description}</p> : null}
          </div>
          <Button aria-label="إغلاق" className="h-10 w-10 shrink-0 px-0" onClick={onClose} variant="ghost">
            <X aria-hidden="true" size={20} />
          </Button>
        </div>
        {children}
      </section>
    </div>
  );
}
