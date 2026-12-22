"use client";

import React, { useState } from "react";
import { 
  Pill, 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  AlertCircle, 
  Check, 
  DollarSign, 
  Calendar, 
  Tag,
  Boxes
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { formatKz, formatDateOnly } from "@/lib/utils";
import { Medicine, MedicineCategory, PharmacyMedicine } from "@/types";

export default function MedicinesCatalogPage() {
  const { 
    activePharmacy, 
    pharmacyMedicines, 
    medicines, 
    savePharmacyMedicine, 
    saveMasterMedicine 
  } = useKiFarma();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [editingItem, setEditingItem] = useState<{
    pm: PharmacyMedicine;
    med: any;
  } | null>(null);

  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);
  const [editMinStock, setEditMinStock] = useState<number>(0);
  const [editBatch, setEditBatch] = useState<string>("");
  const [editExpiry, setEditExpiry] = useState<string>("");

  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [selectedMedId, setSelectedMedId] = useState("");
  const [isNewMaster, setIsNewMaster] = useState(false);
  const [newName, setNewName] = useState("");
  const [newIngredient, setNewIngredient] = useState("");
  const [newDosage, setNewDosage] = useState("");
  const [newCategory, setNewCategory] = useState<MedicineCategory>("Analgésicos e Antipiréticos");
  const [newManufacturer, setNewManufacturer] = useState("");
  const [newForm, setNewForm] = useState("Comprimido");
  const [newDesc, setNewDesc] = useState("");
  const [prescriptionReq, setPrescriptionReq] = useState(false);
  const [price, setPrice] = useState(2500);
  const [stock, setStock] = useState(30);
  const [minStock, setMinStock] = useState(10);
  const [batch, setBatch] = useState("LT-2026-001");
  const [expiry, setExpiry] = useState("2027-12-31");

  const currentPharmacyMeds = pharmacyMedicines.filter(
    pm => pm.pharmacyId === activePharmacy?.id
  );

  const items = currentPharmacyMeds
    .map(pm => {
      const med = medicines.find(m => m.id === pm.medicineId);
      return { pm, med };
    })
    .filter((item): item is { pm: PharmacyMedicine; med: Medicine } => item.med !== undefined);

  const filteredItems = items.filter(({ med, pm }) => {
    const matchesCategory = selectedCategory === "ALL" || med.category === selectedCategory;
    const matchesSearch =
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pm.batchNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: string[] = [
    "ALL",
    "Analgésicos e Antipiréticos",
    "Antibióticos e Antimicrobianos",
    "Anti-inflamatórios",
    "Saúde Cardiovascular e Hipertensão",
    "Gastrointestinal e Digestivo",
    "Vitaminas e Suplementos",
    "Antialérgicos e Respiratório",
    "Dermatologia e Cuidados",
    "Diabetes e Metabolismo",
  ];

  const masterCategories: MedicineCategory[] = [
    "Analgésicos e Antipiréticos",
    "Antibióticos e Antimicrobianos",
    "Anti-inflamatórios",
    "Saúde Cardiovascular e Hipertensão",
    "Gastrointestinal e Digestivo",
    "Vitaminas e Suplementos",
    "Antialérgicos e Respiratório",
    "Dermatologia e Cuidados",
    "Saúde Infantil e Pediatria",
    "Diabetes e Metabolismo",
  ];

  const resetAddForm = () => {
    setSelectedMedId("");
    setIsNewMaster(false);
    setNewName("");
    setNewIngredient("");
    setNewDosage("");
    setNewCategory("Analgésicos e Antipiréticos");
    setNewManufacturer("");
    setNewForm("Comprimido");
    setNewDesc("");
    setPrescriptionReq(false);
    setPrice(2500);
    setStock(30);
    setMinStock(10);
    setBatch("LT-2026-001");
    setExpiry("2027-12-31");
  };

  const handleOpenAdd = () => {
    resetAddForm();
    setQuickModalOpen(true);
  };

  const handleSaveMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    let targetMedId = selectedMedId;

    if (isNewMaster) {
      if (!newName || !newIngredient) {
        alert("Preencha o nome do medicamento e o princípio ativo.");
        return;
      }
      const createdMed = saveMasterMedicine({
        name: newName,
        activeIngredient: newIngredient,
        dosage: newDosage || "500mg",
        pharmaceuticalForm: newForm,
        category: newCategory,
        manufacturer: newManufacturer || "Laboratório Farmacêutico",
        description: newDesc || "Medicamento registrado na rede Ki-Farma.",
        prescriptionRequired: prescriptionReq,
      });
      targetMedId = createdMed.id;
    }

    if (!targetMedId) {
      alert("Selecione um medicamento ou crie um novo no catálogo.");
      return;
    }

    savePharmacyMedicine({
      medicineId: targetMedId,
      price: Number(price),
      stock: Number(stock),
      minimumStock: Number(minStock),
      batchNumber: batch,
      expirationDate: expiry,
      pharmacyId: activePharmacy?.id,
    });

    setQuickModalOpen(false);
    resetAddForm();
  };

  const handleOpenEdit = (pm: PharmacyMedicine, med: any) => {
    setEditingItem({ pm, med });
    setEditPrice(pm.price);
    setEditStock(pm.stock);
    setEditMinStock(pm.minimumStock);
    setEditBatch(pm.batchNumber || "");
    setEditExpiry(pm.expirationDate || "");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    savePharmacyMedicine({
      medicineId: editingItem.pm.medicineId,
      price: Number(editPrice),
      stock: Number(editStock),
      minimumStock: Number(editMinStock),
      batchNumber: editBatch,
      expirationDate: editExpiry,
      pharmacyId: activePharmacy?.id
    });

    setEditingItem(null);
  };

  const handleToggleStatus = (pm: PharmacyMedicine) => {
    const newStatus = pm.status === "AVAILABLE" ? "UNAVAILABLE" : "AVAILABLE";
    savePharmacyMedicine({
      ...pm,
      status: newStatus
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Catálogo de Medicamentos & Preços</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Gerencie o portfólio, lotes e preços em Kwanza (Kz) para a unidade {activePharmacy?.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200">
            {filteredItems.length} medicamentos no catálogo
          </span>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold shadow-pill transition-all active:scale-95 shrink-0"
          >
            <Plus className="w-3.5 h-3.5 text-mint-400" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pesquisar por nome comercial, princípio ativo, laboratório ou lote..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          <div className="w-full sm:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              <option value="ALL">Todas as Categorias ({items.length})</option>
              {categories.filter(c => c !== "ALL").map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <Pill className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-semibold text-slate-600">Nenhum medicamento encontrado</p>
            <p className="text-xs text-slate-400 mt-1">Clique em "+ Novo Medicamento" no topo para cadastrar.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Medicamento & Princípio Ativo</th>
                  <th className="py-3 px-4">Categoria & Forma</th>
                  <th className="py-3 px-4">Lote & Validade</th>
                  <th className="py-3 px-4 text-center">Stock</th>
                  <th className="py-3 px-4 text-right">Preço (Kz)</th>
                  <th className="py-3 px-4 text-center">Estado Ki-Farma</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map(({ pm, med }) => (
                  <tr key={pm.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={med.image || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&auto=format&fit=crop&q=60"}
                          alt={med.name}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{med.name}</span>
                            {med.prescriptionRequired && (
                              <span className="text-[10px] bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded font-bold border border-rose-200">
                                Rx
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {med.activeIngredient} • {med.dosage}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-800 font-medium">{med.category}</div>
                      <div className="text-[11px] text-slate-400">{med.pharmaceuticalForm} • {med.manufacturer}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-mono text-slate-800 text-[11px]">{pm.batchNumber || "LT-N/D"}</div>
                      <div className="text-[11px] text-slate-500">Val: {formatDateOnly(pm.expirationDate)}</div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <div className="font-bold text-slate-900">{pm.stock} un.</div>
                      {pm.stock <= pm.minimumStock && pm.stock > 0 && (
                        <span className="text-[10px] text-amber-600 font-semibold">Stock Baixo</span>
                      )}
                      {pm.stock === 0 && (
                        <span className="text-[10px] text-rose-600 font-semibold">Esgotado</span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-teal-700 whitespace-nowrap text-sm">
                      {formatKz(pm.price)}
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => handleToggleStatus(pm)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                          pm.status === 'AVAILABLE'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {pm.status === 'AVAILABLE' ? 'Disponível Online' : 'Oculto / Pausado'}
                      </button>
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleOpenEdit(pm, med)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Edição de Medicamento */}
      {editingItem && (
        <Modal
          isOpen={!!editingItem}
          onClose={() => setEditingItem(null)}
          title={`Editar Medicamento: ${editingItem.med.name}`}
          description={`Atualizar preços, stock e lote na farmácia ${activePharmacy?.name}`}
          maxWidth="lg"
        >
          <form onSubmit={handleSaveEdit} className="space-y-4 text-xs sm:text-sm">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <p className="font-semibold text-slate-900">{editingItem.med.name} ({editingItem.med.dosage})</p>
              <p className="text-slate-500 text-xs mt-0.5">{editingItem.med.activeIngredient} • {editingItem.med.manufacturer}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-teal-900 mb-1">Preço de Venda (Kz) *</label>
                <input
                  type="number"
                  min="100"
                  step="50"
                  value={editPrice}
                  onChange={(e) => setEditPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-teal-300 bg-teal-50/20 font-bold text-slate-900 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Stock Atual (un.) *</label>
                <input
                  type="number"
                  min="0"
                  value={editStock}
                  onChange={(e) => setEditStock(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Stock Mínimo (Alerta)</label>
                <input
                  type="number"
                  min="1"
                  value={editMinStock}
                  onChange={(e) => setEditMinStock(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nº do Lote</label>
                <input
                  type="text"
                  value={editBatch}
                  onChange={(e) => setEditBatch(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">Data de Validade</label>
                <input
                  type="date"
                  value={editExpiry}
                  onChange={(e) => setEditExpiry(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white shadow-sm"
              >
                Salvar Alterações
              </button>
            </div>
          </form>
        </Modal>
      )}

      <Modal
        isOpen={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        title="Adicionar Medicamento ao Stock"
        description={`Registar novo produto no inventário de ${activePharmacy?.name}`}
        maxWidth="2xl"
      >
        <form onSubmit={handleSaveMedicine} className="space-y-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between p-2.5 bg-[#edf5f2] rounded-2xl border border-[#dcebe6]">
            <span className="font-bold text-forest-950 text-xs">Origem do Medicamento:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setIsNewMaster(false)}
                className={`px-3 py-1.5 rounded-full font-bold text-xs transition-all ${
                  !isNewMaster
                    ? "bg-forest-900 text-white shadow-pill"
                    : "bg-white text-forest-900 border border-[#dcebe6]"
                }`}
              >
                Catálogo Existente
              </button>
              <button
                type="button"
                onClick={() => setIsNewMaster(true)}
                className={`px-3 py-1.5 rounded-full font-bold text-xs transition-all ${
                  isNewMaster
                    ? "bg-forest-900 text-white shadow-pill"
                    : "bg-white text-forest-900 border border-[#dcebe6]"
                }`}
              >
                + Novo Medicamento
              </button>
            </div>
          </div>

          {!isNewMaster ? (
            <div>
              <label className="block text-xs font-bold text-forest-950 mb-1.5">
                Selecione o Medicamento do Catálogo Geral
              </label>
              <select
                value={selectedMedId}
                onChange={(e) => setSelectedMedId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#dcebe6] bg-white text-forest-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-mint-500/20 focus:border-forest-900"
                required
              >
                <option value="">-- Escolha um medicamento --</option>
                {medicines.map((med) => (
                  <option key={med.id} value={med.id}>
                    {med.name} — {med.dosage} ({med.manufacturer})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="space-y-3 p-3.5 bg-mint-50/40 rounded-2xl border border-mint-100">
              <p className="text-xs font-bold text-forest-900 uppercase tracking-wider">Ficha Técnica Geral</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Nome Comercial *</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ex: Ciprofloxacina Generis 500mg"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Princípio Ativo *</label>
                  <input
                    type="text"
                    value={newIngredient}
                    onChange={(e) => setNewIngredient(e.target.value)}
                    placeholder="Ex: Cloridrato de Ciprofloxacina"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Dosagem & Forma</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newDosage}
                      onChange={(e) => setNewDosage(e.target.value)}
                      placeholder="500 mg"
                      className="w-1/2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                    />
                    <input
                      type="text"
                      value={newForm}
                      onChange={(e) => setNewForm(e.target.value)}
                      placeholder="Comprimido"
                      className="w-1/2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Categoria Terapêutica</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as MedicineCategory)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                  >
                    {masterCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Laboratório / Fabricante</label>
                  <input
                    type="text"
                    value={newManufacturer}
                    onChange={(e) => setNewManufacturer(e.target.value)}
                    placeholder="Ex: Generis / Cinfa"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prescriptionReq}
                      onChange={(e) => setPrescriptionReq(e.target.checked)}
                      className="w-4 h-4 text-mint-600 rounded border-slate-300 focus:ring-mint-500"
                    />
                    <span>Exige Receita Médica Obrigatória</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-[#edf4f2]">
            <p className="text-xs font-bold text-forest-950 uppercase tracking-wider mb-2">
              Preço & Inventário da Farmácia
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-forest-900 mb-1">Preço de Venda (Kz) *</label>
                <input
                  type="number"
                  min="100"
                  step="50"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-mint-300 bg-mint-50/40 font-bold text-forest-950 text-xs sm:text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Stock Inicial (un.) *</label>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Stock Mínimo (Alerta)</label>
                <input
                  type="number"
                  min="1"
                  value={minStock}
                  onChange={(e) => setMinStock(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nº do Lote</label>
                <input
                  type="text"
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Data de Validade</label>
                <input
                  type="date"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-[#edf4f2]">
            <button
              type="button"
              onClick={() => setQuickModalOpen(false)}
              className="px-4 py-2 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full text-xs font-bold bg-forest-900 hover:bg-forest-950 text-white shadow-pill"
            >
              Salvar no Inventário
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
