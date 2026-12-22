"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarClock,
  FileText,
  Pill,
  Boxes,
  Users,
  UserCheck,
  BarChart3,
  Settings,
  Building2,
  Layers,
  Activity,
  X,
  PlusCircle,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Receipt,
  PanelLeftClose,
  PanelLeftOpen,
  TrendingUp,
  ShoppingBag,
  ShoppingCart,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({ isOpen, onClose, collapsed = false, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [collapsedSections, setCollapsedSections] = useState<Record<number, boolean>>({});
  const {
    activePharmacy,
    reservations,
    prescriptions,
    pharmacies,
    pharmacyMedicines
  } = useKiFarma();

  const toggleSection = (sectionIndex: number) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionIndex]: !prev[sectionIndex]
    }));
  };

  // Badges
  const pendingReservationsCount = reservations.filter(
    (r) => r.status === "PENDING" && (isAdmin || r.pharmacyId === activePharmacy?.id)
  ).length;

  const pendingPrescriptionsCount = prescriptions.filter(
    (p) => p.status === "RECEIVED" && (isAdmin || p.pharmacyId === activePharmacy?.id)
  ).length;

  const lowStockCount = pharmacyMedicines.filter(
    (pm) => (isAdmin || pm.pharmacyId === activePharmacy?.id) && pm.stock <= pm.minimumStock && pm.stock > 0
  ).length;

  const pendingPharmaciesCount = pharmacies.filter(
    (p) => p.status === "PENDING" || p.status === "UNDER_REVIEW"
  ).length;

  // Navigation Groups matching the reference image ("MAIN MENU", "LEADS / OPERAÇÕES", "COMMS / GESTÃO")
  const pharmacyMenuSections = [
    {
      title: "MENU PRINCIPAL",
      items: [
        {
          label: "Dashboard",
          href: "/pharmacy",
          icon: LayoutDashboard,
          badge: null,
        },
        {
          label: "Produtos",
          href: "/pharmacy/medicamentos",
          icon: Pill,
          badge: null,
        },
        {
          label: "Categorias & Stock",
          href: "/pharmacy/stock",
          icon: Boxes,
          badge: lowStockCount > 0 ? `${lowStockCount} !` : null,
          badgeColor: "bg-rose-500 text-white",
        },
      ],
    },
    {
      title: "OPERAÇÕES",
      items: [
        {
          label: "Reservas",
          href: "/pharmacy/reservas",
          icon: ShoppingBag,
          badge: pendingReservationsCount > 0 ? pendingReservationsCount : null,
          badgeColor: "bg-mint-500 text-forest-950 font-bold",
        },
        {
          label: "Ponto de Venda",
          href: "/pharmacy/ponto-de-venda",
          icon: ShoppingCart,
          badge: null,
        },
        {
          label: "Faturação",
          href: "/pharmacy/faturacao",
          icon: Receipt,
          badge: null,
        },
        {
          label: "Vendas & Relatórios",
          href: "/pharmacy/relatorios",
          icon: TrendingUp,
          badge: null,
        },
        {
          label: "Clientes",
          href: "/pharmacy/clientes",
          icon: Users,
          badge: null,
        },
      ],
    },
    {
      title: "OUTROS",
      items: [
        {
          label: "Receitas Médicas",
          href: "/pharmacy/receitas",
          icon: FileText,
          badge: pendingPrescriptionsCount > 0 ? pendingPrescriptionsCount : null,
          badgeColor: "bg-mint-500 text-forest-950 font-bold",
        },
        {
          label: "Funcionários",
          href: "/pharmacy/funcionarios",
          icon: UserCheck,
          badge: null,
        },
        {
          label: "Configurações",
          href: "/pharmacy/configuracoes",
          icon: Settings,
          badge: null,
        },
      ],
    },
  ];

  const adminMenuSections = [
    {
      title: "MENU PRINCIPAL",
      items: [
        {
          label: "Dashboard",
          href: "/admin",
          icon: LayoutDashboard,
          badge: null,
        },
        {
          label: "Catálogo Mestre",
          href: "/admin/medicamentos",
          icon: Pill,
          badge: null,
        },
        {
          label: "Farmácias da Rede",
          href: "/admin/farmacias",
          icon: Building2,
          badge: pendingPharmaciesCount > 0 ? pendingPharmaciesCount : null,
          badgeColor: "bg-mint-500 text-forest-950 font-bold",
        },
      ],
    },
    {
      title: "MONITORIZAÇÃO",
      items: [
        {
          label: "Reservas Nacionais",
          href: "/admin/reservas",
          icon: CalendarClock,
          badge: null,
        },
        {
          label: "Utilizadores",
          href: "/admin/utilizadores",
          icon: Users,
          badge: null,
        },
        {
          label: "Auditoria & Logs",
          href: "/admin/auditoria",
          icon: Activity,
          badge: null,
        },
      ],
    },
    {
      title: "SISTEMA",
      items: [
        {
          label: "Configurações da Rede",
          href: "/admin/configuracoes",
          icon: Settings,
          badge: null,
        },
      ],
    },
  ];

  const currentMenuSections = isAdmin ? adminMenuSections : pharmacyMenuSections;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-forest-950/40 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "glass-transparent fixed top-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden text-slate-700 transition-all duration-300 ease-in-out lg:translate-x-0 select-none",
          collapsed ? "w-20" : "w-60",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand Header */}
        <div
          className={cn(
            "flex border-b border-white/30",
            collapsed ? "h-auto min-h-16 flex-col items-center justify-center gap-0.5 px-1 py-2" : "h-16 items-center justify-between px-4"
          )}
        >
          <Link href={isAdmin ? "/admin" : "/pharmacy"} className="flex items-center gap-2.5 group min-w-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-forest-900 text-white font-bold shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <PlusCircle className="w-4 h-4 text-mint-400" />
            </div>
            {!collapsed && (
              <div className="transition-opacity duration-200 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-extrabold tracking-tight text-forest-900 truncate">
                    {isAdmin ? "Ki-Farma Admin" : "Farmácia"}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-mint-100 text-forest-900 border border-mint-200">
                    AO
                  </span>
                </div>
              </div>
            )}
          </Link>

          <div className={cn("flex items-center gap-1", collapsed && "justify-center")}>
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 rounded-full text-slate-400 hover:text-forest-900 hover:bg-white/60 transition-colors"
              title={collapsed ? "Expandir menu" : "Recolher menu"}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <PanelLeftClose className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-forest-900 hover:bg-white/60 lg:hidden"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Portal Switcher Pill (Farmácia / Admin) */}
        {!collapsed && (
          <div className="px-3 pt-3">
            <div className="flex items-center p-1 glass-pill rounded-full text-xs">
              <Link
                href="/pharmacy"
                onClick={onClose}
                className={cn(
                  "flex-1 py-1.5 text-center font-semibold rounded-full transition-all text-[11px]",
                  !isAdmin
                    ? "bg-forest-900 text-white shadow-pill"
                    : "text-[#53766e] hover:text-forest-900"
                )}
              >
                Farmácia
              </Link>
              <Link
                href="/admin"
                onClick={onClose}
                className={cn(
                  "flex-1 py-1.5 text-center font-semibold rounded-full transition-all text-[11px]",
                  isAdmin
                    ? "bg-forest-900 text-white shadow-pill"
                    : "text-[#53766e] hover:text-forest-900"
                )}
              >
                Admin
              </Link>
            </div>
          </div>
        )}

        {/* Navigation Sections */}
        <div className={cn("flex-1 py-3 overflow-y-auto overflow-x-hidden", collapsed ? "px-2 space-y-6" : "px-3 space-y-4")}>
          {currentMenuSections.map((section, sIdx) => {
            const isSectionCollapsed = collapsedSections[sIdx];
            
            return (
              <div key={sIdx} className={collapsed ? "space-y-5" : "space-y-1"}>
                {!collapsed && (
                  <button
                    onClick={() => toggleSection(sIdx)}
                    className="flex items-center justify-between w-full px-3 text-[9px] font-bold uppercase tracking-wider text-[#82a39b] mb-1.5 hover:text-forest-900 transition-colors"
                  >
                    <span>{section.title}</span>
                    {isSectionCollapsed ? (
                      <ChevronDown className="w-3 h-3" />
                    ) : (
                      <ChevronUp className="w-3 h-3" />
                    )}
                  </button>
                )}

                {!isSectionCollapsed && section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center rounded-full text-xs font-semibold transition-all group",
                        collapsed
                          ? "justify-center mx-auto h-10 w-10 p-0"
                          : "justify-between px-3.5 py-2",
                        isActive
                          ? "bg-forest-900 text-white shadow-[0_4px_12px_rgba(3,54,42,0.2)]"
                          : "text-[#4b6d65] hover:text-forest-900"
                      )}
                    title={collapsed ? item.label : undefined}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={cn(
                        "flex items-center justify-center rounded-full transition-colors shrink-0",
                        collapsed ? "w-10 h-10" : "w-8 h-8",
                        isActive
                          ? collapsed
                            ? "bg-transparent"
                            : "bg-white/20"
                          : "bg-[#c5ded6] group-hover:bg-[#b8d6cc]"
                      )}>
                        <Icon
                          className={cn(
                            collapsed ? "w-5 h-5" : "w-4 h-4",
                            isActive
                              ? "text-white"
                              : "text-[#62877f] group-hover:text-forest-900"
                          )}
                        />
                      </div>
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </div>

                    {!collapsed && item.badge !== null && (
                      <span
                        className={cn(
                          "px-2 py-0.5 text-[9px] font-bold rounded-full",
                          item.badgeColor || (isActive ? "bg-white/20 text-white" : "bg-mint-100 text-forest-900")
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                  );
                })}
            </div>
          );
          })}
        </div>

        {/* Bottom Profile Completion Card Widget with Glassmorphism */}
        {!collapsed && (
          <div className="p-3">
            <div className="relative overflow-hidden rounded-2xl glass-subtle p-3 text-forest-950">
              <div className="flex items-center gap-2.5">
                {/* Radial circular indicator */}
                <div className="relative flex items-center justify-center w-10 h-10 shrink-0">
                  <svg className="w-10 h-10 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[#96dfce]/60"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-forest-900"
                      strokeDasharray="50, 100"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-[10px] font-extrabold text-forest-950">50%</span>
                </div>

                <div className="min-w-0 flex-1">
                  <h5 className="text-[11px] font-bold text-forest-950 leading-tight">Complete Profile</h5>
                  <p className="text-[9px] text-[#2c5b52] leading-tight mt-0.5 truncate">
                    Complete Your Profile to Unlock all Features
                  </p>
                </div>
              </div>

              <Link
                href={isAdmin ? "/admin/configuracoes" : "/pharmacy/configuracoes"}
                onClick={onClose}
                className="mt-2.5 w-full flex items-center justify-center py-1.5 rounded-full bg-forest-900 hover:bg-forest-950 text-white text-[10px] font-bold transition-all shadow-pill active:scale-98"
              >
                Verify Identity
              </Link>
            </div>
          </div>
        )}

      </aside>
    </>
  );
}
