"use client";

import React, { useState } from "react";
import { Activity, Search, Shield, User, Clock, FileText } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { formatDateTime } from "@/lib/utils";

export default function AdminAuditPage() {
  const { auditLogs } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [entityFilter, setEntityFilter] = useState<string>("ALL");

  const filteredLogs = auditLogs.filter((log) => {
    const matchesEntity = entityFilter === "ALL" || log.entity === entityFilter;
    const matchesSearch =
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.pharmacyName && log.pharmacyName.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesEntity && matchesSearch;
  });

  const entities = [
    { key: "ALL", label: "Todos os Registos", count: auditLogs.length },
    { key: "Pharmacy", label: "Farmácias", count: auditLogs.filter(l => l.entity === "Pharmacy").length },
    { key: "Reservation", label: "Reservas", count: auditLogs.filter(l => l.entity === "Reservation").length },
    { key: "Prescription", label: "Receitas", count: auditLogs.filter(l => l.entity === "Prescription").length },
    { key: "PharmacyMedicine", label: "Preços & Stock", count: auditLogs.filter(l => l.entity === "PharmacyMedicine").length },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Logs de Auditoria & Segurança</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Registo imutável de todas as ações administrativas, alterações de preços e homologações sanitárias
          </p>
        </div>
      </div>

      <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {entities.map((e) => (
            <button
              key={e.key}
              onClick={() => setEntityFilter(e.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                entityFilter === e.key
                  ? "bg-indigo-600 text-white font-semibold shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <span>{e.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                entityFilter === e.key ? "bg-indigo-700 text-white" : "bg-slate-200 text-slate-700"
              }`}>
                {e.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar por ação (ex: APPROVE), nome do operador, detalhes ou farmácia..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Data / Hora</th>
                <th className="py-3 px-4">Operador Responsável</th>
                <th className="py-3 px-4">Ação Executada</th>
                <th className="py-3 px-4">Entidade Afetada</th>
                <th className="py-3 px-4">Detalhes da Modificação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4 whitespace-nowrap text-slate-500 text-xs font-mono">
                    {formatDateTime(log.createdAt)}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="font-semibold text-slate-900">{log.userName}</div>
                    {log.pharmacyName && (
                      <div className="text-[11px] text-slate-400">{log.pharmacyName}</div>
                    )}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
                      {log.action}
                    </span>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap text-slate-600 font-medium">
                    {log.entity}
                  </td>

                  <td className="py-3 px-4 text-slate-700 max-w-md">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
