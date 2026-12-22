"use client";

import React, { useState } from "react";
import {
  Bell,
  Globe,
  ChevronDown,
  ChevronsUpDown,
  Menu,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Building2,
  UserCheck,
  RotateCcw,
  Check,
  LogOut,
  Settings
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "../ui/Badge";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GlobalSearch } from "./GlobalSearch";

interface HeaderProps {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  const {
    currentUser,
    activePharmacy,
    reservations,
    prescriptions,
    pharmacies,
    pharmacyMedicines,
    users,
    switchUser,
    switchPharmacy,
    resetToDefaults,
    logout
  } = useKiFarma();

  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname.startsWith("/admin");

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [language, setLanguage] = useState<"AO" | "EN">("EN");

  // Badges & Counters
  const pendingReservations = reservations.filter(
    (r) => r.status === "PENDING" && (isAdmin || r.pharmacyId === activePharmacy?.id)
  ).length;

  const receivedPrescriptions = prescriptions.filter(
    (p) => p.status === "RECEIVED" && (isAdmin || p.pharmacyId === activePharmacy?.id)
  ).length;

  const lowStockCount = pharmacyMedicines.filter(
    (pm) => (isAdmin || pm.pharmacyId === activePharmacy?.id) && pm.stock <= pm.minimumStock && pm.stock > 0
  ).length;

  const pendingPharmacies = pharmacies.filter((p) => p.status === "PENDING" || p.status === "UNDER_REVIEW").length;

  const totalNotifications = isAdmin
    ? pendingPharmacies + pendingReservations
    : pendingReservations + receivedPrescriptions + lowStockCount;

  const handleSelectUser = (userId: string) => {
    const targetUser = users.find((u) => u.id === userId);
    if (!targetUser) return;
    switchUser(userId);
    setShowUserDropdown(false);

    if (targetUser.role === "SUPER_ADMIN" && !pathname.startsWith("/admin")) {
      router.push("/admin");
    } else if (targetUser.role !== "SUPER_ADMIN" && !pathname.startsWith("/pharmacy")) {
      router.push("/pharmacy");
    }
  };

  const handleSelectPharmacy = (pharmacyId: string) => {
    switchPharmacy(pharmacyId);
    setShowUserDropdown(false);
    if (!pathname.startsWith("/pharmacy")) {
      router.push("/pharmacy");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between bg-gradient-to-b from-[#e8f4f0]/55 via-[#e8f4f0]/25 to-transparent px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Toggle & Pill Search Bar */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-full text-slate-500 hover:bg-white/60 hover:text-forest-900 transition-colors"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <GlobalSearch />
      </div>

      {/* Right controls, matching the reference layout */}
      <div className="flex items-center gap-5 sm:gap-6">
        <div className="relative hidden sm:block">
          <div className="flex items-center gap-1 rounded-full border border-[#dfe9e6] bg-[#f7faf9] p-0.5 shadow-xs">
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-8 w-8 items-center justify-center rounded-full bg-forest-900/85 text-white shadow-xs transition-colors hover:bg-forest-950"
            aria-label="Notificações"
          >
            <Bell className="w-4 h-4" />
            {totalNotifications > 0 && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setLanguage(language === "AO" ? "EN" : "AO")}
            className="flex items-center gap-1.5 px-2 py-1.5 text-[11px] font-bold text-[#53756e] transition-colors hover:text-forest-900"
            title="Alterar idioma / região"
          >
            <span>{language}</span>
            <Globe className="w-3.5 h-3.5" />
          </button>
          </div>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />
              <div className="glass-card absolute right-0 mt-2 w-80 rounded-2xl shadow-elevated border border-white/90 p-3 z-40 animate-scale-up">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#edf4f2]">
                  <h4 className="text-[11px] font-bold text-forest-950 uppercase tracking-wider">Alertas da Rede</h4>
                  <span className="text-[10px] bg-mint-100 text-forest-900 px-2 py-0.5 rounded-full font-bold">
                    {totalNotifications} pendentes
                  </span>
                </div>

                <div className="space-y-1.5 text-xs max-h-72 overflow-y-auto">
                  {isAdmin ? (
                    <>
                      {pendingPharmacies > 0 && (
                        <Link
                          href="/admin/farmacias"
                          onClick={() => setShowNotifications(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl bg-[#f7fbf9] border border-[#e2ece9] hover:bg-[#eef6f3] transition-colors"
                        >
                          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-forest-950 text-[11px]">
                              {pendingPharmacies} farmácias aguardam homologação
                            </p>
                            <p className="text-[#648880] text-[10px] mt-0.5">Valide as licenças sanitárias.</p>
                          </div>
                        </Link>
                      )}
                      {pendingReservations > 0 && (
                        <Link
                          href="/admin/reservas"
                          onClick={() => setShowNotifications(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl bg-[#f7fbf9] border border-[#e2ece9] hover:bg-[#eef6f3] transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-mint-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-forest-950 text-[11px]">
                              {pendingReservations} novas reservas no país
                            </p>
                            <p className="text-[#648880] text-[10px] mt-0.5">Acompanhamento nacional em tempo real.</p>
                          </div>
                        </Link>
                      )}
                    </>
                  ) : (
                    <>
                      {pendingReservations > 0 && (
                        <Link
                          href="/pharmacy/reservas"
                          onClick={() => setShowNotifications(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl bg-[#f7fbf9] border border-[#e2ece9] hover:bg-[#eef6f3] transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-mint-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-forest-950 text-[11px]">
                              {pendingReservations} reserva(s) a aguardar confirmação
                            </p>
                            <p className="text-[#648880] text-[10px] mt-0.5">Confirme para o cliente levantar.</p>
                          </div>
                        </Link>
                      )}

                      {receivedPrescriptions > 0 && (
                        <Link
                          href="/pharmacy/receitas"
                          onClick={() => setShowNotifications(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl bg-[#f7fbf9] border border-[#e2ece9] hover:bg-[#eef6f3] transition-colors"
                        >
                          <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-forest-950 text-[11px]">
                              {receivedPrescriptions} receita(s) médica(s) por validar
                            </p>
                            <p className="text-[#648880] text-[10px] mt-0.5">Analise a prescrição e stock.</p>
                          </div>
                        </Link>
                      )}

                      {lowStockCount > 0 && (
                        <Link
                          href="/pharmacy/stock"
                          onClick={() => setShowNotifications(false)}
                          className="flex items-start gap-2.5 p-2 rounded-xl bg-[#fef5f5] border border-rose-100 hover:bg-rose-50 transition-colors"
                        >
                          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-rose-950 text-[11px]">
                              {lowStockCount} medicamento(s) com stock baixo
                            </p>
                            <p className="text-rose-700/80 text-[10px] mt-0.5">Necessidade de reposição.</p>
                          </div>
                        </Link>
                      )}
                    </>
                  )}

                  {totalNotifications === 0 && (
                    <div className="py-5 text-center text-[#678b83]">
                      <CheckCircle2 className="w-6 h-6 mx-auto text-mint-500 mb-1" />
                      <p className="text-xs font-semibold">Tudo em dia!</p>
                      <p className="text-[10px]">Nenhuma notificação pendente.</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Access-level switcher */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2 rounded-full border border-[#dfe9e6] bg-[#f7faf9] px-3 py-2 text-[#486b63] shadow-xs transition-colors hover:bg-white"
            aria-label="Alternar níveis de acesso"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-100 text-forest-900">
              <UserCheck className="w-3.5 h-3.5" />
            </span>
            <span className="hidden xl:inline text-[11px] font-bold">Níveis de acesso</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8aa19b]" />
          </button>

          {/* User Role Switcher Dropdown */}
          {showUserDropdown && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowUserDropdown(false)} />
              <div className="glass-card absolute right-0 mt-2 w-80 rounded-3xl shadow-elevated border border-white/90 p-3 z-40 animate-scale-up">
                <div className="p-2 border-b border-[#edf4f2]">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#7e9f96]">Alternar Papel (Demo)</p>
                    <span className="text-[9px] bg-mint-100 text-forest-950 font-bold px-2 py-0.5 rounded-full border border-mint-200">
                      Multi-Acesso
                    </span>
                  </div>
                  <p className="text-xs text-[#52776f] mt-0.5">Alterne perfis para testar o sistema compacto.</p>
                </div>

                {/* Super Admin */}
                <div className="py-2">
                  <p className="text-[10px] font-bold text-[#86a79e] px-2 uppercase tracking-wider mb-1">
                    Administração Central
                  </p>
                  {users.filter((u) => u.role === "SUPER_ADMIN").map((user) => (
                    <button
                      key={user.id}
                      onClick={() => handleSelectUser(user.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-2xl text-left text-xs transition-colors ${
                        currentUser.id === user.id ? "bg-[#eaf5f2] text-forest-950 font-bold" : "text-slate-700 hover:bg-[#f6faf8]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-xl bg-forest-900 text-white">
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-forest-950">{user.name}</p>
                          <p className="text-[10px] text-[#61857d]">Super Admin Geral</p>
                        </div>
                      </div>
                      {currentUser.id === user.id && <Check className="w-4 h-4 text-forest-900" />}
                    </button>
                  ))}
                </div>

                {/* Pharmacy Team */}
                <div className="py-1 border-t border-[#edf4f2]">
                  <p className="text-[10px] font-bold text-[#86a79e] px-2 uppercase tracking-wider my-1">
                    Equipa da Farmácia
                  </p>
                  {users.filter((u) => u.role !== "SUPER_ADMIN" && u.role !== "CLIENT").map((user) => (
                    <button
                      key={user.id}
                      onClick={() => handleSelectUser(user.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-2xl text-left text-xs transition-colors ${
                        currentUser.id === user.id ? "bg-[#eaf5f2] text-forest-950 font-bold" : "text-slate-700 hover:bg-[#f6faf8]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-xl bg-mint-100 text-forest-900 border border-mint-200">
                          <UserCheck className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-forest-950">{user.name}</p>
                          <p className="text-[10px] text-[#61857d]">
                            {user.role === "PHARMACY_ADMIN"
                              ? "Diretora da Farmácia"
                              : user.role === "PHARMACIST"
                              ? "Farmacêutico Técnico"
                              : "Atendente de Balcão"}
                          </p>
                        </div>
                      </div>
                      {currentUser.id === user.id && <Check className="w-4 h-4 text-forest-900" />}
                    </button>
                  ))}
                </div>

                {/* Active Pharmacy Switcher */}
                <div className="py-1 border-t border-[#edf4f2]">
                  <p className="text-[10px] font-bold text-[#86a79e] px-2 uppercase tracking-wider my-1">
                    Unidade Farmacêutica
                  </p>
                  {pharmacies.filter((p) => p.status === "APPROVED").slice(0, 3).map((pharm) => (
                    <button
                      key={pharm.id}
                      onClick={() => handleSelectPharmacy(pharm.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors ${
                        activePharmacy?.id === pharm.id && !isAdmin
                          ? "bg-[#edf5f2] font-bold text-forest-950"
                          : "text-[#4b6f67] hover:bg-[#f6faf8]"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate text-xs">{pharm.name}</span>
                      </div>
                      {activePharmacy?.id === pharm.id && !isAdmin && (
                        <span className="text-[9px] bg-forest-900 text-white px-2 py-0.5 rounded-full font-bold">
                          Ativa
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Reset Data */}
                <div className="pt-2 border-t border-[#edf4f2]">
                  <button
                    onClick={() => {
                      if (confirm("Deseja restaurar todos os dados e inventário para os valores iniciais?")) {
                        resetToDefaults();
                        setShowUserDropdown(false);
                      }
                    }}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restaurar Dados Demo</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Logged-in user card */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 text-left transition-opacity hover:opacity-80"
            aria-label="Abrir menu do utilizador"
          >
            <div className="w-8 h-8 overflow-hidden rounded-full bg-forest-900 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              {currentUser.avatarUrl ? (
                <img src={currentUser.avatarUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                currentUser.name.charAt(0)
              )}
            </div>
            <div className="hidden sm:block min-w-0 max-w-44">
              <p className="text-xs font-bold text-forest-950 truncate leading-tight">{currentUser.name}</p>
              <p className="text-[10px] text-[#8aa19b] truncate leading-tight mt-0.5">
                {currentUser.email}
              </p>
            </div>
            <ChevronsUpDown className="w-3.5 h-3.5 text-[#8aa19b]" strokeWidth={2.25} />
          </button>

          {showProfileMenu && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowProfileMenu(false)} />
              <div className="glass-card absolute right-0 mt-2 w-52 rounded-2xl shadow-elevated border border-white/90 p-1.5 z-40 animate-scale-up">
                <div className="px-2.5 py-2 border-b border-[#edf4f2]">
                  <p className="text-xs font-bold text-forest-950 truncate">{currentUser.name}</p>
                  <p className="text-[10px] text-[#60837b] truncate">{currentUser.email || currentUser.phone}</p>
                </div>
                <Link
                  href={isAdmin ? "/admin/configuracoes" : "/pharmacy/configuracoes"}
                  onClick={() => setShowProfileMenu(false)}
                  className="mt-1 flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#486b63] hover:bg-[#f3f8f6] transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Configurações
                </Link>
                <div className="my-1 border-t border-[#edf4f2]" />
                <Link
                  href="/login"
                  onClick={logout}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Terminar sessão
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
