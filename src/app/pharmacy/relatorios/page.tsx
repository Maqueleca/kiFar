"use client";

import React, { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar, 
  DollarSign, 
  ShoppingBag, 
  FileText, 
  CheckCircle2, 
  ArrowUpRight,
  Printer
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { StatCard } from "@/components/ui/StatCard";
import { formatKz } from "@/lib/utils";
import { collectedAmount, netInvoicedAmount } from "@/lib/invoicing";

export default function ReportsPage() {
  const { activePharmacy, reservations, invoices } = useKiFarma();
  const [period, setPeriod] = useState<"TODAY" | "7DAYS" | "MONTH" | "YEAR">("MONTH");

  const pharmacyReservations = reservations.filter(
    r => r.pharmacyId === activePharmacy?.id
  );

  const pharmacyInvoices = invoices.filter((invoice) => invoice.pharmacyId === activePharmacy?.id);
  const totalRevenue = netInvoicedAmount(pharmacyInvoices);
  const collected = collectedAmount(pharmacyInvoices);
  const billedDocs = pharmacyInvoices.filter((invoice) => invoice.type === "FATURA" && invoice.status !== "CANCELLED" && invoice.status !== "DRAFT");
  const avgTicket = billedDocs.length > 0 ? totalRevenue / billedDocs.length : 0;

  const medicineSalesCount = new Map<string, { name: string; quantity: number; revenue: number }>();
  billedDocs.forEach((invoice) => {
    invoice.items.forEach((item) => {
      const key = item.medicineId || item.description;
      if (!medicineSalesCount.has(key)) {
        medicineSalesCount.set(key, { name: item.description, quantity: 0, revenue: 0 });
      }
      const entry = medicineSalesCount.get(key)!;
      entry.quantity += item.quantity;
      entry.revenue += item.total;
    });
  });

  const topSelling = Array.from(medicineSalesCount.values())
    .sort((a, b) => b.quantity - a.quantity);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Relatórios & Faturação</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Desempenho operacional e financeiro em Kwanza (Kz) para {activePharmacy?.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setPeriod("TODAY")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                period === "TODAY" ? "bg-teal-600 text-white font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Hoje
            </button>
            <button
              onClick={() => setPeriod("7DAYS")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                period === "7DAYS" ? "bg-teal-600 text-white font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              7 Dias
            </button>
            <button
              onClick={() => setPeriod("MONTH")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                period === "MONTH" ? "bg-teal-600 text-white font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Este Mês
            </button>
            <button
              onClick={() => setPeriod("YEAR")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                period === "YEAR" ? "bg-teal-600 text-white font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Ano 2026
            </button>
          </div>

          <button
            onClick={() => window.print()}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
            title="Imprimir relatório"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Faturação Total"
          value={formatKz(totalRevenue)}
          subtitle="Valor liquidado no balcão"
          icon={DollarSign}
          color="brand"
          trend={{ value: "+18.4% vs mês anterior", isPositive: true }}
        />

        <StatCard
          title="Reservas Concluídas"
          value={completed.length}
          subtitle="Levantamentos realizados"
          icon={ShoppingBag}
          color="teal"
        />

        <StatCard
          title="Ticket Médio"
          value={formatKz(avgTicket)}
          subtitle="Média por reserva"
          icon={TrendingUp}
          color="blue"
        />

        <StatCard
          title="Taxa de Conversão"
          value={pharmacyReservations.length > 0 ? `${Math.round((completed.length / pharmacyReservations.length) * 100)}%` : "100%"}
          subtitle="Reservas finalizadas com sucesso"
          icon={CheckCircle2}
          color="purple"
        />
      </div>

      {/* Visual Analytics Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico Simulado SVG */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-subtle p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Evolução Diária de Vendas (Kz)</h3>
              <p className="text-xs text-slate-500">Distribuição de reservas e faturação nos últimos dias em Luanda</p>
            </div>
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200">
              Agosto 2026
            </span>
          </div>

          {/* Bar Chart Visualizer */}
          <div className="h-48 flex items-end justify-between gap-2 sm:gap-4 pt-8 pb-2 px-2 border-b border-slate-100">
            {[
              { day: "Seg", value: 34000, height: "45%" },
              { day: "Ter", value: 52000, height: "65%" },
              { day: "Qua", value: 28000, height: "35%" },
              { day: "Qui", value: 68000, height: "85%" },
              { day: "Sex", value: 89000, height: "100%" },
              { day: "Sáb", value: 62000, height: "78%" },
              { day: "Dom", value: 41000, height: "50%" },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                <span className="text-[10px] font-bold text-teal-700 opacity-0 group-hover:opacity-100 transition-opacity">
                  {Math.round(bar.value / 1000)}k
                </span>
                <div className="w-full max-w-[36px] bg-slate-100 rounded-t-xl overflow-hidden flex items-end h-32">
                  <div
                    style={{ height: bar.height }}
                    className="w-full bg-gradient-to-t from-teal-700 to-teal-500 rounded-t-xl group-hover:from-teal-600 group-hover:to-teal-400 transition-all duration-300 shadow-sm"
                  />
                </div>
                <span className="text-xs font-medium text-slate-600">{bar.day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>Pico de Vendas: <strong>Sexta-feira (89.000 Kz)</strong></span>
            <span>Média Diária: <strong>53.400 Kz</strong></span>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle p-6 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Mais Vendidos</h3>
            <p className="text-xs text-slate-500">Medicamentos com maior volume de reservas</p>
          </div>

          <div className="space-y-3">
            {topSelling.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                Nenhuma venda registrada no período selecionado.
              </div>
            ) : (
              topSelling.slice(0, 5).map((med, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                  <div className="min-w-0 pr-2">
                    <p className="font-bold text-slate-900 truncate">{med.name}</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">{med.quantity} unidades vendidas</p>
                  </div>
                  <span className="font-bold text-teal-700 whitespace-nowrap">{formatKz(med.revenue)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
