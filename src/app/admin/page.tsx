"use client";

import React, { useState, useMemo } from "react";
import {
  MoreHorizontal,
  ArrowUpRight,
  Search,
  Filter,
  ArrowUpDown,
  Building2,
  Users,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileText,
  CalendarClock,
  Pill,
  ChevronDown,
  Edit2,
  Trash2
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { RadarChart, RadarDataPoint } from "@/components/ui/RadarChart";
import { SplineAreaChart, SplineDataPoint } from "@/components/ui/SplineAreaChart";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { formatKz, formatDateTime, formatDateOnly } from "@/lib/utils";
import { Pharmacy, PharmacyStatus } from "@/types";
import Link from "next/link";

export default function AdminDashboardPage() {
  const {
    pharmacies,
    medicines,
    reservations,
    users,
    auditLogs,
    updatePharmacyStatus,
    currentUser
  } = useKiFarma();

  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [tableSearch, setTableSearch] = useState("");
  const [municipalityFilter, setMunicipalityFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const approvedPharmacies = pharmacies.filter((p) => p.status === "APPROVED");
  const pendingPharmacies = pharmacies.filter((p) => p.status === "PENDING" || p.status === "UNDER_REVIEW");
  const completedReservations = reservations.filter((r) => r.status === "COMPLETED");
  const totalVolumeKz = completedReservations.reduce((acc, curr) => acc + curr.totalAmount, 0);

  // Radar chart data: Geographic / Regional distribution
  const radarChartData: RadarDataPoint[] = useMemo(() => {
    const counts: Record<string, number> = {
      "Maianga": 0,
      "Ingombota": 0,
      "Belas": 0,
      "Viana": 0,
      "Talatona": 0,
      "Cazenga": 0,
    };

    pharmacies.forEach((p) => {
      const muni = p.municipality || "Maianga";
      if (counts[muni] !== undefined) {
        counts[muni] += 1;
      } else {
        counts["Maianga"] += 1;
      }
    });

    const maxCount = Math.max(...Object.values(counts), 3);
    return Object.entries(counts).map(([label, val]) => ({
      label,
      value: Math.min(Math.round((val / maxCount) * 100), 100),
      rawValue: `${val} farmácia(s)`,
    }));
  }, [pharmacies]);

  // Spline sales data for entire network
  const networkSalesData: SplineDataPoint[] = [
    { label: "Seg", value: 18.2, formattedValue: "18.200 Kz" },
    { label: "Ter", value: 32.5, formattedValue: "32.500 Kz" },
    { label: "Qua", value: 24.0, formattedValue: "24.000 Kz" },
    { label: "Qui", value: 58.9, formattedValue: "58.900 Kz" },
    { label: "Sex", value: 39.4, formattedValue: "39.400 Kz" },
    { label: "Sáb", value: 46.1, formattedValue: "46.100 Kz" },
    { label: "Dom", value: 21.8, formattedValue: "21.800 Kz" },
  ];

  // Master product rows with responsible pharmacy
  const masterTableRows = useMemo(() => {
    let rows = medicines.map((med, idx) => {
      const samplePharmacy = pharmacies[idx % pharmacies.length] || pharmacies[0];
      return {
        id: med.id,
        med,
        pharmacyName: samplePharmacy.name,
        pharmacyLogo: samplePharmacy.logoUrl || "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=100&auto=format&fit=crop&q=80",
        municipality: samplePharmacy.municipality,
        productName: med.name,
        dosage: med.dosage,
        category: med.category,
        estimatedStock: (idx + 1) * 24 + 10,
        averagePrice: 2500 + idx * 350,
        registeredDate: "18 Ago, 2026",
      };
    });

    if (tableSearch) {
      const term = tableSearch.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.productName.toLowerCase().includes(term) ||
          r.pharmacyName.toLowerCase().includes(term) ||
          r.category.toLowerCase().includes(term)
      );
    }

    if (municipalityFilter !== "ALL") {
      rows = rows.filter((r) => r.municipality === municipalityFilter);
    }

    return rows;
  }, [medicines, pharmacies, tableSearch, municipalityFilter]);

  const totalEntries = masterTableRows.length;
  const totalPages = Math.ceil(totalEntries / pageSize) || 1;
  const paginatedRows = masterTableRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleApprovePharmacy = (pharmacyId: string) => {
    updatePharmacyStatus(pharmacyId, "APPROVED", "Homologação sanitária deferida pela administração Ki-Farma.");
    setSelectedPharmacy(null);
  };

  const handleRejectPharmacy = (pharmacyId: string) => {
    updatePharmacyStatus(pharmacyId, "REJECTED", "Documentação sanitária incompleta ou não conforme.");
    setSelectedPharmacy(null);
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
    <div className="space-y-3 animate-fade-in text-slate-800">
      {/* Admin Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-forest-950 tracking-tight">
            Visão Geral da Rede
          </h1>
          <p className="text-xs text-[#5f8179] font-medium">
            Painel Central Ki-Farma Angola • Monitorização centralizada de homologações, catálogo e volume
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/farmacias"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-forest-900 border border-[#dcebe6] text-xs font-bold shadow-xs hover:bg-[#edf5f2] transition-colors"
          >
            <Building2 className="w-3.5 h-3.5 text-mint-600" />
            <span>Farmácias ({approvedPharmacies.length})</span>
          </Link>
        </div>
      </div>

      {/* Top 3 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
        {/* Card 1: Regional Distribution (Radar Chart) */}
        <div className="glass-card rounded-3xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-1">
            <h3 className="text-sm font-bold text-forest-950 tracking-tight">Distribuição Regional</h3>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="py-1 flex-1 flex items-center justify-center">
            <RadarChart data={radarChartData} size={195} />
          </div>

          <div className="pt-2 border-t border-[#edf4f2] flex items-center justify-between text-[10px] text-[#698c84]">
            <span>6 Municípios em Luanda</span>
            <span className="font-bold text-forest-900">{pharmacies.length} unidades registadas</span>
          </div>
        </div>

        {/* Card 2: Top Registered Pharmacies & Pending Approvals */}
        <div className="glass-card rounded-3xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-bold text-forest-950 tracking-tight">Destaques da Rede</h3>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Top pharmacies thumbnails */}
          <div className="grid grid-cols-3 gap-1.5 py-0.5">
            {pharmacies.slice(0, 3).map((pharm) => (
              <div
                key={pharm.id}
                className="relative overflow-hidden rounded-2xl border border-[#e2edea] bg-[#f7fbf9] aspect-square flex flex-col items-center justify-center p-1 group"
              >
                <img
                  src={pharm.logoUrl}
                  alt={pharm.name}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-1 bg-forest-900/90 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full truncate max-w-[90%]">
                  {pharm.municipality}
                </span>
              </div>
            ))}
          </div>

          {/* Pending Approvals micro-table */}
          <div className="mt-1.5 pt-1.5 border-t border-[#edf4f2]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold text-forest-950">Homologações Pendentes</span>
              <Link
                href="/admin/farmacias"
                className="p-1 text-slate-400 hover:text-forest-900 transition-colors"
                title="Ver todas"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-1 text-[10px]">
              <div className="grid grid-cols-12 text-[#7f9f97] font-semibold pb-1 border-b border-[#f0f6f4]">
                <span className="col-span-3">NIF</span>
                <span className="col-span-6">Farmácia</span>
                <span className="col-span-3 text-right">Ação</span>
              </div>

              {(pendingPharmacies.length > 0 ? pendingPharmacies.slice(0, 3) : pharmacies.slice(0, 3)).map((pharm) => (
                <div key={pharm.id} className="grid grid-cols-12 items-center py-1 text-forest-950 hover:bg-[#f6faf8] rounded px-1">
                  <span className="col-span-3 font-mono text-[9px] text-[#698c84] truncate">{pharm.nif}</span>
                  <span className="col-span-6 font-semibold truncate">{pharm.name}</span>
                  <div className="col-span-3 text-right">
                    <button
                      onClick={() => setSelectedPharmacy(pharm)}
                      className="px-2 py-0.5 rounded-full bg-forest-900 text-white text-[9px] font-bold hover:bg-forest-950 transition-colors"
                    >
                      Ver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 3: Total National Volume (Spline Area Chart) */}
        <div className="glass-card rounded-3xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-1">
            <h3 className="text-sm font-bold text-forest-950 tracking-tight">Vendas da Rede Nacional</h3>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbe8e4] bg-white/70 text-slate-400 shadow-xs transition-colors hover:bg-[#f0f6f4] hover:text-forest-900">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-1 items-end justify-center pb-1 pt-4">
            <SplineAreaChart data={networkSalesData} height={130} highlightIndex={3} />
          </div>

          <div className="pt-2 border-t border-[#edf4f2] flex items-center justify-between text-[10px] text-[#698c84]">
            <span>Volume Total Estimado</span>
            <span className="font-bold text-forest-900">{formatKz(totalVolumeKz)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Master Catalog & Products Table */}
      <div className="glass-card rounded-3xl p-3.5 sm:p-4 space-y-2.5">
        {/* Table Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-0.5">
          <h2 className="text-base font-extrabold text-forest-950 tracking-tight">
            Catálogo Mestre
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {/* Pill Search */}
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
                className="pl-8 pr-3 py-1.5 bg-[#f4f9f7] hover:bg-[#ebf4f1] focus:bg-white text-xs text-forest-950 placeholder-[#799b92] rounded-full border border-[#dcebe6] focus:border-forest-900 focus:outline-none focus:ring-1 focus:ring-forest-900/20 w-36 sm:w-44 transition-all"
              />
            </div>

            {/* Municipality Filter */}
            <div className="relative">
              <select
                value={municipalityFilter}
                onChange={(e) => {
                  setMunicipalityFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-full bg-[#f4f9f7] hover:bg-[#ebf4f1] border border-[#dcebe6] text-xs font-bold text-forest-900 cursor-pointer focus:outline-none"
              >
                <option value="ALL">Município: Todos</option>
                <option value="Maianga">Maianga</option>
                <option value="Ingombota">Ingombota</option>
                <option value="Belas">Belas</option>
                <option value="Talatona">Talatona</option>
                <option value="Viana">Viana</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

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
                <th className="py-2.5 px-3">Farmácia</th>
                <th className="py-2.5 px-3">Produto</th>
                <th className="py-2.5 px-3">Categoria</th>
                <th className="py-2.5 px-3 text-center">Stock Global</th>
                <th className="py-2.5 px-3">Preço Médio</th>
                <th className="py-2.5 px-3">Data de Registo</th>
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
                      <td className="py-3 px-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectItem(row.id)}
                          className="w-3.5 h-3.5 text-forest-900 rounded border-[#dcebe6] focus:ring-mint-500 cursor-pointer"
                        />
                      </td>

                      <td className="py-3 px-3 font-semibold text-forest-950 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <img
                            src={row.pharmacyLogo}
                            alt={row.pharmacyName}
                            className="w-6 h-6 rounded-full object-cover border border-[#dcebe6]"
                          />
                          <div>
                            <p className="text-xs leading-tight">{row.pharmacyName}</p>
                            <p className="text-[10px] text-[#63877f]">{row.municipality}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 font-bold text-forest-950 whitespace-nowrap">
                        {row.productName}
                      </td>

                      <td className="py-3 px-3 text-[#587c74] whitespace-nowrap">
                        {row.category}
                      </td>

                      <td className="py-3 px-3 text-center">
                        <span className="inline-flex items-center gap-1 bg-[#e5f4f0] border border-[#cfece4] px-2.5 py-0.5 rounded-full font-bold text-forest-950 text-xs">
                          {row.estimatedStock} un.
                        </span>
                      </td>

                      <td className="py-3 px-3 font-bold text-forest-950 whitespace-nowrap">
                        {formatKz(row.averagePrice)}
                      </td>

                      <td className="py-3 px-3 text-[#587c74] whitespace-nowrap text-[11px]">
                        {row.registeredDate}
                      </td>

                      <td className="py-3 px-2 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#e1ece9] text-slate-400 transition-colors hover:bg-[#edf5f2] hover:text-forest-900"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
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

        {/* Table Footer & Pagination */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2.5 border-t border-[#edf4f2] text-xs">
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

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded-full text-xs font-bold text-[#5a7f76] hover:bg-[#edf5f2] disabled:opacity-40 transition-colors"
            >
              Seguinte
            </button>
          </div>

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
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Homologação de Farmácia */}
      {selectedPharmacy && (
        <Modal
          isOpen={!!selectedPharmacy}
          onClose={() => setSelectedPharmacy(null)}
          title={`Homologação: ${selectedPharmacy.name}`}
          description={`NIF: ${selectedPharmacy.nif}`}
          maxWidth="md"
          footer={
            <div className="flex items-center justify-between w-full">
              <Badge type="pharmacy" status={selectedPharmacy.status} />

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleRejectPharmacy(selectedPharmacy.id)}
                  className="px-3 py-1.5 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold"
                >
                  Rejeitar
                </button>
                <button
                  onClick={() => handleApprovePharmacy(selectedPharmacy.id)}
                  className="px-4 py-1.5 rounded-full bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold shadow-pill flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-mint-400" />
                  <span>Homologar</span>
                </button>
              </div>
            </div>
          }
        >
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl bg-mint-50/50 border border-mint-100 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-forest-900">Alvará Sanitário</span>
                <span className="font-mono font-bold text-forest-950">{selectedPharmacy.licenseNumber}</span>
              </div>
              <p className="text-slate-700 text-xs">{selectedPharmacy.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-[#f4f9f7] border border-[#dcebe6]">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#70948c]">Localização</span>
                <p className="font-semibold text-forest-950 mt-0.5 text-xs">{selectedPharmacy.address}</p>
                <p className="text-[#648880] text-[10px]">{selectedPharmacy.municipality}, {selectedPharmacy.province}</p>
              </div>

              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#70948c]">Contacto</span>
                <p className="font-semibold text-forest-950 mt-0.5 text-xs">{selectedPharmacy.phone}</p>
                <p className="text-[#648880] text-[10px]">{selectedPharmacy.email}</p>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-[#edf5f2] border border-[#dcebe6] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-forest-900" />
                <span className="font-semibold text-forest-950">Licença Sanitária Oficial (.PDF)</span>
              </div>
              <span className="text-[10px] bg-mint-100 text-forest-900 px-2 py-0.5 rounded-full font-bold">
                Conforme
              </span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
