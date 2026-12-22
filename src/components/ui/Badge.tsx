import React from "react";
import { ReservationStatus, PharmacyStatus, PrescriptionStatus } from "@/types";
import { getReservationStatusInfo, getPharmacyStatusInfo, getPrescriptionStatusInfo, cn } from "@/lib/utils";

interface StatusBadgeProps {
  type: "reservation" | "pharmacy" | "prescription" | "stock" | "custom";
  status?: string;
  label?: string;
  variant?: "emerald" | "blue" | "amber" | "rose" | "purple" | "slate" | "teal";
  className?: string;
  size?: "sm" | "md";
}

export function Badge({ type, status, label, variant = "slate", className, size = "md" }: StatusBadgeProps) {
  let displayLabel = label || status || "";
  let bgClass = "bg-slate-100";
  let textClass = "text-slate-700";
  let borderClass = "border-slate-200";
  let dotClass = "bg-slate-400";

  if (type === "reservation" && status) {
    const info = getReservationStatusInfo(status as ReservationStatus);
    displayLabel = label || info.label;
    bgClass = info.bg;
    textClass = info.text;
    borderClass = info.border;
    dotClass = info.dot;
  } else if (type === "pharmacy" && status) {
    const info = getPharmacyStatusInfo(status as PharmacyStatus);
    displayLabel = label || info.label;
    bgClass = info.bg;
    textClass = info.text;
    borderClass = info.border;
    dotClass = info.dot;
  } else if (type === "prescription" && status) {
    const info = getPrescriptionStatusInfo(status as PrescriptionStatus);
    displayLabel = label || info.label;
    bgClass = info.bg;
    textClass = info.text;
    borderClass = info.border;
    dotClass = info.dot;
  } else if (type === "stock") {
    if (status === "OUT_OF_STOCK" || status === "0") {
      displayLabel = "Esgotado";
      bgClass = "bg-red-50";
      textClass = "text-red-700";
      borderClass = "border-red-200";
      dotClass = "bg-red-500";
    } else if (status === "LOW_STOCK") {
      displayLabel = "Baixo ⚠️";
      bgClass = "bg-emerald-50";
      textClass = "text-emerald-700";
      borderClass = "border-emerald-200";
      dotClass = "bg-emerald-500";
    } else {
      displayLabel = "Em Stock";
      bgClass = "bg-emerald-50";
      textClass = "text-emerald-700";
      borderClass = "border-emerald-200";
      dotClass = "bg-emerald-500";
    }
  } else if (type === "custom") {
    const variants = {
      emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
      blue: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
      amber: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
      rose: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", dot: "bg-red-500" },
      purple: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
      teal: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
      slate: { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200", dot: "bg-slate-400" },
    };
    const v = variants[variant] || variants.slate;
    bgClass = v.bg;
    textClass = v.text;
    borderClass = v.border;
    dotClass = v.dot;
  }

  const sizeClasses = size === "sm" ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[10px] font-medium";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border transition-colors",
        bgClass,
        textClass,
        borderClass,
        sizeClasses,
        className
      )}
    >
      <span className={cn("h-1 w-1 rounded-full shrink-0", dotClass)} />
      <span className="whitespace-nowrap">{displayLabel}</span>
    </span>
  );
}
