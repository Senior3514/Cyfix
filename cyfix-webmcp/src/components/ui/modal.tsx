"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Modal({ open, onClose, title, children, className }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      data-modal-overlay
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
    >
      <div data-modal-backdrop className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <div
        data-modal-panel
        role="dialog"
        aria-modal="true"
        className={cn(
          // Full-width sheet anchored to the bottom on a phone; a centred
          // dialog once there is room for one.
          "glass-panel relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto rounded-t-[28px] backdrop-blur-2xl sm:max-h-[85vh] sm:rounded-[22px]",
          className,
        )}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/[0.07] bg-graphite-900/70 px-5 py-4 backdrop-blur-xl sm:px-7 sm:py-5">
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="-m-1 shrink-0 rounded-md p-2.5 text-graphite-500 hover:bg-graphite-800 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <div className="min-w-0 p-5 sm:p-7">{children}</div>
      </div>
    </div>
  );
}
