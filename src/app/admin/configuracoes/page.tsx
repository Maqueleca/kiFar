"use client";

import React, { useState } from "react";
import { Settings, Save, Shield, Globe, Clock, DollarSign, Bell } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";

export default function AdminSettingsPage() {
  const { addToast } = useKiFarma();
  const [currency, setCurrency] = useState("Kwanza (Kz / AOA)");
  const [timezone, setTimezone] = useState("Africa/Luanda (UTC+1)");
  const [expiryHours, setExpiryHours] = useState("24");
  const [maxPerDay, setMaxPerDay] = useState("5");
  const [requireSanitaryLicense, setRequireSanitaryLicense] = useState(true);
  const [autoExpireUnclaimed, setAutoExpireUnclaimed] = useState(true);
  const [platformFee, setPlatformFee] = useState("0");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast("Configurações Globais", "Regras operacionais da rede Ki-Farma gravadas com sucesso.", "success");
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Configurações Gerais da Plataforma</h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Parâmetros nacionais, políticas de expiração de reservas e conformidade sanitária em Angola
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-200/80 shadow-subtle p-6 sm:p-8 space-y-6">
        {/* Parâmetros Nacionais */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-indigo-600" />
            Localização & Moeda Oficial
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Moeda Padrão do Sistema</label>
              <input
                type="text"
                value={currency}
                disabled
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Fuso Horário</label>
              <input
                type="text"
                value={timezone}
                disabled
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Políticas de Reservas */}
        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-indigo-600" />
            Políticas de Reservas & Prazos de Levantamento
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Validade Máxima da Reserva no Balcão</label>
              <select
                value={expiryHours}
                onChange={(e) => setExpiryHours(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
              >
                <option value="12">12 Horas</option>
                <option value="24">24 Horas (Padrão Recomendado)</option>
                <option value="48">48 Horas</option>
                <option value="72">72 Horas</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Limite de Reservas Ativas por Utente/Dia</label>
              <input
                type="number"
                min="1"
                max="20"
                value={maxPerDay}
                onChange={(e) => setMaxPerDay(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
              />
            </div>

            <div className="sm:col-span-2 pt-2 space-y-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoExpireUnclaimed}
                  onChange={(e) => setAutoExpireUnclaimed(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                />
                <span>Expiração automática e libertação de stock para reservas não levantadas no prazo</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requireSanitaryLicense}
                  onChange={(e) => setRequireSanitaryLicense(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                />
                <span>Obrigatoriedade de homologação manual do alvará sanitário antes da farmácia operar</span>
              </label>
            </div>
          </div>
        </div>

        {/* Taxas da Plataforma */}
        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-2 mb-4">
            <DollarSign className="w-4 h-4 text-indigo-600" />
            Monetização & Taxa de Serviço (MVP)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Comissão sobre Reservas Concluídas (%)</label>
              <input
                type="number"
                min="0"
                max="15"
                step="0.5"
                value={platformFee}
                onChange={(e) => setPlatformFee(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
              />
              <p className="text-[11px] text-slate-400 mt-1">Definido como 0% para a fase inicial de adesão de farmácias em Luanda.</p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/20 transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Guardar Parâmetros Globais</span>
          </button>
        </div>
      </form>
    </div>
  );
}
