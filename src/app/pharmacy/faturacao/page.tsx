"use client";

import React, { useMemo, useState } from "react";
import {
  Ban,
  CheckCircle2,
  FilePlus,
  FileText,
  Printer,
  Receipt,
  Search,
  Wallet,
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { StatCard } from "@/components/ui/StatCard";
import { Modal } from "@/components/ui/Modal";
import { InvoiceDocument } from "@/components/invoicing/InvoiceDocument";
import { formatDateOnly, formatKz } from "@/lib/utils";
import {
  collectedAmount,
  getInvoiceStatusInfo,
  invoiceBalance,
  invoiceTypeLabel,
  netInvoicedAmount,
  PAYMENT_METHODS,
  totalsFromItems,
  vatRateForMedicine,
  buildInvoiceItem,
} from "@/lib/invoicing";
import {
  Invoice,
  InvoicePaymentMethod,
  InvoiceStatus,
  InvoiceType,
} from "@/types";

const tabs = [
  { id: "painel", label: "Painel" },
  { id: "documentos", label: "Documentos" },
  { id: "emitir", label: "Emitir" },
  { id: "tesouraria", label: "Tesouraria" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const emptyLine = () => ({
  medicineId: "",
  description: "",
  quantity: 1,
  unitPrice: 0,
  vatRate: 0,
});

export default function InvoicingPage() {
  const {
    activePharmacy,
    invoices,
    medicines,
    pharmacyMedicines,
    createInvoice,
    registerInvoicePayment,
    cancelInvoice,
    issueDraftInvoice,
    createCreditNote,
  } = useKiFarma();

  const [tab, setTab] = useState<TabId>("painel");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [payAmount, setPayAmount] = useState("");

  const [docType, setDocType] = useState<InvoiceType>("FATURA");
  const [customerName, setCustomerName] = useState("Consumidor final");
  const [customerNif, setCustomerNif] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<InvoicePaymentMethod>("Multicaixa");
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState([emptyLine()]);

  const pharmacyDocs = useMemo(
    () => invoices.filter((invoice) => invoice.pharmacyId === activePharmacy?.id),
    [activePharmacy?.id, invoices],
  );

  const catalog = useMemo(
    () =>
      pharmacyMedicines
        .filter((item) => item.pharmacyId === activePharmacy?.id)
        .map((item) => {
          const medicine = medicines.find((entry) => entry.id === item.medicineId);
          return {
            id: item.medicineId,
            name: medicine?.name || "Medicamento",
            dosage: medicine?.dosage || "",
            price: item.price,
            vatRate: vatRateForMedicine(medicine),
            stock: item.stock,
          };
        }),
    [activePharmacy?.id, medicines, pharmacyMedicines],
  );

  const filteredDocs = pharmacyDocs.filter((invoice) => {
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term ||
      invoice.code.toLowerCase().includes(term) ||
      invoice.customerName.toLowerCase().includes(term) ||
      (invoice.customerNif || "").includes(term);
    return (
      matchesQuery &&
      (typeFilter === "ALL" || invoice.type === typeFilter) &&
      (statusFilter === "ALL" || invoice.status === statusFilter)
    );
  });

  const billed = netInvoicedAmount(pharmacyDocs);
  const collected = collectedAmount(pharmacyDocs);
  const openBalance = pharmacyDocs.reduce((sum, invoice) => sum + invoiceBalance(invoice), 0);
  const overdue = pharmacyDocs.filter((invoice) => invoice.status === "OVERDUE").length;
  const drafts = pharmacyDocs.filter((invoice) => invoice.status === "DRAFT").length;

  const composerItems = lines
    .filter((line) => line.description && line.quantity > 0)
    .map((line, index) => buildInvoiceItem(line, index));
  const composerTotals = totalsFromItems(composerItems, discount);

  const submitDocument = (asDraft: boolean) => {
    const created = createInvoice({
      type: docType,
      source: "MANUAL",
      status: asDraft ? "DRAFT" : paymentMethod === "Crédito" ? "ISSUED" : "PAID",
      customerName,
      customerNif,
      customerPhone,
      items: lines.filter((line) => line.description),
      discount,
      paymentMethod,
      notes,
      amountPaid: asDraft || paymentMethod === "Crédito" ? 0 : composerTotals.totalAmount,
    });
    if (created) {
      setLines([emptyLine()]);
      setDiscount(0);
      setNotes("");
      setSelected(created);
      setTab("documentos");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-forest-800">Software de faturação</p>
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Faturação da farmácia</h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Série A/2026 · {activePharmacy?.name} · NIF {activePharmacy?.nif}
          </p>
        </div>
        <div className="flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1">
          {tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setTab(entry.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                tab === entry.id ? "bg-forest-900 text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "painel" && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Faturação líquida" value={formatKz(billed)} subtitle="Faturas menos notas de crédito" icon={FileText} color="brand" />
            <StatCard title="Recebido" value={formatKz(collected)} subtitle="Tesouraria liquidada" icon={Wallet} color="teal" />
            <StatCard title="Em aberto" value={formatKz(openBalance)} subtitle={`${overdue} documento(s) vencido(s)`} icon={Receipt} color="amber" />
            <StatCard title="Rascunhos" value={drafts} subtitle="Aguardando emissão" icon={FilePlus} color="blue" />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass-card rounded-3xl p-5 lg:col-span-2">
              <h3 className="text-sm font-extrabold text-forest-950">Últimos documentos</h3>
              <div className="mt-3 divide-y divide-slate-100">
                {pharmacyDocs.slice(0, 6).map((invoice) => (
                  <button
                    key={invoice.id}
                    type="button"
                    onClick={() => setSelected(invoice)}
                    className="flex w-full items-center justify-between py-3 text-left"
                  >
                    <span>
                      <span className="block text-xs font-bold text-forest-950">{invoice.code}</span>
                      <span className="text-[11px] text-slate-500">{invoice.customerName}</span>
                    </span>
                    <span className="text-right">
                      <span className="block text-xs font-bold">{formatKz(invoice.totalAmount)}</span>
                      <StatusChip status={invoice.status} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="glass-card space-y-3 rounded-3xl p-5">
              <h3 className="text-sm font-extrabold text-forest-950">Série fiscal simulada</h3>
              <p className="text-xs leading-relaxed text-slate-500">
                Ambiente de demonstração com fatura, pró-forma, recibo e nota de crédito. Os números da série não se reutilizam após anulação.
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li>Próxima FT: {pharmacyDocs.filter((d) => d.type === "FATURA").length + 1}</li>
                <li>IVA padrão 14% (isento em medicamentos sujeitos a receita)</li>
                <li>Crédito a 30 dias · POS emite fatura paga</li>
              </ul>
            </div>
          </div>
        </>
      )}

      {tab === "documentos" && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Pesquisar número, cliente ou NIF..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs"
              />
            </div>
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs">
              <option value="ALL">Todos os tipos</option>
              <option value="FATURA">Fatura</option>
              <option value="PROFORMA">Pró-forma</option>
              <option value="RECIBO">Recibo</option>
              <option value="NOTA_CREDITO">Nota de crédito</option>
            </select>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs">
              <option value="ALL">Todos os estados</option>
              {["DRAFT", "ISSUED", "PAID", "PARTIAL", "OVERDUE", "CANCELLED"].map((status) => (
                <option key={status} value={status}>{getInvoiceStatusInfo(status as InvoiceStatus).label}</option>
              ))}
            </select>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-[#f4f9f7] text-[10px] uppercase tracking-wider text-[#6a9088]">
                <tr>
                  <th className="px-4 py-3">Documento</th>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3 text-right">Total</th>
                  <th className="px-4 py-3 text-right">Aberto</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((invoice) => (
                  <tr key={invoice.id} className="cursor-pointer border-t border-slate-100 hover:bg-slate-50" onClick={() => setSelected(invoice)}>
                    <td className="px-4 py-3">
                      <p className="font-bold text-forest-950">{invoice.code}</p>
                      <p className="text-[10px] text-slate-400">{formatDateOnly(invoice.issuedAt || invoice.createdAt)}</p>
                    </td>
                    <td className="px-4 py-3">{invoice.customerName}</td>
                    <td className="px-4 py-3">{invoiceTypeLabel(invoice.type)}</td>
                    <td className="px-4 py-3"><StatusChip status={invoice.status} /></td>
                    <td className="px-4 py-3 text-right font-semibold">{formatKz(invoice.totalAmount)}</td>
                    <td className="px-4 py-3 text-right">{formatKz(invoiceBalance(invoice))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "emitir" && (
        <div className="grid gap-6 lg:grid-cols-5">
          <form
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-3"
            onSubmit={(event) => {
              event.preventDefault();
              submitDocument(false);
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-bold text-slate-600">
                Tipo
                <select value={docType} onChange={(event) => setDocType(event.target.value as InvoiceType)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-medium">
                  <option value="FATURA">Fatura</option>
                  <option value="PROFORMA">Pró-forma</option>
                  <option value="RECIBO">Recibo</option>
                  <option value="NOTA_CREDITO">Nota de crédito</option>
                </select>
              </label>
              <label className="text-xs font-bold text-slate-600">
                Pagamento
                <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value as InvoicePaymentMethod)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-medium">
                  {PAYMENT_METHODS.map((method) => (
                    <option key={method}>{method}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-bold text-slate-600">
                Cliente
                <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-medium" />
              </label>
              <label className="text-xs font-bold text-slate-600">
                NIF
                <input value={customerNif} onChange={(event) => setCustomerNif(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-medium" />
              </label>
              <label className="text-xs font-bold text-slate-600 sm:col-span-2">
                Telefone
                <input value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-medium" />
              </label>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-extrabold text-forest-950">Linhas</p>
              {lines.map((line, index) => (
                <div key={index} className="grid gap-2 rounded-xl bg-slate-50 p-2 sm:grid-cols-12">
                  <select
                    value={line.medicineId}
                    onChange={(event) => {
                      const product = catalog.find((item) => item.id === event.target.value);
                      setLines((current) =>
                        current.map((entry, lineIndex) =>
                          lineIndex === index
                            ? {
                                ...entry,
                                medicineId: product?.id || "",
                                description: product ? `${product.name} ${product.dosage}` : entry.description,
                                unitPrice: product?.price || 0,
                                vatRate: product?.vatRate || 0,
                              }
                            : entry,
                        ),
                      );
                    }}
                    className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs sm:col-span-5"
                  >
                    <option value="">Produto do stock...</option>
                    {catalog.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={line.quantity}
                    onChange={(event) =>
                      setLines((current) =>
                        current.map((entry, lineIndex) =>
                          lineIndex === index ? { ...entry, quantity: Number(event.target.value) } : entry,
                        ),
                      )
                    }
                    className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs sm:col-span-2"
                  />
                  <input
                    type="number"
                    min={0}
                    value={line.unitPrice}
                    onChange={(event) =>
                      setLines((current) =>
                        current.map((entry, lineIndex) =>
                          lineIndex === index ? { ...entry, unitPrice: Number(event.target.value) } : entry,
                        ),
                      )
                    }
                    className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs sm:col-span-3"
                  />
                  <button
                    type="button"
                    onClick={() => setLines((current) => current.filter((_, lineIndex) => lineIndex !== index))}
                    className="rounded-lg border border-slate-200 text-[10px] font-bold text-slate-500 sm:col-span-2"
                  >
                    Remover
                  </button>
                </div>
              ))}
              <button type="button" onClick={() => setLines((current) => [...current, emptyLine()])} className="text-xs font-bold text-forest-800">
                + Linha
              </button>
            </div>

            <label className="block text-xs font-bold text-slate-600">
              Desconto (Kz)
              <input type="number" min={0} value={discount} onChange={(event) => setDiscount(Number(event.target.value))} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" />
            </label>
            <label className="block text-xs font-bold text-slate-600">
              Notas
              <textarea value={notes} onChange={(event) => setNotes(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" rows={2} />
            </label>

            <div className="flex gap-2">
              <button type="button" onClick={() => submitDocument(true)} className="rounded-2xl border border-forest-900 px-4 py-2 text-xs font-extrabold text-forest-900">
                Guardar rascunho
              </button>
              <button type="submit" className="rounded-2xl bg-forest-900 px-4 py-2 text-xs font-extrabold text-white">
                Emitir documento
              </button>
            </div>
          </form>
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <p className="text-xs font-extrabold text-forest-950">Pré-visualização</p>
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between"><dt>Incidência</dt><dd>{formatKz(composerTotals.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>IVA</dt><dd>{formatKz(composerTotals.vatTotal)}</dd></div>
              <div className="flex justify-between"><dt>Desconto</dt><dd>{formatKz(composerTotals.discount)}</dd></div>
              <div className="flex justify-between border-t pt-2 text-sm font-extrabold"><dt>Total</dt><dd>{formatKz(composerTotals.totalAmount)}</dd></div>
            </dl>
          </aside>
        </div>
      )}

      {tab === "tesouraria" && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard title="A receber" value={formatKz(openBalance)} icon={Wallet} color="amber" />
            <StatCard title="Liquidado" value={formatKz(collected)} icon={CheckCircle2} color="teal" />
            <StatCard title="Vencidos" value={overdue} icon={Ban} color="rose" />
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="bg-[#f4f9f7] text-[10px] uppercase tracking-wider text-[#6a9088]">
                <tr>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Documento</th>
                  <th className="px-4 py-3">Vencimento</th>
                  <th className="px-4 py-3 text-right">Saldo</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {pharmacyDocs.filter((invoice) => invoiceBalance(invoice) > 0).map((invoice) => (
                  <tr key={invoice.id} className="border-t border-slate-100">
                    <td className="px-4 py-3">{invoice.customerName}</td>
                    <td className="px-4 py-3 font-bold">{invoice.code}</td>
                    <td className="px-4 py-3">{invoice.dueDate ? formatDateOnly(invoice.dueDate) : "—"}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatKz(invoiceBalance(invoice))}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(invoice);
                          setPayAmount(String(invoiceBalance(invoice)));
                        }}
                        className="rounded-lg bg-forest-900 px-2.5 py-1 text-[10px] font-bold text-white"
                      >
                        Receber
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.code || "Documento"}
        description={selected ? `${invoiceTypeLabel(selected.type)} · ${selected.customerName}` : undefined}
        maxWidth="4xl"
        footer={
          selected ? (
            <div className="flex flex-wrap items-center justify-end gap-2">
              {selected.status === "DRAFT" && (
                <button type="button" onClick={() => { issueDraftInvoice(selected.id); setSelected(null); }} className="rounded-xl bg-forest-900 px-3 py-1.5 text-xs font-bold text-white">
                  Emitir
                </button>
              )}
              {invoiceBalance(selected) > 0 && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={payAmount}
                    onChange={(event) => setPayAmount(event.target.value)}
                    className="w-28 rounded-xl border border-slate-200 px-2 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      registerInvoicePayment(selected.id, Number(payAmount) || invoiceBalance(selected));
                      setSelected(null);
                    }}
                    className="rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Registar pagamento
                  </button>
                </div>
              )}
              {selected.type === "FATURA" && selected.status !== "CANCELLED" && (
                <button type="button" onClick={() => { createCreditNote(selected.id); setSelected(null); }} className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold">
                  Nota de crédito
                </button>
              )}
              {selected.status !== "CANCELLED" && (
                <button type="button" onClick={() => { cancelInvoice(selected.id); setSelected(null); }} className="rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-700">
                  Anular
                </button>
              )}
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold">
                <Printer className="h-3.5 w-3.5" /> Imprimir
              </button>
            </div>
          ) : null
        }
      >
        {selected && <InvoiceDocument invoice={selected} pharmacy={activePharmacy} />}
      </Modal>
    </div>
  );
}

function StatusChip({ status }: { status: InvoiceStatus }) {
  const info = getInvoiceStatusInfo(status);
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${info.bg} ${info.text} ${info.border}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${info.dot}`} />
      {info.label}
    </span>
  );
}
