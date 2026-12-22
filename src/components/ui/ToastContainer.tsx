"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, removeToast } = useKiFarma();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const iconConfig = {
          success: {
            icon: CheckCircle2,
            bg: "bg-emerald-500",
            border: "border-emerald-200",
            bgLight: "bg-emerald-50",
            textTitle: "text-emerald-900",
            textBody: "text-emerald-700",
          },
          error: {
            icon: AlertCircle,
            bg: "bg-rose-500",
            border: "border-rose-200",
            bgLight: "bg-rose-50",
            textTitle: "text-rose-900",
            textBody: "text-rose-700",
          },
          warning: {
            icon: AlertTriangle,
            bg: "bg-amber-500",
            border: "border-amber-200",
            bgLight: "bg-amber-50",
            textTitle: "text-amber-900",
            textBody: "text-amber-700",
          },
          info: {
            icon: Info,
            bg: "bg-teal-500",
            border: "border-teal-200",
            bgLight: "bg-teal-50",
            textTitle: "text-teal-900",
            textBody: "text-teal-700",
          },
        };

        const config = iconConfig[toast.type] || iconConfig.info;
        const Icon = config.icon;

        return (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border border-white/80 shadow-elevated bg-white/75 backdrop-blur-xl transition-all duration-300 transform translate-y-0",
              config.border
            )}
          >
            <div className={cn("p-1.5 rounded-lg text-white shrink-0 mt-0.5", config.bg)}>
              <Icon className="w-4 h-4" />
            </div>

            <div className="flex-1 min-w-0">
              <h5 className={cn("text-sm font-semibold", config.textTitle)}>{toast.title}</h5>
              <p className={cn("text-xs mt-0.5 leading-relaxed text-slate-600")}>{toast.message}</p>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
              aria-label="Fechar notificação"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
