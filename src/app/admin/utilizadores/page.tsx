"use client";

import React, { useState } from "react";
import { Users, Search, Shield, Phone, Mail, Ban, CheckCircle2, Lock } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { formatDateOnly } from "@/lib/utils";

export default function AdminUsersPage() {
  const { users, toggleUserStatus, pharmacies } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.phone.includes(searchTerm);
    return matchesRole && matchesSearch;
  });

  const roles = [
    { key: "ALL", label: "Todos", count: users.length },
    { key: "CLIENT", label: "Clientes", count: users.filter(u => u.role === "CLIENT").length },
    { key: "PHARMACY_ADMIN", label: "Diretores de Farmácia", count: users.filter(u => u.role === "PHARMACY_ADMIN").length },
    { key: "PHARMACIST", label: "Farmacêuticos", count: users.filter(u => u.role === "PHARMACIST").length },
    { key: "ATTENDANT", label: "Atendentes", count: users.filter(u => u.role === "ATTENDANT").length },
    { key: "SUPER_ADMIN", label: "Administradores Globais", count: users.filter(u => u.role === "SUPER_ADMIN").length },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Gestão de Utilizadores & Contas</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Administração de clientes, operadores de farmácia e permissões globais no Ki-Farma
          </p>
        </div>
      </div>

      <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {roles.map((r) => (
            <button
              key={r.key}
              onClick={() => setRoleFilter(r.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                roleFilter === r.key
                  ? "bg-indigo-600 text-white font-semibold shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <span>{r.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                roleFilter === r.key ? "bg-indigo-700 text-white" : "bg-slate-200 text-slate-700"
              }`}>
                {r.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar utilizador por nome, email ou número de telefone (+244)..."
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
                <th className="py-3 px-4">Utilizador</th>
                <th className="py-3 px-4">Contacto</th>
                <th className="py-3 px-4">Papel no Sistema</th>
                <th className="py-3 px-4">Farmácia Vinculada</th>
                <th className="py-3 px-4 text-center">Estado</th>
                <th className="py-3 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => {
                const linkedPharmacy = pharmacies.find(p => p.id === user.pharmacyId);
                const isBlocked = user.status === "BLOCKED";

                return (
                  <tr key={user.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{user.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono">ID: {user.id}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-mono text-slate-700">{user.phone}</div>
                      <div className="text-[11px] text-slate-400">{user.email}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'SUPER_ADMIN' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' :
                        user.role === 'PHARMACY_ADMIN' ? 'bg-teal-50 text-teal-700 border border-teal-200' :
                        user.role === 'PHARMACIST' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        user.role === 'ATTENDANT' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {user.role === 'SUPER_ADMIN' ? 'Super Admin' :
                         user.role === 'PHARMACY_ADMIN' ? 'Diretora Farmácia' :
                         user.role === 'PHARMACIST' ? 'Farmacêutico' :
                         user.role === 'ATTENDANT' ? 'Atendente' : 'Cliente Ki-Farma'}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-700">
                      {linkedPharmacy ? (
                        <span className="font-medium text-slate-900">{linkedPharmacy.name}</span>
                      ) : (
                        <span className="text-slate-400 italic">Geral / Sem vínculo</span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                        isBlocked ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isBlocked ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                        {isBlocked ? 'Bloqueado' : 'Ativo'}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      {user.role !== 'SUPER_ADMIN' && (
                        <button
                          onClick={() => toggleUserStatus(user.id)}
                          className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors ${
                            isBlocked 
                              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200' 
                              : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                          }`}
                        >
                          {isBlocked ? 'Desbloquear' : 'Bloquear'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
