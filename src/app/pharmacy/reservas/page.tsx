"use client";

import React, { useState } from "react";
import { 
  CalendarClock, 
  Search, 
  Filter, 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileSpreadsheet, 
  Eye, 
  AlertCircle,
  ShoppingBag
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { formatKz, formatDateTime } from "@/lib/utils";
import { Reservation, ReservationStatus } from "@/types";

export default function ReservationsPage() {
  const { activePharmacy, reservations, updateReservationStatus } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  const pharmacyReservations = reservations.filter(
    r => r.pharmacyId === activePharmacy?.id
  );

  const filteredReservations = pharmacyReservations.filter((res) => {
    const matchesStatus = statusFilter === "ALL" || res.status === statusFilter;
    const matchesSearch =
      res.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.customerPhone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  const statuses: { key: string; label: string; count: number }[] = [
    { key: "ALL", label: "Todas", count: pharmacyReservations.length },
    { key: "PENDING", label: "Pendentes", count: pharmacyReservations.filter(r => r.status === "PENDING").length },
    { key: "CONFIRMED", label: "Confirmadas", count: pharmacyReservations.filter(r => r.status === "CONFIRMED").length },
    { key: "PROCESSING", label: "Em Preparação", count: pharmacyReservations.filter(r => r.status === "PROCESSING").length },
    { key: "READY", label: "Prontas", count: pharmacyReservations.filter(r => r.status === "READY").length },
    { key: "COMPLETED", label: "Concluídas", count: pharmacyReservations.filter(r => r.status === "COMPLETED").length },
    { key: "CANCELLED", label: "Canceladas", count: pharmacyReservations.filter(r => r.status === "CANCELLED" || r.status === "REJECTED").length },
  ];

  const handleStatusUpdate = (resId: string, newStatus: ReservationStatus, reason?: string) => {
    updateReservationStatus(resId, newStatus, reason);
    if (selectedReservation?.id === resId) {
      setSelectedReservation(prev => prev ? { ...prev, status: newStatus, rejectionReason: reason } : null);
    }
  };

  const handleConfirmReject = () => {
    if (!selectedReservation) return;
    handleStatusUpdate(selectedReservation.id, "REJECTED", rejectionReason || "Medicamento temporariamente indisponível no stock.");
    setRejectModalOpen(false);
    setRejectionReason("");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Gestão de Reservas de Clientes</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Controle de pedidos e levantamento no balcão da unidade {activePharmacy?.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              alert("Exportando relatório de reservas para Excel / CSV...");
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-xs"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Exportar CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {statuses.map((s) => (
            <button
              key={s.key}
              onClick={() => setStatusFilter(s.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                statusFilter === s.key
                  ? "bg-teal-600 text-white font-semibold shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <span>{s.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                statusFilter === s.key ? "bg-teal-700 text-white" : "bg-slate-200 text-slate-700"
              }`}>
                {s.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar por código (ex: KF-2026-000145), nome do cliente ou telefone (+244)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
      </div>

      {/* Table of Reservations */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        {filteredReservations.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <CalendarClock className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-semibold text-slate-600">Nenhuma reserva encontrada</p>
            <p className="text-xs text-slate-400 mt-1">Tente ajustar o termo de pesquisa ou o filtro de estado.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Código & Data</th>
                  <th className="py-3 px-4">Cliente & Contacto</th>
                  <th className="py-3 px-4">Medicamentos</th>
                  <th className="py-3 px-4 text-right">Total (Kz)</th>
                  <th className="py-3 px-4 text-center">Estado</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReservations.map((res) => (
                  <tr key={res.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-teal-700 font-mono">{res.code}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{formatDateTime(res.createdAt)}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{res.customerName}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{res.customerPhone}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-800 font-medium truncate max-w-xs">
                        {res.items.map(i => `${i.quantity}x ${i.medicineName}`).join(", ")}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {res.items.length} item(s) selecionado(s)
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-slate-900 whitespace-nowrap">
                      {formatKz(res.totalAmount)}
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <Badge type="reservation" status={res.status} size="sm" />
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedReservation(res)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                          title="Ver detalhes da reserva"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {res.status === "PENDING" && (
                          <button
                            onClick={() => handleStatusUpdate(res.id, "CONFIRMED")}
                            className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs shadow-xs"
                          >
                            Confirmar
                          </button>
                        )}

                        {res.status === "CONFIRMED" && (
                          <button
                            onClick={() => handleStatusUpdate(res.id, "PROCESSING")}
                            className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-xs"
                          >
                            Preparar
                          </button>
                        )}

                        {res.status === "PROCESSING" && (
                          <button
                            onClick={() => handleStatusUpdate(res.id, "READY")}
                            className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs shadow-xs"
                          >
                            Pronta
                          </button>
                        )}

                        {res.status === "READY" && (
                          <button
                            onClick={() => handleStatusUpdate(res.id, "COMPLETED")}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Entregar</span>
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

      {/* Modal de Detalhes da Reserva */}
      {selectedReservation && (
        <Modal
          isOpen={!!selectedReservation}
          onClose={() => setSelectedReservation(null)}
          title={`Detalhes da Reserva ${selectedReservation.code}`}
          description={`Submetida pelo cliente em ${formatDateTime(selectedReservation.createdAt)}`}
          maxWidth="xl"
          footer={
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
              <Badge type="reservation" status={selectedReservation.status} />

              <div className="flex items-center gap-2">
                {selectedReservation.status === "PENDING" && (
                  <>
                    <button
                      onClick={() => setRejectModalOpen(true)}
                      className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold"
                    >
                      Rejeitar Pedido
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedReservation.id, "CONFIRMED")}
                      className="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm"
                    >
                      Confirmar Reserva
                    </button>
                  </>
                )}

                {selectedReservation.status === "CONFIRMED" && (
                  <button
                    onClick={() => handleStatusUpdate(selectedReservation.id, "PROCESSING")}
                    className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-sm"
                  >
                    Separar no Armazém (Preparando)
                  </button>
                )}

                {selectedReservation.status === "PROCESSING" && (
                  <button
                    onClick={() => handleStatusUpdate(selectedReservation.id, "READY")}
                    className="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm"
                  >
                    Marcar como Pronta p/ Levantamento
                  </button>
                )}

                {selectedReservation.status === "READY" && (
                  <button
                    onClick={() => handleStatusUpdate(selectedReservation.id, "COMPLETED")}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Concluir e Entregar no Balcão</span>
                  </button>
                )}
              </div>
            </div>
          }
        >
          <div className="space-y-4 text-xs sm:text-sm">
            {/* Status Step Bar */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-[11px]">
              <div className={`font-semibold ${selectedReservation.status === 'PENDING' ? 'text-amber-600' : 'text-slate-400'}`}>
                1. Pendente
              </div>
              <span className="text-slate-300">➔</span>
              <div className={`font-semibold ${selectedReservation.status === 'CONFIRMED' ? 'text-blue-600' : 'text-slate-400'}`}>
                2. Confirmada
              </div>
              <span className="text-slate-300">➔</span>
              <div className={`font-semibold ${selectedReservation.status === 'PROCESSING' ? 'text-purple-600' : 'text-slate-400'}`}>
                3. Preparando
              </div>
              <span className="text-slate-300">➔</span>
              <div className={`font-semibold ${selectedReservation.status === 'READY' ? 'text-teal-600' : 'text-slate-400'}`}>
                4. Pronta
              </div>
              <span className="text-slate-300">➔</span>
              <div className={`font-semibold ${selectedReservation.status === 'COMPLETED' ? 'text-emerald-600' : 'text-slate-400'}`}>
                5. Concluída
              </div>
            </div>

            {/* QR Code de Validação */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-teal-50/70 border border-teal-200">
              <div className="p-2.5 bg-white rounded-xl border border-teal-200 shadow-xs shrink-0">
                <QrCode className="w-12 h-12 text-teal-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-teal-900">QR Code de Levantamento do Balcão</p>
                <p className="font-mono text-sm font-bold text-teal-700 mt-0.5">{selectedReservation.qrCode}</p>
                <p className="text-xs text-teal-800/80 mt-1">Apresentado pelo cliente para levantamento dos medicamentos.</p>
              </div>
            </div>

            {/* Dados do Cliente */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cliente</span>
                <p className="font-semibold text-slate-900 mt-0.5">{selectedReservation.customerName}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Telefone</span>
                <p className="font-semibold text-slate-900 mt-0.5">{selectedReservation.customerPhone}</p>
              </div>
            </div>

            {/* Lista de Medicamentos */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Medicamentos Requisitados</p>
              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                {selectedReservation.items.map((item) => (
                  <div key={item.id} className="p-3 flex items-center justify-between bg-white text-xs">
                    <div>
                      <p className="font-semibold text-slate-900">{item.medicineName}</p>
                      <p className="text-slate-500 text-[11px]">
                        Dosagem: {item.dosage} • Quantidade: {item.quantity} un. • Preço Unitário: {formatKz(item.unitPrice)}
                      </p>
                    </div>
                    <span className="font-bold text-slate-900">{formatKz(item.totalPrice)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100 text-sm font-bold text-slate-900">
                <span>Valor Total:</span>
                <span className="text-base text-teal-700">{formatKz(selectedReservation.totalAmount)}</span>
              </div>
            </div>

            {selectedReservation.notes && (
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
                <p className="font-semibold text-amber-900">Observação do Cliente:</p>
                <p className="text-amber-800 mt-0.5">{selectedReservation.notes}</p>
              </div>
            )}

            {selectedReservation.rejectionReason && (
              <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200 text-xs">
                <p className="font-semibold text-rose-900">Motivo de Rejeição:</p>
                <p className="text-rose-800 mt-0.5">{selectedReservation.rejectionReason}</p>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Modal de Rejeição */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Rejeitar Reserva"
        description="Indique o motivo pelo qual a reserva não pode ser atendida no momento."
        maxWidth="md"
        footer={
          <div className="flex justify-end gap-2 w-full">
            <button
              onClick={() => setRejectModalOpen(false)}
              className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmReject}
              className="px-4 py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-xl"
            >
              Confirmar Rejeição
            </button>
          </div>
        }
      >
        <div className="space-y-3 text-xs">
          <label className="block font-semibold text-slate-700">Motivo da Rejeição para o Cliente *</label>
          <textarea
            rows={3}
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Ex: Medicamento esgotado temporariamente no nosso armazém. Recomendamos consultar a Farmácia Central de Talatona."
            className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
          />
        </div>
      </Modal>
    </div>
  );
}
