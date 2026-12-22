"use client";

import React, { useState } from "react";
import { UserCheck, Plus, Search, Shield, Phone, Mail, CheckCircle2, Lock, Edit3 } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Modal } from "@/components/ui/Modal";
import { Employee } from "@/types";

export default function PharmacyEmployeesPage() {
  const { activePharmacy, employees, saveEmployee } = useKiFarma();
  const [searchTerm, setSearchTerm] = useState("");
  const [employeeModalOpen, setEmployeeModalOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+244 9");
  const [role, setRole] = useState<"PHARMACY_ADMIN" | "PHARMACIST" | "GESTIONARIO" | "ATTENDANT">("ATTENDANT");
  const [roleTitle, setRoleTitle] = useState("Atendente de Balcão");

  const pharmacyStaff = employees.filter(
    e => e.pharmacyId === activePharmacy?.id
  );

  const filteredStaff = pharmacyStaff.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.roleTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingEmp(null);
    setName("");
    setEmail("");
    setPhone("+244 9");
    setRole("ATTENDANT");
    setRoleTitle("Atendente de Balcão");
    setEmployeeModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingEmp(emp);
    setName(emp.name);
    setEmail(emp.email);
    setPhone(emp.phone);
    setRole(emp.role);
    setRoleTitle(emp.roleTitle);
    setEmployeeModalOpen(true);
  };

  const handleRoleChange = (newRole: "PHARMACY_ADMIN" | "PHARMACIST" | "GESTIONARIO" | "ATTENDANT") => {
    setRole(newRole);
    if (newRole === "PHARMACY_ADMIN") setRoleTitle("Diretor Geral da Farmácia");
    else if (newRole === "PHARMACIST") setRoleTitle("Farmacêutico Técnico Responsável");
    else if (newRole === "GESTIONARIO") setRoleTitle("Gestor de Inventário e Preços");
    else setRoleTitle("Atendente de Balcão Sénior");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Preencha nome e email do funcionário.");
      return;
    }

    const permissionsByRole = {
      PHARMACY_ADMIN: ["ALL_PHARMACY_PERMISSIONS"],
      PHARMACIST: ["VALIDATE_PRESCRIPTIONS", "MANAGE_MEDICINES", "VIEW_STOCK", "PROCESS_RESERVATIONS"],
      GESTIONARIO: ["MANAGE_STOCK", "MANAGE_PRICES", "VIEW_REPORTS"],
      ATTENDANT: ["PROCESS_RESERVATIONS", "VIEW_STOCK", "DELIVER_MEDICINES"]
    };

    saveEmployee({
      id: editingEmp ? editingEmp.id : undefined,
      name,
      email,
      phone,
      role,
      roleTitle,
      permissions: permissionsByRole[role],
      pharmacyId: activePharmacy?.id
    } as any);

    setEmployeeModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Equipa & Controlo de Acessos</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Gestão de funcionários, farmacêuticos e atendentes da unidade {activePharmacy?.name}
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Funcionário</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-subtle">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar funcionário por nome, email ou cargo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map(emp => (
          <div key={emp.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-sm border border-teal-100">
                    {emp.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{emp.name}</h4>
                    <p className="text-xs text-teal-700 font-semibold mt-0.5">{emp.roleTitle}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenEdit(emp)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{emp.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{emp.phone}</span>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Permissões no Ki-Farma</p>
                <div className="flex flex-wrap gap-1">
                  {emp.permissions.map((p, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                      {p === 'VALIDATE_PRESCRIPTIONS' ? 'Validar Receitas' :
                       p === 'MANAGE_MEDICINES' ? 'Gerir Medicamentos' :
                       p === 'VIEW_STOCK' ? 'Consultar Stock' :
                       p === 'MANAGE_STOCK' ? 'Movimentar Stock' :
                       p === 'PROCESS_RESERVATIONS' ? 'Atender Reservas' :
                       p === 'ALL_PHARMACY_PERMISSIONS' ? 'Acesso Total Farmácia' : p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                Ativo
              </span>
              <span>Desde {new Date(emp.createdAt).getFullYear()}</span>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={employeeModalOpen}
        onClose={() => setEmployeeModalOpen(false)}
        title={editingEmp ? "Editar Funcionário" : "Registar Novo Funcionário"}
        description={`Unidade: ${activePharmacy?.name}`}
        maxWidth="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nome Completo *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Dra. Ana Luísa Baptista"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Profissional *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ana.baptista@farmalife.co.ao"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Telefone Angolano (+244) *</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+244 923 000 111"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Função / Cargo *</label>
            <select
              value={role}
              onChange={(e) => handleRoleChange(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
            >
              <option value="ATTENDANT">Atendente de Balcão (Atendimento & Levantamento)</option>
              <option value="PHARMACIST">Farmacêutico Técnico (Análise de Receitas & Ficha Técnica)</option>
              <option value="GESTIONARIO">Gestor de Stock (Preços & Entradas/Saídas)</option>
              <option value="PHARMACY_ADMIN">Administrador da Farmácia (Acesso Total)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setEmployeeModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white shadow-sm"
            >
              {editingEmp ? "Salvar Alterações" : "Cadastrar Funcionário"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
