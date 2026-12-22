"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useKiFarma } from "@/context/KiFarmaContext";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isLoaded } = useKiFarma();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen bg-[#cddfd9] items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3 bg-white p-6 rounded-3xl shadow-card">
          <div className="w-10 h-10 rounded-full bg-forest-900 animate-pulse" />
          <p className="text-xs text-forest-900 font-bold">A carregar Painel Master...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell min-h-screen w-full flex bg-[#d3e5e0]">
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

        <main className="flex-1 p-3.5 sm:p-5 lg:p-6 w-full overflow-y-auto">
          <div className="max-w-[1600px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
