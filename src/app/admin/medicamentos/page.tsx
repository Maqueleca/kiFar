"use client";

import React, { useState } from "react";
import { 
  Pill, 
  Search, 
  Plus, 
  Edit3, 
  ShieldCheck, 
  Filter, 
  Tag, 
  Check, 
  AlertCircle 
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Modal } from "@/components/ui/Modal";
import { Medicine, MedicineCategory } from "@/types";

export default function AdminMedicinesPage() {
  const { medicines, saveMasterMedicine } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [medicineModalOpen, setMedicineModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [activeIngredient, setActiveIngredient] = useState("");
  const [dosage, setDosage] = useState("");
  const [pharmaceuticalForm, setPharmaceuticalForm] = useState("Comprimido");
  const [manufacturer, setManufacturer] = useState("");
  const [category, setCategory] = useState<MedicineCategory>("Analgésicos e Antipiréticos");
  const [description, setDescription] = useState("");
  const [warnings, setWarnings] = useState("");
  const [prescriptionRequired, setPrescriptionRequired] = useState(false);

  const filteredMedicines = medicines.filter((m) => {
    const matchesCategory = selectedCategory === "ALL" || m.category === selectedCategory;
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: MedicineCategory[] = [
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

  const handleOpenAdd = () => {
    setEditingMed(null);
    setName("");
    setActiveIngredient("");
    setDosage("500 mg");
    setPharmaceuticalForm("Comprimido");
    setManufacturer("");
    setCategory("Analgésicos e Antipiréticos");
    setDescription("");
    setWarnings("");
    setPrescriptionRequired(false);
    setMedicineModalOpen(true);
  };

  const handleOpenEdit = (med: Medicine) => {
    setEditingMed(med);
    setName(med.name);
    setActiveIngredient(med.activeIngredient);
    setDosage(med.dosage);
    setPharmaceuticalForm(med.pharmaceuticalForm);
    setManufacturer(med.manufacturer);
    setCategory(med.category);
    setDescription(med.description);
    setWarnings(med.warnings || "");
    setPrescriptionRequired(med.prescriptionRequired);
    setMedicineModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !activeIngredient) {
      alert("Preencha nome e princípio ativo.");
      return;
    }

    saveMasterMedicine({
      id: editingMed ? editingMed.id : undefined,
      name,
      activeIngredient,
      dosage,
      pharmaceuticalForm,
      manufacturer: manufacturer || "Laboratório Homologado",
      category,
      description: description || "Medicamento catalogado no Ki-Farma Angola.",
      warnings,
      prescriptionRequired,
    });

    setMedicineModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Catálogo Mestre Nacional</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Dicionário padronizado de fármacos, dosagens e princípios ativos para toda a rede Ki-Farma
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Medicamento Mestre</span>
        </button>
      </div>

      <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pesquisar por nome comercial, princípio ativo ou fabricante..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="w-full sm:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              <option value="ALL">Todas as Categorias ({medicines.length})</option>
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Medicines */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMedicines.map((med) => (
          <div
            key={med.id}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={med.image || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&auto=format&fit=crop&q=60"}
                    alt={med.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm leading-snug">{med.name}</h4>
                    <p className="text-xs text-indigo-600 font-medium mt-0.5">{med.category}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenEdit(med)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg shrink-0"
                  title="Editar dados cadastrais"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                <p>Princípio Ativo: <strong className="text-slate-800">{med.activeIngredient}</strong></p>
                <p>Dosagem: <strong className="text-slate-800">{med.dosage}</strong> • {med.pharmaceuticalForm}</p>
                <p>Fabricante: <strong className="text-slate-800">{med.manufacturer}</strong></p>
              </div>

              {med.warnings && (
                <p className="mt-2 text-[11px] text-amber-700 bg-amber-50 p-2 rounded-xl border border-amber-100">
                  {med.warnings}
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className={`px-2 py-0.5 rounded-md font-semibold text-[10px] ${
                med.prescriptionRequired
                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}>
                {med.prescriptionRequired ? 'Exige Receita Médica' : 'Venda Livre (MIP)'}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">ID: {med.id}</span>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={medicineModalOpen}
        onClose={() => setMedicineModalOpen(false)}
        title={editingMed ? "Editar Medicamento Mestre" : "Novo Medicamento no Catálogo Nacional"}
        description="Padronização de informações técnicas para a rede Ki-Farma em Angola"
        maxWidth="2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nome Comercial do Medicamento *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Paracetamol Labesfal 500mg"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Princípio Ativo *</label>
              <input
                type="text"
                value={activeIngredient}
                onChange={(e) => setActiveIngredient(e.target.value)}
                placeholder="Ex: Paracetamol"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Dosagem *</label>
              <input
                type="text"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="Ex: 500 mg"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Forma Farmacêutica</label>
              <input
                type="text"
                value={pharmaceuticalForm}
                onChange={(e) => setPharmaceuticalForm(e.target.value)}
                placeholder="Comprimido / Xarope / Pomada"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Laboratório / Fabricante</label>
              <input
                type="text"
                value={manufacturer}
                onChange={(e) => setManufacturer(e.target.value)}
                placeholder="Ex: Labesfal / Hikma / Novartis"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Categoria Terapêutica</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MedicineCategory)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Indicações e Descrição Clínica</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Advertências e Precauções</label>
              <input
                type="text"
                value={warnings}
                onChange={(e) => setWarnings(e.target.value)}
                placeholder="Ex: Não ultrapassar a dose máxima diária."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={prescriptionRequired}
                  onChange={(e) => setPrescriptionRequired(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                />
                <span>Medicamento de Receita Médica Obrigatória (Rx)</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setMedicineModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
            >
              {editingMed ? "Salvar Alterações" : "Adicionar ao Catálogo Mestre"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
