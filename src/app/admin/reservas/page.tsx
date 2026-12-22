"use client";

import React, { useState } from "react";
import { CalendarClock, Search, Building2, Phone, Eye } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { formatKz, formatDateTime } from "@/lib/utils";
import { Reservation } from "@/types";

export default function AdminReservationsPage() {
  const { reservations, pharmacies } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  const filteredReservations = reservations.filter((res) => {
    const matchesStatus = statusFilter === "ALL" || res.status === statusFilter;
    const matchesSearch =
      res.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.pharmacyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.customerPhone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Monitorização Global de Reservas</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Acompanhamento centralizado de todas as transações e reservas no país
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar por código (KF-...), cliente, farmácia ou telefone..."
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
                <th className="py-3 px-4">Código & Data</th>
                <th className="py-3 px-4">Farmácia Responsável</th>
                <th className="py-3 px-4">Cliente</th>
                <th className="py-3 px-4">Itens</th>
                <th className="py-3 px-4 text-right">Valor (Kz)</th>
                <th className="py-3 px-4 text-center">Estado</th>
                <th className="py-3 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReservations.map((res) => (
                <tr key={res.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-indigo-700 font-mono">{res.code}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{formatDateTime(res.createdAt)}</div>
                  </td>

                  <td className="py-3 px-4 font-medium text-slate-900">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>{res.pharmacyName}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{res.customerName}</div>
                    <div className="text-[11px] text-slate-500">{res.customerPhone}</div>
                  </td>

                  <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                    {res.items.map(i => `${i.quantity}x ${i.medicineName}`).join(", ")}
                  </td>

                  <td className="py-3 px-4 text-right font-bold text-slate-900 whitespace-nowrap">
                    {formatKz(res.totalAmount)}
                  </td>

                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <Badge type="reservation" status={res.status} size="sm" />
                  </td>

                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => setSelectedReservation(res)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Ver</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedReservation && (
        <Modal
          isOpen={!!selectedReservation}
          onClose={() => setSelectedReservation(null)}
          title={`Auditoria da Reserva ${selectedReservation.code}`}
          description={`Farmácia: ${selectedReservation.pharmacyName} • Criada em ${formatDateTime(selectedReservation.createdAt)}`}
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Cliente</span>
                <p className="font-bold text-slate-900 mt-0.5">{selectedReservation.customerName}</p>
                <p className="text-slate-500">{selectedReservation.customerPhone}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Unidade</span>
                <p className="font-bold text-slate-900 mt-0.5">{selectedReservation.pharmacyName}</p>
                <p className="font-mono text-indigo-700 font-bold">{selectedReservation.qrCode}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-slate-400 mb-2">Produtos da Reserva</p>
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
                {selectedReservation.items.map(item => (
                  <div key={item.id} className="p-2.5 flex items-center justify-between bg-white text-xs">
                    <div>
                      <p className="font-semibold text-slate-900">{item.medicineName}</p>
                      <p className="text-slate-500 text-[11px]">{item.quantity} un. x {formatKz(item.unitPrice)}</p>
                    </div>
                    <span className="font-bold text-slate-900">{formatKz(item.totalPrice)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100 font-bold text-sm">
                <span>Total:</span>
                <span className="text-indigo-700">{formatKz(selectedReservation.totalAmount)}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
