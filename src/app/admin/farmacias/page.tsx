"use client";

import React, { useState } from "react";
import { 
  Building2, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Eye, 
  MapPin, 
  Phone, 
  Mail,
  FileText,
  Plus
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Pharmacy, PharmacyStatus } from "@/types";

export default function AdminPharmaciesPage() {
  const { pharmacies, updatePharmacyStatus } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);

  const filteredPharmacies = pharmacies.filter((p) => {
    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.nif.includes(searchTerm) ||
      p.municipality.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statuses = [
    { key: "ALL", label: "Todas", count: pharmacies.length },
    { key: "APPROVED", label: "Aprovadas / Ativas", count: pharmacies.filter(p => p.status === "APPROVED").length },
    { key: "PENDING", label: "Pendentes", count: pharmacies.filter(p => p.status === "PENDING").length },
    { key: "UNDER_REVIEW", label: "Em Análise", count: pharmacies.filter(p => p.status === "UNDER_REVIEW").length },
    { key: "SUSPENDED", label: "Suspensas", count: pharmacies.filter(p => p.status === "SUSPENDED").length },
  ];

  const handleAction = (pharmacyId: string, status: PharmacyStatus, note?: string) => {
    updatePharmacyStatus(pharmacyId, status, note);
    if (selectedPharmacy?.id === pharmacyId) {
      setSelectedPharmacy(prev => prev ? { ...prev, status } : null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Gestão & Homologação de Farmácias</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Aprovação, licenciamento sanitário e auditoria da rede nacional Ki-Farma em Angola
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {statuses.map((s) => (
            <button
              key={s.key}
              onClick={() => setStatusFilter(s.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                statusFilter === s.key
                  ? "bg-indigo-600 text-white font-semibold shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <span>{s.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                statusFilter === s.key ? "bg-indigo-700 text-white" : "bg-slate-200 text-slate-700"
              }`}>
                {s.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar por nome da farmácia, NIF, município (ex: Talatona, Maianga) ou nº do alvará..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Table of Pharmacies */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        {filteredPharmacies.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <Building2 className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-semibold text-slate-600">Nenhuma farmácia encontrada</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Farmácia & NIF</th>
                  <th className="py-3 px-4">Município / Província</th>
                  <th className="py-3 px-4">Contacto & Horário</th>
                  <th className="py-3 px-4">Alvará Sanitário</th>
                  <th className="py-3 px-4 text-center">Estado</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPharmacies.map((pharm) => (
                  <tr key={pharm.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={pharm.logoUrl}
                          alt={pharm.name}
                          className="w-9 h-9 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900">{pharm.name}</div>
                          <div className="text-[11px] text-slate-500 font-mono mt-0.5">NIF: {pharm.nif}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">{pharm.municipality}, {pharm.province}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-xs">{pharm.address}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-mono text-slate-700">{pharm.phone}</div>
                      <div className="text-[11px] text-slate-500">{pharm.openingHours}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-mono text-xs font-semibold text-indigo-700">{pharm.licenseNumber}</div>
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <Badge type="pharmacy" status={pharm.status} size="sm" />
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedPharmacy(pharm)}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold"
                        >
                          Gerir
                        </button>

                        {(pharm.status === "PENDING" || pharm.status === "UNDER_REVIEW") && (
                          <button
                            onClick={() => handleAction(pharm.id, "APPROVED", "Homologação aprovada pelo Super Admin.")}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                          >
                            Aprovar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Gestão da Farmácia */}
      {selectedPharmacy && (
        <Modal
          isOpen={!!selectedPharmacy}
          onClose={() => setSelectedPharmacy(null)}
          title={`Registo: ${selectedPharmacy.name}`}
          description={`Processo Sanitário Nº ${selectedPharmacy.licenseNumber}`}
          maxWidth="lg"
          footer={
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
              <Badge type="pharmacy" status={selectedPharmacy.status} />

              <div className="flex items-center gap-2">
                {selectedPharmacy.status !== "APPROVED" && (
                  <button
                    onClick={() => handleAction(selectedPharmacy.id, "APPROVED", "Farmácia aprovada e ativada.")}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                  >
                    Aprovar Farmácia
                  </button>
                )}

                {selectedPharmacy.status === "APPROVED" && (
                  <button
                    onClick={() => handleAction(selectedPharmacy.id, "SUSPENDED", "Suspensão temporária por auditoria.")}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm"
                  >
                    Suspender Unidade
                  </button>
                )}

                {selectedPharmacy.status === "SUSPENDED" && (
                  <button
                    onClick={() => handleAction(selectedPharmacy.id, "APPROVED", "Reativação de conta.")}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm"
                  >
                    Reativar Farmácia
                  </button>
                )}
              </div>
            </div>
          }
        >
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">NIF</span>
                <p className="font-mono font-bold text-slate-900 mt-0.5">{selectedPharmacy.nif}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Alvará Sanitário</span>
                <p className="font-mono font-bold text-indigo-700 mt-0.5">{selectedPharmacy.licenseNumber}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Contacto</span>
                <p className="text-slate-800 mt-0.5">{selectedPharmacy.phone}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email</span>
                <p className="text-slate-800 mt-0.5">{selectedPharmacy.email}</p>
              </div>
              <div className="col-span-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Endereço Físico</span>
                <p className="text-slate-800 mt-0.5">{selectedPharmacy.address} ({selectedPharmacy.municipality}, {selectedPharmacy.province})</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-indigo-50/50 border border-indigo-100 text-xs">
              <p className="font-bold text-indigo-900">Descrição Comercial:</p>
              <p className="text-slate-700 mt-1 leading-relaxed">{selectedPharmacy.description}</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
