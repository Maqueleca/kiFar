"use client";

import React, { useState } from "react";
import { 
  Users, 
  ShieldCheck, 
  Store, 
  RotateCcw, 
  ChevronDown, 
  Check, 
  UserCheck,
  Building2
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { useRouter, usePathname } from "next/navigation";

export function RoleSwitcher() {
  const { 
    currentUser, 
    activePharmacy, 
    pharmacies, 
    users, 
    switchUser, 
    switchPharmacy, 
    resetToDefaults 
  } = useKiFarma();
  
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleSelectUser = (userId: string) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;
    switchUser(userId);
    setIsOpen(false);
    
    // Redirecionar inteligentemente conforme o papel
    if (targetUser.role === 'SUPER_ADMIN' && !pathname.startsWith('/admin')) {
      router.push('/admin');
    } else if (targetUser.role !== 'SUPER_ADMIN' && !pathname.startsWith('/pharmacy')) {
      router.push('/pharmacy');
    }
  };

  const handleSelectPharmacy = (pharmacyId: string) => {
    switchPharmacy(pharmacyId);
    setIsOpen(false);
    if (!pathname.startsWith('/pharmacy')) {
      router.push('/pharmacy');
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/60 transition-all text-xs font-medium text-slate-700 shadow-sm"
      >
        <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
        <span className="hidden sm:inline text-slate-500 font-normal">Sessão Demo:</span>
        <span className="font-semibold text-slate-900 truncate max-w-[130px] sm:max-w-[180px]">
          {currentUser.name.split(" ")[0]} ({currentUser.role === 'SUPER_ADMIN' ? 'Admin Global' : activePharmacy?.name.split("—")[0] || 'Farmácia'})
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-30" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-elevated border border-slate-200/80 py-2.5 z-40 animate-scale-up">
            <div className="px-4 py-2 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Alternador de Perfil</p>
                <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-medium border border-teal-100">
                  Modo de Demonstração
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Alterne entre papéis para testar as permissões e fluxos.</p>
            </div>

            {/* Administrador Geral */}
            <div className="px-2 py-1.5">
              <p className="text-[11px] font-semibold text-slate-400 px-2.5 py-1">Plataforma Ki-Farma</p>
              {users.filter(u => u.role === 'SUPER_ADMIN').map(user => (
                <button
                  key={user.id}
                  onClick={() => handleSelectUser(user.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                    currentUser.id === user.id ? 'bg-teal-50 text-teal-900 font-medium' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{user.name}</p>
                      <p className="text-[11px] text-slate-500">Super Administrador (Acesso Geral)</p>
                    </div>
                  </div>
                  {currentUser.id === user.id && <Check className="w-4 h-4 text-teal-600" />}
                </button>
              ))}
            </div>

            {/* Perfis da Farmácia */}
            <div className="px-2 py-1.5 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400 px-2.5 py-1">Equipa da Farmácia (Farmalife Maianga)</p>
              {users.filter(u => u.role !== 'SUPER_ADMIN' && u.role !== 'CLIENT').map(user => (
                <button
                  key={user.id}
                  onClick={() => handleSelectUser(user.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                    currentUser.id === user.id ? 'bg-teal-50 text-teal-900 font-medium' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-teal-50 text-teal-600 border border-teal-100">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{user.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {user.role === 'PHARMACY_ADMIN' ? 'Diretora da Farmácia' : user.role === 'PHARMACIST' ? 'Farmacêutico Técnico' : 'Atendente de Balcão'}
                      </p>
                    </div>
                  </div>
                  {currentUser.id === user.id && <Check className="w-4 h-4 text-teal-600" />}
                </button>
              ))}
            </div>

            {/* Farmácias Ativas em Luanda */}
            <div className="px-2 py-1.5 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400 px-2.5 py-1">Alternar Unidade Farmacêutica</p>
              {pharmacies.filter(p => p.status === 'APPROVED').slice(0, 3).map(pharm => (
                <button
                  key={pharm.id}
                  onClick={() => handleSelectPharmacy(pharm.id)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-left text-xs transition-colors ${
                    activePharmacy?.id === pharm.id && currentUser.role !== 'SUPER_ADMIN' ? 'bg-slate-100 font-medium text-slate-900' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{pharm.name}</span>
                  </div>
                  {activePharmacy?.id === pharm.id && currentUser.role !== 'SUPER_ADMIN' && (
                    <span className="text-[10px] text-teal-600 font-bold">Ativa</span>
                  )}
                </button>
              ))}
            </div>

            {/* Reset Factory Data */}
            <div className="px-2 pt-2 pb-1 border-t border-slate-100">
              <button
                onClick={() => {
                  if (confirm("Deseja restaurar todos os dados e reservas para os valores iniciais?")) {
                    resetToDefaults();
                    setIsOpen(false);
                  }
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar Dados Iniciais</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
