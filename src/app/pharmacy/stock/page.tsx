"use client";

import React, { useState } from "react";
import { 
  Boxes, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  History, 
  Building2,
  FileSpreadsheet
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { StatCard } from "@/components/ui/StatCard";
import { formatDateTime, formatDateOnly } from "@/lib/utils";
import { StockMovementType, Medicine, PharmacyMedicine } from "@/types";

export default function StockInventoryPage() {
  const { 
    activePharmacy, 
    pharmacyMedicines, 
    medicines, 
    stockMovements, 
    updateMedicineStock,
    currentUser 
  } = useKiFarma();

  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState<string>("ALL");
  const [movementModalOpen, setMovementModalOpen] = useState(false);

  // Form state para movimentação de stock
  const [selectedMedId, setSelectedMedId] = useState<string>("");
  const [movementType, setMovementType] = useState<StockMovementType>("ENTRY");
  const [quantity, setQuantity] = useState<number>(10);
  const [reason, setReason] = useState<string>("");

  const currentPharmacyMeds = pharmacyMedicines.filter(
    pm => pm.pharmacyId === activePharmacy?.id
  );

  const lowStockCount = currentPharmacyMeds.filter(
    pm => pm.stock <= pm.minimumStock && pm.stock > 0
  ).length;

  const outOfStockCount = currentPharmacyMeds.filter(
    pm => pm.stock === 0
  ).length;

  const inStockCount = currentPharmacyMeds.filter(
    pm => pm.stock > pm.minimumStock
  ).length;

  const items = currentPharmacyMeds
    .map(pm => {
      const med = medicines.find(m => m.id === pm.medicineId);
      return { pm, med };
    })
    .filter((item): item is { pm: PharmacyMedicine; med: Medicine } => item.med !== undefined);

  const filteredItems = items.filter(({ med, pm }) => {
    const matchesSearch =
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pm.batchNumber.toLowerCase().includes(searchTerm.toLowerCase());

    if (stockFilter === "LOW") return matchesSearch && pm.stock <= pm.minimumStock && pm.stock > 0;
    if (stockFilter === "OUT") return matchesSearch && pm.stock === 0;
    if (stockFilter === "OK") return matchesSearch && pm.stock > pm.minimumStock;
    return matchesSearch;
  });

  const pharmacyMovements = stockMovements.filter(
    sm => sm.pharmacyId === activePharmacy?.id
  );

  const handleOpenMovement = (medId?: string, defaultType: StockMovementType = "ENTRY") => {
    if (medId) setSelectedMedId(medId);
    setMovementType(defaultType);
    setQuantity(10);
    setReason("");
    setMovementModalOpen(true);
  };

  const handleSubmitMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMedId) {
      alert("Selecione o medicamento para movimentar.");
      return;
    }
    if (quantity <= 0) {
      alert("Informe uma quantidade válida.");
      return;
    }
    if (!reason) {
      alert("Informe o motivo da movimentação de inventário.");
      return;
    }

    updateMedicineStock(
      activePharmacy?.id || "pharm-01",
      selectedMedId,
      movementType,
      Number(quantity),
      reason
    );

    setMovementModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950 tracking-tight">Controlo de Stock & Inventário</h2>
          <p className="text-xs sm:text-sm text-[#5a7f76] font-medium">
            Registo de entradas, saídas, quebras e conferência de armazém na unidade {activePharmacy?.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleOpenMovement(undefined, "ENTRY")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold shadow-pill transition-all active:scale-95"
          >
            <Plus className="w-3.5 h-3.5 text-mint-400" />
            <span>Nova Movimentação</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
        <StatCard
          title="Produtos com Stock Regular"
          value={inStockCount}
          subtitle="Acima do limite mínimo de segurança"
          icon={CheckCircle2}
          color="primary"
        />

        <StatCard
          title="Stock Baixo (Aviso)"
          value={lowStockCount}
          subtitle="Recomenda-se pedido de reposição"
          icon={AlertTriangle}
          color="amber"
          badge={lowStockCount > 0 ? "Atenção" : undefined}
        />

        <StatCard
          title="Medicamentos Esgotados"
          value={outOfStockCount}
          subtitle="Indisponíveis para reserva na app"
          icon={XCircle}
          color="danger"
        />
      </div>

      {/* Filter Tabs & Search */}
      <div className="space-y-3 glass-card p-4 rounded-3xl shadow-subtle">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setStockFilter("ALL")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              stockFilter === "ALL" ? "bg-forest-900 text-white shadow-pill" : "glass-pill text-[#4c7068] hover:bg-white"
            }`}
          >
            Todos os Itens ({items.length})
          </button>
          <button
            onClick={() => setStockFilter("OK")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              stockFilter === "OK" ? "bg-forest-900 text-white shadow-pill" : "glass-pill text-[#4c7068] hover:bg-white"
            }`}
          >
            Em Stock ({inStockCount})
          </button>
          <button
            onClick={() => setStockFilter("LOW")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              stockFilter === "LOW" ? "bg-amber-600 text-white shadow-pill" : "glass-pill text-amber-800 hover:bg-white"
            }`}
          >
            Stock Baixo ⚠️ ({lowStockCount})
          </button>
          <button
            onClick={() => setStockFilter("OUT")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              stockFilter === "OUT" ? "bg-rose-600 text-white shadow-pill" : "glass-pill text-rose-800 hover:bg-white"
            }`}
          >
            Esgotados ❌ ({outOfStockCount})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filtrar por nome do medicamento, princípio ativo ou lote..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="glass-input w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-full text-forest-950 placeholder:text-[#799b92] focus:outline-none focus:ring-1 focus:ring-forest-900/20"
          />
        </div>
      </div>

      {/* Stock Table */}
      <div className="glass-card rounded-3xl shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/40 border-b border-white/60 text-[#5f8179] font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Medicamento</th>
                <th className="py-3 px-4">Lote / Validade</th>
                <th className="py-3 px-4 text-center">Stock Atual</th>
                <th className="py-3 px-4 text-center">Mínimo</th>
                <th className="py-3 px-4 text-center">Estado</th>
                <th className="py-3 px-4 text-right">Ação de Inventário</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/50">
              {filteredItems.map(({ pm, med }) => (
                <tr key={pm.id} className="hover:bg-white/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-forest-950">{med.name}</div>
                    <div className="text-[11px] text-[#648880]">{med.activeIngredient} • {med.dosage}</div>
                  </td>

                  <td className="py-3 px-4 font-mono text-[#587c74] text-xs">
                    <div>{pm.batchNumber || "LT-N/D"}</div>
                    <div className="text-[11px] text-[#7d9f97] font-sans">Val: {formatDateOnly(pm.expirationDate)}</div>
                  </td>

                  <td className="py-3 px-4 text-center font-extrabold text-forest-950 text-sm">
                    {pm.stock} un.
                  </td>

                  <td className="py-3 px-4 text-center text-[#587c74] font-medium">
                    {pm.minimumStock} un.
                  </td>

                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <Badge 
                      type="stock" 
                      status={pm.stock === 0 ? "OUT_OF_STOCK" : pm.stock <= pm.minimumStock ? "LOW_STOCK" : "OK"} 
                      size="sm" 
                    />
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenMovement(med.id, "ENTRY")}
                        className="px-3 py-1 rounded-full bg-mint-100 hover:bg-mint-200 text-forest-950 font-bold text-xs border border-mint-200 shadow-xs transition-colors"
                        title="Dar entrada de stock"
                      >
                        + Entrada
                      </button>
                      <button
                        onClick={() => handleOpenMovement(med.id, "EXIT")}
                        className="px-3 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 shadow-xs transition-colors"
                        title="Registar saída ou quebra"
                      >
                        - Saída
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Histórico Recente de Movimentações */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-forest-900" />
            <h3 className="text-base font-extrabold text-forest-950">Histórico de Movimentações de Stock</h3>
          </div>
          <span className="text-xs text-[#5f8179] font-semibold">{pharmacyMovements.length} registos gravados</span>
        </div>

        <div className="glass-card rounded-3xl shadow-subtle divide-y divide-white/50 overflow-hidden">
          {pharmacyMovements.length === 0 ? (
            <div className="p-8 text-center text-[#698c84] text-xs">
              Nenhuma movimentação de stock registrada ainda.
            </div>
          ) : (
            pharmacyMovements.map((mov) => {
              const isEntry = mov.type === "ENTRY";
              const isExit = mov.type === "EXIT";

              return (
                <div key={mov.id} className="p-3.5 hover:bg-white/40 transition-colors flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-2xl border ${
                      isEntry ? 'bg-mint-50 text-forest-800 border-mint-200' :
                      isExit ? 'bg-rose-50 text-rose-700 border-rose-200' :
                      'bg-sky-50 text-sky-700 border-sky-200'
                    }`}>
                      {isEntry ? <ArrowUpRight className="w-4 h-4" /> : isExit ? <ArrowDownRight className="w-4 h-4" /> : <RefreshCw className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-bold text-forest-950">{mov.medicineName}</p>
                      <p className="text-[#5f8179] text-[11px] mt-0.5">
                        Motivo: <strong className="text-forest-900">{mov.reason}</strong> • Realizado por: {mov.performedBy}
                      </p>
                    </div>
                  </div>

                  <div className="text-right whitespace-nowrap">
                    <p className={`font-extrabold ${isEntry ? 'text-forest-800' : isExit ? 'text-rose-700' : 'text-sky-800'}`}>
                      {isEntry ? `+${mov.quantity} un.` : isExit ? `-${mov.quantity} un.` : `${mov.quantity} un.`}
                    </p>
                    <p className="text-[11px] text-[#7f9f97] mt-0.5">{formatDateTime(mov.createdAt)}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Modal de Movimentação de Inventário */}
      <Modal
        isOpen={movementModalOpen}
        onClose={() => setMovementModalOpen(false)}
        title="Lançamento de Movimentação de Stock"
        description="Registo auditado de alteração de inventário físico da farmácia"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmitMovement} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Medicamento *</label>
            <select
              value={selectedMedId}
              onChange={(e) => setSelectedMedId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm"
              required
            >
              <option value="">-- Selecione o medicamento --</option>
              {medicines.map((med) => {
                const pm = pharmacyMedicines.find(p => p.pharmacyId === activePharmacy?.id && p.medicineId === med.id);
                return (
                  <option key={med.id} value={med.id}>
                    {med.name} (Stock Atual: {pm ? pm.stock : 0} un.)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tipo de Movimento *</label>
              <select
                value={movementType}
                onChange={(e) => setMovementType(e.target.value as StockMovementType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold"
              >
                <option value="ENTRY">📥 Entrada (Compra / Guia Fornecedor)</option>
                <option value="EXIT">📤 Saída (Avaria / Quebra / Perda)</option>
                <option value="ADJUSTMENT">⚖️ Ajuste de Inventário Periódico</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {movementType === "ADJUSTMENT" ? "Novo Stock Físico Total *" : "Quantidade a Movimentar *"}
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Motivo / Número da Guia / Justificação *</label>
            <textarea
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ex: Receção de mercadoria do fornecedor AngoFarma Guia nº 10928."
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              required
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <span>Operador Responsável: <strong>{currentUser.name}</strong></span>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setMovementModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white shadow-sm"
            >
              Confirmar Lançamento
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
