"use client";

import React, { useState } from "react";
import { 
  FileText, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ExternalLink, 
  Sparkles, 
  User, 
  Phone, 
  Eye, 
  Plus, 
  Trash2,
  Stethoscope
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { formatKz, formatDateTime } from "@/lib/utils";
import { Prescription, PrescriptionStatus } from "@/types";

export default function PrescriptionsPage() {
  const { 
    activePharmacy, 
    prescriptions, 
    medicines, 
    pharmacyMedicines, 
    updatePrescriptionStatus, 
    currentUser 
  } = useKiFarma();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [pharmacistNotes, setPharmacistNotes] = useState("");
  const [selectedMedToAdd, setSelectedMedToAdd] = useState("");
  const [approvedList, setApprovedList] = useState<{
    medicineId: string;
    name: string;
    dosage: string;
    quantity: number;
    price: number;
  }[]>([]);

  const pharmacyPrescriptions = prescriptions.filter(
    p => p.pharmacyId === activePharmacy?.id
  );

  const filteredPrescriptions = pharmacyPrescriptions.filter((rx) => {
    const matchesStatus = statusFilter === "ALL" || rx.status === statusFilter;
    const matchesSearch =
      rx.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.customerPhone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  const statuses = [
    { key: "ALL", label: "Todas", count: pharmacyPrescriptions.length },
    { key: "RECEIVED", label: "Recebidas (Pendentes)", count: pharmacyPrescriptions.filter(p => p.status === "RECEIVED").length },
    { key: "UNDER_REVIEW", label: "Em Análise", count: pharmacyPrescriptions.filter(p => p.status === "UNDER_REVIEW").length },
    { key: "APPROVED", label: "Aprovadas", count: pharmacyPrescriptions.filter(p => p.status === "APPROVED").length },
    { key: "REJECTED", label: "Rejeitadas", count: pharmacyPrescriptions.filter(p => p.status === "REJECTED").length },
  ];

  const handleOpenReview = (rx: Prescription) => {
    setSelectedPrescription(rx);
    setPharmacistNotes(rx.pharmacistNotes || "");
    setApprovedList(rx.approvedMedicines || []);
    setReviewModalOpen(true);
  };

  const handleAddMedicineToPrescription = () => {
    if (!selectedMedToAdd) return;
    const med = medicines.find(m => m.id === selectedMedToAdd);
    const pm = pharmacyMedicines.find(p => p.pharmacyId === activePharmacy?.id && p.medicineId === selectedMedToAdd);
    
    if (med) {
      setApprovedList(prev => [
        ...prev,
        {
          medicineId: med.id,
          name: med.name,
          dosage: med.dosage,
          quantity: 1,
          price: pm?.price || 2500,
        }
      ]);
      setSelectedMedToAdd("");
    }
  };

  const handleRemoveMedicine = (index: number) => {
    setApprovedList(prev => prev.filter((_, i) => i !== index));
  };

  const handleApprove = () => {
    if (!selectedPrescription) return;
    updatePrescriptionStatus(
      selectedPrescription.id, 
      "APPROVED", 
      pharmacistNotes || "Receita analisada e validada pelo farmacêutico de serviço.",
      approvedList
    );
    setReviewModalOpen(false);
  };

  const handleReject = () => {
    if (!selectedPrescription) return;
    if (!pharmacistNotes) {
      alert("Por favor, indique a justificação técnica para a rejeição da receita.");
      return;
    }
    updatePrescriptionStatus(
      selectedPrescription.id, 
      "REJECTED", 
      pharmacistNotes,
      []
    );
    setReviewModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Processamento de Receitas Médicas</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Validação técnica de prescrições digitais enviadas por clientes no Ki-Farma
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1.5">
            <Stethoscope className="w-4 h-4" />
            <span>Responsável: {currentUser.name}</span>
          </span>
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
                  ? "bg-blue-600 text-white font-semibold shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <span>{s.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                statusFilter === s.key ? "bg-blue-700 text-white" : "bg-slate-200 text-slate-700"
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
            placeholder="Pesquisar receita por código (RX-...), nome do utente ou telefone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Prescriptions Grid / Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        {filteredPrescriptions.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <FileText className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-semibold text-slate-600">Nenhuma receita encontrada</p>
            <p className="text-xs text-slate-400 mt-1">Não há receitas com este filtro no momento.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Código & Data</th>
                  <th className="py-3 px-4">Utente / Cliente</th>
                  <th className="py-3 px-4">Documento Anexado</th>
                  <th className="py-3 px-4">Notas do Utente</th>
                  <th className="py-3 px-4 text-center">Estado</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPrescriptions.map((rx) => (
                  <tr key={rx.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-blue-700 font-mono">{rx.code}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{formatDateTime(rx.createdAt)}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{rx.customerName}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{rx.customerPhone}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <a
                        href={rx.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium hover:underline text-xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span className="truncate max-w-[140px]">{rx.fileName}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>

                    <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                      {rx.patientNotes || "Sem notas adicionais."}
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <Badge type="prescription" status={rx.status} size="sm" />
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleOpenReview(rx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold shadow-xs transition-colors ${
                          rx.status === 'RECEIVED' 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {rx.status === 'RECEIVED' ? 'Analisar Receita' : 'Ver Detalhes'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Análise de Receita */}
      {selectedPrescription && (
        <Modal
          isOpen={reviewModalOpen}
          onClose={() => setReviewModalOpen(false)}
          title={`Avaliação da Receita ${selectedPrescription.code}`}
          description={`Submetida por ${selectedPrescription.customerName} em ${formatDateTime(selectedPrescription.createdAt)}`}
          maxWidth="3xl"
          footer={
            <div className="flex items-center justify-between w-full">
              <Badge type="prescription" status={selectedPrescription.status} />

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReject}
                  className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold"
                >
                  Rejeitar / Solicitar Nova Receita
                </button>
                <button
                  type="button"
                  onClick={handleApprove}
                  className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Aprovar & Confirmar Disponibilidade</span>
                </button>
              </div>
            </div>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
            {/* Coluna 1: Documento da Receita */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">Receita Digitalizada</span>
                <a
                  href={selectedPrescription.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline text-[11px] flex items-center gap-1"
                >
                  <span>Abrir em ecrã inteiro</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-100 relative group aspect-[4/3] flex items-center justify-center">
                <img
                  src={selectedPrescription.fileUrl}
                  alt="Receita Médica"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <p className="font-semibold text-slate-900">Mensagem do Utente:</p>
                <p className="text-slate-600 text-xs leading-relaxed">{selectedPrescription.patientNotes || "Nenhuma mensagem incluída."}</p>
              </div>
            </div>

            {/* Coluna 2: Parecer do Farmacêutico e Associação de Medicamentos */}
            <div className="space-y-4">
              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                  Medicamentos Prescritos Disponíveis no Stock
                </label>
                
                <div className="flex gap-2">
                  <select
                    value={selectedMedToAdd}
                    onChange={(e) => setSelectedMedToAdd(e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs"
                  >
                    <option value="">-- Selecione medicamento --</option>
                    {medicines.map((med) => (
                      <option key={med.id} value={med.id}>
                        {med.name} ({med.dosage})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAddMedicineToPrescription}
                    className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shrink-0"
                  >
                    + Adicionar
                  </button>
                </div>

                <div className="mt-2.5 border border-slate-200 rounded-xl divide-y divide-slate-100 max-h-36 overflow-y-auto">
                  {approvedList.length === 0 ? (
                    <div className="p-3 text-center text-slate-400 text-xs">
                      Nenhum medicamento associado ainda.
                    </div>
                  ) : (
                    approvedList.map((item, idx) => (
                      <div key={idx} className="p-2.5 flex items-center justify-between bg-white text-xs">
                        <div>
                          <p className="font-semibold text-slate-900">{item.name}</p>
                          <p className="text-[11px] text-slate-500">{item.dosage} • {formatKz(item.price)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveMedicine(idx)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                  Parecer Técnico do Farmacêutico *
                </label>
                <textarea
                  rows={3}
                  value={pharmacistNotes}
                  onChange={(e) => setPharmacistNotes(e.target.value)}
                  placeholder="Ex: Prescrição conforme. Medicamentos separados no balcão e prontos para levantamento."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              {selectedPrescription.reviewedBy && (
                <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-xl text-[11px] text-blue-900">
                  <span>Revisto por: <strong>{selectedPrescription.reviewedBy}</strong></span>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
