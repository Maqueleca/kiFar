"use client";

import React, { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useKiFarma } from "@/context/KiFarmaContext";
import { POSCartProvider, PointOfSaleCart } from "@/components/pos/PointOfSaleCart";

export default function PharmacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isLoaded } = useKiFarma();

  const [loadTimeout, setLoadTimeout] = useState(false);

  useEffect(() => {
    if (isLoaded) return;
    const t = setTimeout(() => setLoadTimeout(true), 4000);
    return () => clearTimeout(t);
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="glass-card flex flex-col items-center gap-3 p-8 rounded-3xl text-center">
          <div className="w-10 h-10 rounded-full bg-forest-900 animate-pulse shadow-lg" />
          <p className="text-xs text-forest-900 font-bold">A carregar Ki-Farma...</p>
          {loadTimeout && (
            <div className="mt-2 space-y-2">
              <p className="text-[10px] text-[#6a9088]">O carregamento está a demorar mais do que o esperado.</p>
              <button
                onClick={() => {
                  try { localStorage.clear(); } catch {}
                  window.location.reload();
                }}
                className="px-4 py-1.5 rounded-full bg-forest-900 hover:bg-forest-950 text-white text-[11px] font-bold transition-all"
              >
                Limpar cache e reiniciar
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <POSCartProvider>
    <div className="app-shell min-h-screen w-full flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ${sidebarCollapsed ? "lg:pl-20" : "lg:pl-60"}`}>
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <main className="flex-1 min-w-0 p-3.5 sm:p-5 lg:p-6 xl:pr-[calc(28vw+1.5rem)] 2xl:pr-[454px] overflow-y-auto">
          <div className="max-w-[1600px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      <PointOfSaleCart />
    </div>
    </POSCartProvider>
  );
}
