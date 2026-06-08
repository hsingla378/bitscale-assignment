"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
}

const TOAST_TRANSITION = { duration: 0.2, ease: [0.4, 0, 0.2, 1] as const };

export function Toast({ message, visible, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={TOAST_TRANSITION}
          className="fixed bottom-6 left-1/2 z-[80] flex w-[min(92vw,360px)] -translate-x-1/2 items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-3 shadow-lg"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-[var(--accent)]"
            strokeWidth={1.75}
          />
          <p className="flex-1 text-sm font-medium text-zinc-800">{message}</p>
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
