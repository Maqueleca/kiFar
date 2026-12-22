import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { ReservationStatus, PharmacyStatus, PrescriptionStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formata um valor numérico para a moeda de Angola (Kwanza - Kz)
 * Ex: 2500 -> "2.500,00 Kz"
 */
export function formatKz(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) return "0,00 Kz";
  return new Intl.NumberFormat("pt-AO", {
    style: "currency",
    currency: "AOA",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(amount)
    .replace("AOA", "Kz");
}

/**
 * Formata uma data ISO para visualização amigável
 * Ex: "2026-08-18T10:30:00Z" -> "18/08/2026 às 10:30"
 */
export function formatDateTime(dateStr: string): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} às ${hours}:${minutes}`;
}

export function formatDateOnly(dateStr: string): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Retorna cores e rótulos amigáveis para estados de reserva
 */
export function getReservationStatusInfo(status: ReservationStatus): {
  label: string;
  bg: string;
  text: string;
  border: string;
  dot: string;
} {
  switch (status) {
    case "PENDING":
      return {
        label: "Pendente",
        bg: "bg-amber-50",
        text: "text-amber-800",
        border: "border-amber-200",
        dot: "bg-amber-500",
      };
    case "CONFIRMED":
      return {
        label: "Confirmada",
        bg: "bg-mint-50",
        text: "text-forest-800",
        border: "border-mint-200",
        dot: "bg-mint-500",
      };
    case "PROCESSING":
      return {
        label: "Em Preparação",
        bg: "bg-teal-50",
        text: "text-teal-800",
        border: "border-teal-200",
        dot: "bg-teal-500",
      };
    case "READY":
      return {
        label: "Pronta",
        bg: "bg-emerald-50",
        text: "text-emerald-800",
        border: "border-emerald-200",
        dot: "bg-emerald-500",
      };
    case "COMPLETED":
      return {
        label: "Concluída",
        bg: "bg-mint-50",
        text: "text-forest-800",
        border: "border-mint-200",
        dot: "bg-forest-600",
      };
    case "CANCELLED":
      return {
        label: "Cancelada",
        bg: "bg-slate-100",
        text: "text-slate-600",
        border: "border-slate-200",
        dot: "bg-slate-400",
      };
    case "REJECTED":
      return {
        label: "Rejeitada",
        bg: "bg-rose-50",
        text: "text-rose-700",
        border: "border-rose-200",
        dot: "bg-rose-500",
      };
    case "EXPIRED":
      return {
        label: "Expirada",
        bg: "bg-slate-100",
        text: "text-slate-600",
        border: "border-slate-200",
        dot: "bg-slate-400",
      };
    default:
      return {
        label: status,
        bg: "bg-slate-100",
        text: "text-slate-700",
        border: "border-slate-200",
        dot: "bg-slate-400",
      };
  }
}

/**
 * Cores e rótulos para estados da farmácia
 */
export function getPharmacyStatusInfo(status: PharmacyStatus): {
  label: string;
  bg: string;
  text: string;
  border: string;
  dot: string;
} {
  switch (status) {
    case "APPROVED":
      return {
        label: "Ativa",
        bg: "bg-mint-50",
        text: "text-forest-800",
        border: "border-mint-200",
        dot: "bg-forest-600",
      };
    case "PENDING":
      return {
        label: "Pendente",
        bg: "bg-amber-50",
        text: "text-amber-800",
        border: "border-amber-200",
        dot: "bg-amber-500",
      };
    case "UNDER_REVIEW":
      return {
        label: "Em Análise",
        bg: "bg-teal-50",
        text: "text-teal-800",
        border: "border-teal-200",
        dot: "bg-teal-500",
      };
    case "SUSPENDED":
      return {
        label: "Suspensa",
        bg: "bg-rose-50",
        text: "text-rose-700",
        border: "border-rose-200",
        dot: "bg-rose-500",
      };
    case "REJECTED":
      return {
        label: "Rejeitada",
        bg: "bg-slate-100",
        text: "text-slate-600",
        border: "border-slate-200",
        dot: "bg-slate-400",
      };
    default:
      return {
        label: status,
        bg: "bg-slate-100",
        text: "text-slate-700",
        border: "border-slate-200",
        dot: "bg-slate-400",
      };
  }
}

/**
 * Cores e rótulos para estados de receitas
 */
export function getPrescriptionStatusInfo(status: PrescriptionStatus): {
  label: string;
  bg: string;
  text: string;
  border: string;
  dot: string;
} {
  switch (status) {
    case "RECEIVED":
      return {
        label: "Recebida",
        bg: "bg-amber-50",
        text: "text-amber-800",
        border: "border-amber-200",
        dot: "bg-amber-500",
      };
    case "UNDER_REVIEW":
      return {
        label: "Em Análise",
        bg: "bg-teal-50",
        text: "text-teal-800",
        border: "border-teal-200",
        dot: "bg-teal-500",
      };
    case "APPROVED":
      return {
        label: "Aprovada",
        bg: "bg-mint-50",
        text: "text-forest-800",
        border: "border-mint-200",
        dot: "bg-forest-600",
      };
    case "REJECTED":
      return {
        label: "Rejeitada",
        bg: "bg-rose-50",
        text: "text-rose-700",
        border: "border-rose-200",
        dot: "bg-rose-500",
      };
    case "COMPLETED":
      return {
        label: "Concluída",
        bg: "bg-mint-50",
        text: "text-forest-800",
        border: "border-mint-200",
        dot: "bg-forest-600",
      };
    default:
      return {
        label: status,
        bg: "bg-slate-100",
        text: "text-slate-700",
        border: "border-slate-200",
        dot: "bg-slate-400",
      };
  }
}

/**
 * Gera código no padrão Ki-Farma (ex: KF-2026-000145)
 */
export function generateReservationCode(): string {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `KF-2026-${randomNum}`;
}
