"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, Compass, Sparkles, X } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";

export function ToastNotification() {
  const { toasts, dismissToast } = useVoyage();

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed bottom-20 right-4 z-[90] flex w-full max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon =
            toast.tone === "success"
              ? CheckCircle2
              : toast.tone === "error"
              ? AlertTriangle
              : toast.tone === "treasure"
              ? Sparkles
              : Compass;

          const borderTone =
            toast.tone === "success"
              ? "border-emerald-400/40 bg-emerald-950/90"
              : toast.tone === "error"
              ? "border-rose-400/45 bg-rose-950/90"
              : toast.tone === "treasure"
              ? "border-amber-400/60 bg-amber-950/90"
              : "border-sky-400/35 bg-slate-950/90";

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm text-slate-100 shadow-2xl backdrop-blur-md ${borderTone}`}
              role="status"
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-tight text-white">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{toast.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
