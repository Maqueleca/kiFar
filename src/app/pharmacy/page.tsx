"use client";

import React, { useState, useMemo } from "react";
import {
  MoreHorizontal,
  ArrowUpRight,
  Search,
  Filter,
  ArrowUpDown,
  Edit2,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  AlertTriangle,
  CalendarClock,
  Pill,
  ShoppingBag,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { RadarChart, RadarDataPoint } from "@/components/ui/RadarChart";
import { SplineAreaChart, SplineDataPoint } from "@/components/ui/SplineAreaChart";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { formatKz, formatDateTime, formatDateOnly } from "@/lib/utils";
import { Reservation, ReservationStatus, PharmacyMedicine, Medicine } from "@/types";
import Link from "next/link";

export default function PharmacyDashboardPage() {
  const {
    currentUser,
    activePharmacy,
    reservations,
    prescriptions,
    pharmacyMedicines,
    medicines,
    savePharmacyMedicine,
    updateReservationStatus
  } = useKiFarma();

  // Search & Filter states for the bottom table
  const [tableSearch, setTableSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"name" | "price" | "date">("name");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  // Filter pharmacy specific data
  const currentPharmacyMeds = useMemo(() => {
    return pharmacyMedicines.filter((pm) => pm.pharmacyId === activePharmacy?.id);
  }, [pharmacyMedicines, activePharmacy]);

  const outOfStockItems = useMemo(() => {
    return currentPharmacyMeds.filter((pm) => pm.stock === 0 || pm.status === "OUT_OF_STOCK");
  }, [currentPharmacyMeds]);

  const lowStockItems = useMemo(() => {
    return currentPharmacyMeds.filter((pm) => pm.stock > 0 && pm.stock <= pm.minimumStock);
  }, [currentPharmacyMeds]);

  const pharmacyReservations = useMemo(() => {
    return reservations.filter((r) => r.pharmacyId === activePharmacy?.id);
  }, [reservations, activePharmacy]);

  // Radar chart data based on categories
  const radarChartData: RadarDataPoint[] = useMemo(() => {
    const counts: Record<string, number> = {
      Analgésicos: 0,
      Antibióticos: 0,
      Cardiovascular: 0,
      Digestivo: 0,
      Vitaminas: 0,
      Respiratório: 0,
    };

    currentPharmacyMeds.forEach((pm) => {
      const med = medicines.find((m) => m.id === pm.medicineId);
      if (!med) return;
      if (med.category.includes("Analgésico")) counts.Analgésicos += pm.stock;
      else if (med.category.includes("Antibiótico")) counts.Antibióticos += pm.stock;
      else if (med.category.includes("Cardiovascular")) counts.Cardiovascular += pm.stock;
      else if (med.category.includes("Gastrointestinal") || med.category.includes("Digestivo")) counts.Digestivo += pm.stock;
      else if (med.category.includes("Vitamina")) counts.Vitaminas += pm.stock;
      else counts.Respiratório += pm.stock;
    });

    const maxStock = Math.max(...Object.values(counts), 20);
    return Object.entries(counts).map(([label, val]) => ({
      label,
      value: Math.min(Math.round((val / maxStock) * 100), 100),
      rawValue: `${val} un.`,
    }));
  }, [currentPharmacyMeds, medicines]);

  // Spline sales data
  const salesTrendData: SplineDataPoint[] = [
    { label: "Seg", value: 8.5, formattedValue: "8.500 Kz" },
    { label: "Ter", value: 14.2, formattedValue: "14.200 Kz" },
    { label: "Qua", value: 11.0, formattedValue: "11.000 Kz" },
    { label: "Qui", value: 28.5, formattedValue: "28.500 Kz" },
    { label: "Sex", value: 16.4, formattedValue: "16.400 Kz" },
    { label: "Sáb", value: 22.1, formattedValue: "22.100 Kz" },
    { label: "Dom", value: 9.8, formattedValue: "9.800 Kz" },
  ];

  // Combined product table rows
  const tableRows = useMemo(() => {
    // Join pharmacy medicines with master medicines and sample client/attendant names
    const samplePersons = [
      { name: "Susan Williams", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
      { name: "Bentley Howard", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Evelyn Johnson", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80" },
      { name: "Carlos Manuel", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" },
      { name: "Ana Beatriz", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" },
      { name: "Teresa Van-Dúnem", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" },
    ];

    let rows = currentPharmacyMeds.map((pm, idx) => {
      const med = medicines.find((m) => m.id === pm.medicineId);
      const person = samplePersons[idx % samplePersons.length];
      return {
        id: pm.id,
        pm,
        med,
        personName: person.name,
        personAvatar: person.avatar,
        productName: med?.name || "Medicamento",
        category: med?.category || "Geral",
        quantity: pm.stock,
        unitPrice: pm.price,
        totalPrice: pm.price * (pm.stock > 0 ? 1 : 1),
        expiryDate: pm.expirationDate ? formatDateOnly(pm.expirationDate) : "22 Abr, 2026",
      };
    });

    if (tableSearch) {
      const term = tableSearch.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.productName.toLowerCase().includes(term) ||
          r.personName.toLowerCase().includes(term) ||
          r.category.toLowerCase().includes(term)
      );
    }

    if (categoryFilter !== "ALL") {
      rows = rows.filter((r) => r.category === categoryFilter);
    }

    return rows;
  }, [currentPharmacyMeds, medicines, tableSearch, categoryFilter]);

  // Pagination calculations
  const totalEntries = tableRows.length;
  const totalPages = Math.ceil(totalEntries / pageSize) || 1;
  const paginatedRows = tableRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Stepper handlers
  const handleQuantityChange = (pmId: string, delta: number) => {
    const targetItem = currentPharmacyMeds.find((item) => item.id === pmId);
    if (!targetItem) return;
    const newStock = Math.max(0, targetItem.stock + delta);
    savePharmacyMedicine({
      ...targetItem,
      stock: newStock,
      status: newStock === 0 ? "OUT_OF_STOCK" : "AVAILABLE",
    });
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedItems(paginatedRows.map((r) => r.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4 animate-fade-in text-slate-800">
      {/* Page Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-forest-950 tracking-tight">
            Inventário de Produtos
          </h1>
          <p className="text-xs text-[#5f8179] font-medium">
            Painel da unidade <strong className="text-forest-900">{activePharmacy?.name}</strong> • Visão compacta de inventário e vendas
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/pharmacy/reservas"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-forest-900 border border-[#dcebe6] text-xs font-bold shadow-xs hover:bg-[#edf5f2] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-mint-600" />
            <span>Reservas ({pharmacyReservations.filter((r) => r.status === "PENDING").length})</span>
          </Link>
        </div>
      </div>

      {/* Top 3 Cards Grid matching reference mockup */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
        {/* Card 1: Product Distribution (Radar Chart) */}
        <div className="glass-card glass-card-hover rounded-3xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-1">
            <h3 className="text-sm font-bold text-forest-950 tracking-tight">Distribuição de Produtos</h3>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="py-2 flex-1 flex items-center justify-center">
            <RadarChart data={radarChartData} size={210} />
          </div>

          <div className="pt-2 border-t border-white/60 flex items-center justify-between text-[10px] text-[#698c84]">
            <span>6 Categorias Ativas</span>
            <span className="font-bold text-forest-900">Total: {currentPharmacyMeds.reduce((acc, m) => acc + m.stock, 0)} un.</span>
          </div>
        </div>

        {/* Card 2: Top-Selling Products & Out of Stock List */}
        <div className="glass-card glass-card-hover rounded-3xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-bold text-forest-950 tracking-tight">Produtos Mais Vendidos</h3>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Product image thumbnails row */}
          <div className="grid grid-cols-3 gap-2 py-1">
            {[
              {
                id: "med-thumb-1",
                name: "Paracetamol",
                img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80",
                tag: "Top"
              },
              {
                id: "med-thumb-2",
                name: "Amoxicilina",
                img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=150&auto=format&fit=crop&q=80",
                tag: "Alta"
              },
              {
                id: "med-thumb-3",
                name: "Vitamina C",
                img: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=150&auto=format&fit=crop&q=80",
                tag: "Destaque"
              },
            ].map((prod) => (
              <div
                key={prod.id}
                className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/40 aspect-square flex flex-col items-center justify-center p-1 group shadow-xs"
              >
                <img
                  src={prod.img}
                  alt={prod.name}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-1 right-1 bg-forest-900 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow-xs">
                  {prod.tag}
                </span>
              </div>
            ))}
          </div>

          {/* Out of Stock micro-table matching reference */}
          <div className="mt-2 pt-2 border-t border-white/60">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-forest-950">Produtos em Falta</span>
              <Link
                href="/pharmacy/stock"
                className="p-1 text-slate-400 hover:text-forest-900 transition-colors"
                title="Ver stock completo"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-1 text-[10px]">
              <div className="grid grid-cols-12 text-[#7f9f97] font-semibold pb-1 border-b border-white/50">
                <span className="col-span-3">ID do Produto</span>
                <span className="col-span-6">Nome</span>
                <span className="col-span-3 text-right">Estado</span>
              </div>

              {(outOfStockItems.length > 0 ? outOfStockItems.slice(0, 4) : currentPharmacyMeds.slice(0, 4)).map((item, idx) => {
                const med = medicines.find((m) => m.id === item.medicineId);
                const isOutOfStock = item.stock === 0;
                const days = ["2 dias", "4 dias", "6 dias", "8 dias"][idx % 4];

                return (
                  <div key={item.id} className="grid grid-cols-12 items-center py-0.5 text-forest-950 hover:bg-white/50 rounded px-1">
                    <span className="col-span-3 font-mono text-[9px] text-[#698c84]">9353{idx}35</span>
                    <span className="col-span-6 font-semibold truncate">{med?.name || `Medicamento ${idx + 1}`}</span>
                    <span className={`col-span-3 text-right font-medium ${isOutOfStock ? "text-rose-600 font-bold" : "text-[#5d8077]"}`}>
                      {isOutOfStock ? days : `${item.stock} un.`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 3: Total Product Sales (Spline Chart) */}
        <div className="glass-card glass-card-hover rounded-3xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-1">
            <h3 className="text-sm font-bold text-forest-950 tracking-tight">Vendas Totais</h3>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-1 items-end justify-center pb-1 pt-4">
            <SplineAreaChart data={salesTrendData} height={145} highlightIndex={3} />
          </div>

          <div className="pt-2 border-t border-white/60 flex items-center justify-between text-[10px] text-[#698c84]">
            <span>Semana Atual</span>
            <span className="font-bold text-forest-900">Pico: Qui (28.500 Kz)</span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Products List Table Card matching reference image */}
      <div className="glass-card rounded-3xl p-4 sm:p-5 space-y-3">
        {/* Table Card Top Header Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
          <h2 className="text-base font-extrabold text-forest-950 tracking-tight">
            Lista de Produtos
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {/* Pill Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => {
                  setTableSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Pesquisar..."
                className="glass-input pl-8 pr-3 py-1.5 text-xs text-forest-950 placeholder-[#799b92] rounded-full focus:outline-none focus:ring-1 focus:ring-forest-900/20 w-36 sm:w-44 transition-all shadow-xs"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="glass-pill appearance-none pl-3 pr-7 py-1.5 rounded-full hover:bg-white text-xs font-bold text-forest-900 cursor-pointer focus:outline-none shadow-xs"
              >
                <option value="ALL">Filtro: Todos</option>
                <option value="Analgésicos e Antipiréticos">Analgésicos</option>
                <option value="Antibióticos e Antimicrobianos">Antibióticos</option>
                <option value="Anti-inflamatórios">Anti-inflamatórios</option>
                <option value="Saúde Cardiovascular e Hipertensão">Cardiovascular</option>
                <option value="Vitaminas e Suplementos">Vitaminas</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="glass-pill appearance-none pl-3 pr-7 py-1.5 rounded-full hover:bg-white text-xs font-bold text-forest-900 cursor-pointer focus:outline-none shadow-xs"
              >
                <option value="name">Ordenar: Nome</option>
                <option value="price">Ordenar: Preço</option>
                <option value="date">Ordenar: Validade</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* 3-dots Menu Button */}
            <button className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table Contents */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#edf4f2] text-[11px] font-bold text-[#62847c]">
                <th className="py-2.5 px-2 w-8">
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={paginatedRows.length > 0 && selectedItems.length === paginatedRows.length}
                    className="w-3.5 h-3.5 text-forest-900 rounded border-[#dcebe6] focus:ring-mint-500 cursor-pointer"
                  />
                </th>
                <th className="py-2.5 px-3">Nome</th>
                <th className="py-2.5 px-3">Produto</th>
                <th className="py-2.5 px-3">Categoria</th>
                <th className="py-2.5 px-3 text-center">Quantidade</th>
                <th className="py-2.5 px-3">Preço Total</th>
                <th className="py-2.5 px-3">Validade</th>
                <th className="py-2.5 px-2 text-right">Ações</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f6f4]">
              {paginatedRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#688c84]">
                    <Pill className="w-6 h-6 mx-auto mb-1 text-slate-300" />
                    <p className="font-semibold text-xs">Nenhum produto encontrado com estes filtros.</p>
                  </td>
                </tr>
              ) : (
                paginatedRows.map((row) => {
                  const isChecked = selectedItems.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`hover:bg-[#f6faf8] transition-colors group ${isChecked ? "bg-[#eef8f5]" : ""}`}
                    >
                      {/* Checkbox */}
                      <td className="py-3 px-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectItem(row.id)}
                          className="w-3.5 h-3.5 text-forest-900 rounded border-[#dcebe6] focus:ring-mint-500 cursor-pointer"
                        />
                      </td>

                      {/* Responsible Person / Customer Name & Avatar */}
                      <td className="py-3 px-3 font-semibold text-forest-950 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <img
                            src={row.personAvatar}
                            alt={row.personName}
                            className="w-6 h-6 rounded-full object-cover border border-[#dcebe6]"
                          />
                          <span className="text-xs">{row.personName}</span>
                        </div>
                      </td>

                      {/* Product Name */}
                      <td className="py-3 px-3 font-bold text-forest-950 whitespace-nowrap">
                        {row.productName}
                      </td>

                      {/* Category */}
                      <td className="py-3 px-3 text-[#587c74] whitespace-nowrap">
                        {row.category}
                      </td>

                      {/* Quantity with Stepper matching reference pill (- 1 +) */}
                      <td className="py-3 px-3">
                        <div className="flex items-center justify-center">
                          <div className="inline-flex items-center gap-1.5 bg-[#e5f4f0] border border-[#cfece4] px-2 py-0.5 rounded-full">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(row.pm.id, -1)}
                              className="w-4 h-4 rounded-full bg-white hover:bg-forest-900 hover:text-white text-forest-950 flex items-center justify-center text-[10px] font-extrabold transition-colors shadow-xs"
                              title="Diminuir quantidade"
                            >
                              -
                            </button>
                            <span className="font-extrabold text-forest-950 text-xs min-w-[14px] text-center">
                              {row.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(row.pm.id, 1)}
                              className="w-4 h-4 rounded-full bg-white hover:bg-forest-900 hover:text-white text-forest-950 flex items-center justify-center text-[10px] font-extrabold transition-colors shadow-xs"
                              title="Aumentar quantidade"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Total Price */}
                      <td className="py-3 px-3 font-bold text-forest-950 whitespace-nowrap">
                        {formatKz(row.totalPrice)}
                      </td>

                      {/* Expiry Date */}
                      <td className="py-3 px-3 text-[#587c74] whitespace-nowrap text-[11px]">
                        {row.expiryDate}
                      </td>

                      {/* Action Icons matching mockup (Pencil, Trash, 3-dots) */}
                      <td className="py-3 px-2 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              alert(`Editar produto: ${row.productName}`);
                            }}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#e1ece9] text-slate-400 transition-colors hover:bg-[#edf5f2] hover:text-forest-900"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Deseja remover ${row.productName} do inventário?`)) {
                                handleQuantityChange(row.pm.id, -row.quantity);
                              }
                            }}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            className="p-1 rounded text-slate-400 hover:text-forest-900 hover:bg-[#edf5f2] transition-colors"
                          >
                            <MoreHorizontal className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer & Pagination matching reference image */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#edf4f2] text-xs">
          {/* Pagination buttons */}
          <div className="flex items-center gap-1.5 select-none">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded-full text-xs font-bold text-[#5a7f76] hover:bg-[#edf5f2] disabled:opacity-40 transition-colors"
            >
              Anterior
            </button>

            {Array.from({ length: Math.min(totalPages, 5) }).map((_, idx) => {
              const pageNum = idx + 1;
              const isActive = currentPage === pageNum;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-7 h-7 rounded-full text-xs font-bold transition-all flex items-center justify-center ${
                    isActive
                      ? "bg-forest-900 text-white shadow-pill"
                      : "text-[#5a7f76] hover:bg-[#edf5f2]"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {totalPages > 5 && (
              <>
                <span className="text-slate-400 px-1">...</span>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  className={`w-7 h-7 rounded-full text-xs font-bold transition-all flex items-center justify-center ${
                    currentPage === totalPages
                      ? "bg-forest-900 text-white shadow-pill"
                      : "text-[#5a7f76] hover:bg-[#edf5f2]"
                  }`}
                >
                  {totalPages}
                </button>
              </>
            )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded-full text-xs font-bold text-[#5a7f76] hover:bg-[#edf5f2] disabled:opacity-40 transition-colors"
            >
              Seguinte
            </button>
          </div>

          {/* Showing of Entries & Page size dropdown */}
          <div className="flex items-center gap-3 text-xs text-[#63877f]">
            <span>A mostrar {totalEntries} registos</span>

            <div className="relative">
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="appearance-none pl-3 pr-7 py-1 rounded-full bg-[#f4f9f7] hover:bg-[#ebf4f1] border border-[#dcebe6] text-xs font-bold text-forest-950 cursor-pointer focus:outline-none"
              >
                <option value={3}>Mostrar 3</option>
                <option value={5}>Mostrar 5</option>
                <option value={10}>Mostrar 10</option>
                <option value={20}>Mostrar 20</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
