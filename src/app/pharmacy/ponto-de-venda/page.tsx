"use client";

import React, { useMemo, useState } from "react";
import { Plus, Search, ShoppingCart } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { usePOSCart } from "@/components/pos/PointOfSaleCart";
import { formatKz } from "@/lib/utils";

export default function PointOfSalePage() {
  const { activePharmacy, pharmacyMedicines, medicines, currentUser } = useKiFarma();
  const { addProduct, itemCount, subtotal } = usePOSCart();
  const [query, setQuery] = useState("");

  const products = useMemo(() => pharmacyMedicines
    .filter((item) => item.pharmacyId === activePharmacy?.id)
    .map((item) => ({ inventory: item, medicine: medicines.find((medicine) => medicine.id === item.medicineId) }))
    .filter((item): item is { inventory: typeof pharmacyMedicines[number]; medicine: typeof medicines[number] } => Boolean(item.medicine))
    .filter(({ inventory, medicine }) => `${medicine.name} ${medicine.dosage} ${medicine.category}`.toLowerCase().includes(query.toLowerCase()))
    , [activePharmacy?.id, medicines, pharmacyMedicines, query]);

  const hasAccess = ["PHARMACY_ADMIN", "PHARMACIST", "ATTENDANT"].includes(currentUser.role);
  if (!hasAccess) return <div className="glass-card rounded-3xl p-6 text-sm text-forest-900">O seu perfil não tem acesso ao ponto de venda.</div>;

  return (
    <div className="space-y-3 animate-fade-in text-slate-800">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-mint-600">Atendimento ao balcão</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight text-forest-950">Ponto de Venda</h1><p className="mt-1 text-xs font-medium text-[#5f8179]">Selecione os medicamentos disponíveis e conclua o atendimento pelo carrinho.</p></div>
        <div className="rounded-2xl border border-mint-200 bg-mint-50 px-3 py-2 text-right"><p className="text-[10px] font-bold uppercase tracking-wider text-[#668880]">Carrinho atual</p><p className="text-sm font-extrabold text-forest-900">{itemCount} item(ns) · {formatKz(subtotal)}</p></div>
      </div>

      <div className="rounded-3xl border border-[#e2edea] bg-white p-3.5 shadow-subtle">
        <div className="relative max-w-md"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar medicamento, dosagem ou categoria..." className="w-full rounded-full border border-[#dcebe6] bg-[#f7faf9] py-2 pl-9 pr-3 text-xs text-forest-950 outline-none transition focus:border-forest-900 focus:ring-2 focus:ring-mint-500/15" /></div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {products.map(({ inventory, medicine }) => <article key={inventory.id} className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#e2edea] bg-[#fdfefe] p-3 transition hover:border-mint-300 hover:shadow-card"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-sm font-bold text-forest-950">{medicine.name}</p><p className="text-[11px] text-[#668880]">{medicine.dosage} · {medicine.manufacturer}</p></div><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${inventory.stock > inventory.minimumStock ? "bg-mint-50 text-forest-900" : "bg-amber-50 text-amber-800"}`}>{inventory.stock} un.</span></div><div className="mt-4 flex items-center justify-between gap-3"><div><p className="text-sm font-extrabold text-forest-950">{formatKz(inventory.price)}</p><p className="text-[10px] text-[#698c84]">{medicine.category}</p></div><button onClick={() => addProduct({ medicineId: medicine.id, pharmacyMedicineId: inventory.id, name: medicine.name, dosage: medicine.dosage, price: inventory.price, stock: inventory.stock })} disabled={inventory.stock <= 0} className="inline-flex items-center gap-1 rounded-full bg-forest-900 px-3 py-1.5 text-xs font-bold text-white shadow-pill transition hover:bg-forest-950 disabled:cursor-not-allowed disabled:opacity-40"><Plus className="h-3.5 w-3.5 text-mint-400" />Adicionar</button></div></article>)}
        </div>
        {products.length === 0 && <div className="py-12 text-center"><ShoppingCart className="mx-auto h-7 w-7 text-slate-300" /><p className="mt-2 text-xs font-semibold text-[#698c84]">Nenhum medicamento encontrado no inventário atual.</p></div>}
      </div>
    </div>
  );
}
