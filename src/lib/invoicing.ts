import {
  Invoice,
  InvoiceItem,
  InvoicePaymentMethod,
  InvoiceSource,
  InvoiceStatus,
  InvoiceType,
  Medicine,
  Pharmacy,
} from "@/types";

export const STANDARD_VAT_RATE = 14;
export const INVOICE_SERIES = "A";

export const PAYMENT_METHODS: InvoicePaymentMethod[] = [
  "Multicaixa",
  "Dinheiro",
  "Transferência",
  "Express",
  "Unitel",
  "Crédito",
];

export type InvoiceLineInput = {
  medicineId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  vatRate: number;
};

export type InvoiceComposeInput = {
  type: InvoiceType;
  source: InvoiceSource;
  status?: InvoiceStatus;
  customerName: string;
  customerNif?: string;
  customerPhone?: string;
  customerEmail?: string;
  items: InvoiceLineInput[];
  discount?: number;
  paymentMethod?: InvoicePaymentMethod;
  dueDate?: string;
  notes?: string;
  relatedInvoiceId?: string;
  relatedInvoiceCode?: string;
  reservationId?: string;
  prescriptionId?: string;
  amountPaid?: number;
  issuedAt?: string;
  paidAt?: string;
  createdAt?: string;
};

export function vatRateForMedicine(medicine?: Medicine): number {
  return medicine?.prescriptionRequired ? 0 : STANDARD_VAT_RATE;
}

export function buildInvoiceItem(line: InvoiceLineInput, index = 0): InvoiceItem {
  const quantity = Math.max(0, line.quantity);
  const unitPrice = Math.max(0, line.unitPrice);
  const vatRate = Math.max(0, line.vatRate);
  const gross = unitPrice * quantity;
  const vatAmount = vatRate > 0 ? gross - gross / (1 + vatRate / 100) : 0;
  const netAmount = gross - vatAmount;
  return {
    id: `inv-item-${index}-${Math.random().toString(36).slice(2, 7)}`,
    medicineId: line.medicineId,
    description: line.description,
    quantity,
    unitPrice,
    vatRate,
    netAmount,
    vatAmount,
    total: gross,
  };
}

export function totalsFromItems(items: InvoiceItem[], discount = 0) {
  const gross = items.reduce((sum, item) => sum + item.total, 0);
  const vatTotal = items.reduce((sum, item) => sum + item.vatAmount, 0);
  const subtotal = items.reduce((sum, item) => sum + item.netAmount, 0);
  const safeDiscount = Math.min(Math.max(0, discount), gross);
  return {
    subtotal,
    vatTotal,
    discount: safeDiscount,
    totalAmount: Math.max(0, gross - safeDiscount),
  };
}

export function documentPrefix(type: InvoiceType): string {
  switch (type) {
    case "PROFORMA":
      return "PF";
    case "RECIBO":
      return "RC";
    case "NOTA_CREDITO":
      return "NC";
    default:
      return "FT";
  }
}

export function nextDocumentNumber(
  invoices: Invoice[],
  pharmacyId: string,
  type: InvoiceType,
  year = 2026,
): number {
  const used = invoices.filter(
    (invoice) =>
      invoice.pharmacyId === pharmacyId &&
      invoice.type === type &&
      invoice.series === INVOICE_SERIES &&
      invoice.code.includes(String(year)),
  );
  return used.reduce((max, invoice) => Math.max(max, invoice.number), 0) + 1;
}

export function formatInvoiceCode(type: InvoiceType, number: number, year = 2026): string {
  return `${documentPrefix(type)} ${INVOICE_SERIES}/${year}/${String(number).padStart(5, "0")}`;
}

export function composeInvoice(params: {
  existing: Invoice[];
  pharmacy: Pharmacy;
  issuedBy: string;
  input: InvoiceComposeInput;
}): Invoice {
  const now = params.input.createdAt || new Date().toISOString();
  const items = params.input.items.map((line, index) => buildInvoiceItem(line, index));
  const totals = totalsFromItems(items, params.input.discount);
  const number = nextDocumentNumber(params.existing, params.pharmacy.id, params.input.type);
  const paymentMethod = params.input.paymentMethod || "Dinheiro";
  const requestedStatus = params.input.status || "DRAFT";
  let amountPaid = params.input.amountPaid ?? 0;
  let status = requestedStatus;

  if (params.input.type === "PROFORMA") {
    status = requestedStatus === "CANCELLED" ? "CANCELLED" : "DRAFT";
    amountPaid = 0;
  } else if (paymentMethod !== "Crédito" && requestedStatus !== "DRAFT" && requestedStatus !== "CANCELLED") {
    if (amountPaid >= totals.totalAmount && totals.totalAmount > 0) {
      status = "PAID";
      amountPaid = totals.totalAmount;
    } else if (amountPaid > 0) {
      status = "PARTIAL";
    } else if (requestedStatus === "PAID") {
      status = "PAID";
      amountPaid = totals.totalAmount;
    }
  } else if (paymentMethod === "Crédito" && requestedStatus !== "DRAFT" && requestedStatus !== "CANCELLED") {
    status = amountPaid > 0 ? (amountPaid >= totals.totalAmount ? "PAID" : "PARTIAL") : "ISSUED";
  }

  const dueDate =
    params.input.dueDate ||
    (paymentMethod === "Crédito"
      ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      : undefined);

  if (status === "ISSUED" && dueDate && new Date(dueDate).getTime() < Date.now()) {
    status = "OVERDUE";
  }

  return {
    id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    code: formatInvoiceCode(params.input.type, number),
    series: INVOICE_SERIES,
    number,
    type: params.input.type,
    status,
    source: params.input.source,
    pharmacyId: params.pharmacy.id,
    pharmacyName: params.pharmacy.name,
    customerName: params.input.customerName.trim() || "Consumidor final",
    customerNif: params.input.customerNif?.trim() || undefined,
    customerPhone: params.input.customerPhone?.trim() || undefined,
    customerEmail: params.input.customerEmail?.trim() || undefined,
    items,
    ...totals,
    amountPaid,
    paymentMethod,
    dueDate,
    issuedAt: status === "DRAFT" ? undefined : params.input.issuedAt || now,
    paidAt: status === "PAID" ? params.input.paidAt || now : params.input.paidAt,
    notes: params.input.notes,
    relatedInvoiceId: params.input.relatedInvoiceId,
    relatedInvoiceCode: params.input.relatedInvoiceCode,
    reservationId: params.input.reservationId,
    prescriptionId: params.input.prescriptionId,
    issuedBy: params.issuedBy,
    createdAt: now,
    updatedAt: now,
  };
}

export function invoiceTypeLabel(type: InvoiceType): string {
  switch (type) {
    case "PROFORMA":
      return "Fatura pró-forma";
    case "RECIBO":
      return "Recibo";
    case "NOTA_CREDITO":
      return "Nota de crédito";
    default:
      return "Fatura";
  }
}

export function getInvoiceStatusInfo(status: InvoiceStatus): {
  label: string;
  bg: string;
  text: string;
  border: string;
  dot: string;
} {
  switch (status) {
    case "DRAFT":
      return { label: "Rascunho", bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-200", dot: "bg-slate-400" };
    case "ISSUED":
      return { label: "Emitida", bg: "bg-teal-50", text: "text-teal-800", border: "border-teal-200", dot: "bg-teal-500" };
    case "PAID":
      return { label: "Paga", bg: "bg-mint-50", text: "text-forest-800", border: "border-mint-200", dot: "bg-forest-600" };
    case "PARTIAL":
      return { label: "Parcial", bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200", dot: "bg-amber-500" };
    case "OVERDUE":
      return { label: "Vencida", bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", dot: "bg-rose-500" };
    case "CANCELLED":
      return { label: "Anulada", bg: "bg-slate-100", text: "text-slate-500", border: "border-slate-200", dot: "bg-slate-400" };
    default:
      return { label: status, bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200", dot: "bg-slate-400" };
  }
}

export function invoiceBalance(invoice: Invoice): number {
  if (invoice.type === "NOTA_CREDITO" || invoice.status === "CANCELLED" || invoice.status === "DRAFT") {
    return 0;
  }
  return Math.max(0, invoice.totalAmount - invoice.amountPaid);
}

export function isBillableDocument(invoice: Invoice): boolean {
  return invoice.type === "FATURA" && invoice.status !== "CANCELLED" && invoice.status !== "DRAFT";
}

export function netInvoicedAmount(invoices: Invoice[]): number {
  const billed = invoices
    .filter(isBillableDocument)
    .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
  const credited = invoices
    .filter((invoice) => invoice.type === "NOTA_CREDITO" && invoice.status !== "CANCELLED" && invoice.status !== "DRAFT")
    .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
  return billed - credited;
}

export function collectedAmount(invoices: Invoice[]): number {
  return invoices
    .filter((invoice) => invoice.type !== "PROFORMA" && invoice.status !== "CANCELLED" && invoice.status !== "DRAFT")
    .reduce((sum, invoice) => {
      if (invoice.type === "NOTA_CREDITO") return sum;
      return sum + invoice.amountPaid;
    }, 0);
}
