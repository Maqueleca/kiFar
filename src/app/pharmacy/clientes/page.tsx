"use client";

import React, { useState } from "react";
import { Users, Search, Phone, Mail, ShoppingBag, Calendar, Eye } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { formatKz, formatDateTime } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { Reservation } from "@/types";

export default function PharmacyClientsPage() {
  const { activePharmacy, reservations } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClient, setSelectedClient] = useState<{
    name: string;
    phone: string;
    email?: string;
    reservations: Reservation[];
    totalSpent: number;
  } | null>(null);

  const pharmacyReservations = reservations.filter(
    r => r.pharmacyId === activePharmacy?.id
  );

  // Agrupar clientes pelas reservas
  const clientsMap = new Map<string, {
    name: string;
    phone: string;
    email?: string;
    reservations: Reservation[];
    totalSpent: number;
  }>();

  pharmacyReservations.forEach(res => {
    const key = res.customerPhone || res.customerName;
    if (!clientsMap.has(key)) {
      clientsMap.set(key, {
        name: res.customerName,
        phone: res.customerPhone,
        email: res.customerEmail,
        reservations: [],
        totalSpent: 0
      });
    }
    const client = clientsMap.get(key)!;
    client.reservations.push(res);
    if (res.status === 'COMPLETED') {
      client.totalSpent += res.totalAmount;
    }
  });

  const clientsList = Array.from(clientsMap.values());

  const filteredClients = clientsList.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Clientes & Utentes da Farmácia</h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Histórico de utentes que realizaram reservas e levantamento na unidade {activePharmacy?.name}
        </p>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar por nome do cliente ou número de telefone angolano (+244)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        {filteredClients.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <Users className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-semibold text-slate-600">Nenhum cliente registrado</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Nome do Utente</th>
                  <th className="py-3 px-4">Contacto Telefónico</th>
                  <th className="py-3 px-4 text-center">Total de Reservas</th>
                  <th className="py-3 px-4 text-right">Total Faturado (Kz)</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredClients.map((client, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{client.name}</div>
                      {client.email && <div className="text-[11px] text-slate-400">{client.email}</div>}
                    </td>

                    <td className="py-3 px-4 font-mono text-slate-700">
                      {client.phone}
                    </td>

                    <td className="py-3 px-4 text-center font-bold text-slate-800">
                      {client.reservations.length}
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-teal-700">
                      {formatKz(client.totalSpent)}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedClient(client)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Histórico</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedClient && (
        <Modal
          isOpen={!!selectedClient}
          onClose={() => setSelectedClient(null)}
          title={`Histórico do Cliente: ${selectedClient.name}`}
          description={`Contacto: ${selectedClient.phone} • Total Gasto: ${formatKz(selectedClient.totalSpent)}`}
          maxWidth="lg"
        >
          <div className="space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-slate-400">Reservas Realizadas ({selectedClient.reservations.length})</p>
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 max-h-64 overflow-y-auto">
              {selectedClient.reservations.map(res => (
                <div key={res.id} className="p-3 bg-white flex items-center justify-between">
                  <div>
                    <div className="font-bold text-teal-700 font-mono">{res.code}</div>
                    <div className="text-slate-500 text-[11px]">{formatDateTime(res.createdAt)}</div>
                    <div className="text-slate-700 mt-1 font-medium">{res.items.map(i => `${i.quantity}x ${i.medicineName}`).join(", ")}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-slate-900">{formatKz(res.totalAmount)}</div>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{res.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
