"use client";

import { Invoice, Pharmacy } from "@/types";
import { formatDateOnly, formatDateTime, formatKz } from "@/lib/utils";
import { invoiceTypeLabel } from "@/lib/invoicing";

export function InvoiceDocument({
  invoice,
  pharmacy,
}: {
  invoice: Invoice;
  pharmacy?: Pharmacy | null;
}) {
  return (
    <article className="invoice-sheet rounded-2xl border border-slate-200 bg-white p-6 text-slate-800 shadow-sm print:border-0 print:shadow-none">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-forest-800">Ki-Farma · Faturação</p>
          <h2 className="mt-1 text-xl font-extrabold text-forest-950">{pharmacy?.name || invoice.pharmacyName}</h2>
          <p className="mt-1 max-w-sm text-[11px] leading-relaxed text-slate-500">
            NIF {pharmacy?.nif || "—"}
            <br />
            {pharmacy?.address}
            <br />
            {pharmacy?.municipality}, {pharmacy?.province}
            <br />
            {pharmacy?.phone} · {pharmacy?.email}
          </p>
        </div>
        <div className="rounded-2xl bg-[#f4f9f7] px-4 py-3 text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6a9088]">{invoiceTypeLabel(invoice.type)}</p>
          <p className="font-mono text-lg font-extrabold text-forest-950">{invoice.code}</p>
          <p className="text-[11px] text-slate-500">Série {invoice.series} · Nº {invoice.number}</p>
          <p className="text-[11px] text-slate-500">
            {invoice.issuedAt ? formatDateTime(invoice.issuedAt) : `Rascunho · ${formatDateTime(invoice.createdAt)}`}
          </p>
        </div>
      </header>

      <section className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-100 p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6a9088]">Adquirente</p>
          <p className="mt-1 text-sm font-bold text-forest-950">{invoice.customerName}</p>
          <p className="text-[11px] text-slate-500">NIF {invoice.customerNif || "Consumidor final"}</p>
          {invoice.customerPhone && <p className="text-[11px] text-slate-500">{invoice.customerPhone}</p>}
          {invoice.customerEmail && <p className="text-[11px] text-slate-500">{invoice.customerEmail}</p>}
        </div>
        <div className="rounded-xl border border-slate-100 p-3 text-[11px] text-slate-600">
          <p><span className="font-semibold text-slate-800">Origem:</span> {invoice.source}</p>
          <p><span className="font-semibold text-slate-800">Pagamento:</span> {invoice.paymentMethod}</p>
          <p><span className="font-semibold text-slate-800">Vencimento:</span> {invoice.dueDate ? formatDateOnly(invoice.dueDate) : "Pronto pagamento"}</p>
          <p><span className="font-semibold text-slate-800">Emitido por:</span> {invoice.issuedBy}</p>
          {invoice.relatedInvoiceCode && (
            <p><span className="font-semibold text-slate-800">Documento origem:</span> {invoice.relatedInvoiceCode}</p>
          )}
        </div>
      </section>

      <table className="mt-5 w-full text-left text-[11px]">
        <thead>
          <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-[#6a9088]">
            <th className="py-2 pr-2 font-bold">Descrição</th>
            <th className="py-2 px-2 text-right font-bold">Qtd</th>
            <th className="py-2 px-2 text-right font-bold">P. unit.</th>
            <th className="py-2 px-2 text-right font-bold">IVA</th>
            <th className="py-2 pl-2 text-right font-bold">Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id} className="border-b border-slate-100">
              <td className="py-2 pr-2 font-medium text-slate-800">{item.description}</td>
              <td className="py-2 px-2 text-right">{item.quantity}</td>
              <td className="py-2 px-2 text-right">{formatKz(item.unitPrice)}</td>
              <td className="py-2 px-2 text-right">{item.vatRate}%</td>
              <td className="py-2 pl-2 text-right font-semibold">{formatKz(item.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="mt-5 ml-auto w-full max-w-xs space-y-1 text-[12px]">
        <div className="flex justify-between text-slate-600">
          <span>Incidência</span>
          <span>{formatKz(invoice.subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>IVA</span>
          <span>{formatKz(invoice.vatTotal)}</span>
        </div>
        {invoice.discount > 0 && (
          <div className="flex justify-between text-slate-600">
            <span>Desconto</span>
            <span>- {formatKz(invoice.discount)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-forest-950">
          <span>Total</span>
          <span>{formatKz(invoice.totalAmount)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Recebido</span>
          <span>{formatKz(invoice.amountPaid)}</span>
        </div>
        <div className="flex justify-between font-bold text-forest-900">
          <span>Em aberto</span>
          <span>{formatKz(Math.max(0, invoice.totalAmount - invoice.amountPaid))}</span>
        </div>
      </section>

      {invoice.notes && (
        <p className="mt-5 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
          <strong>Notas: </strong>
          {invoice.notes}
        </p>
      )}

      <footer className="mt-6 border-t border-dashed border-slate-200 pt-3 text-[10px] text-slate-400">
        Documento simulado para demonstração Ki-Farma. Não constitui fatura certificada AGT.
      </footer>
    </article>
  );
}
