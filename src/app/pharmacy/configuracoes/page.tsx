"use client";

import React, { useState, useEffect } from "react";
import { Building2, Save, MapPin, Clock, Phone, Mail, Shield, CheckCircle2 } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Badge } from "@/components/ui/Badge";

export default function PharmacySettingsPage() {
  const { activePharmacy, updatePharmacyProfile } = useKiFarma();

  const [name, setName] = useState("");
  const [nif, setNif] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [province, setProvince] = useState("Luanda");
  const [municipality, setMunicipality] = useState("Maianga");
  const [address, setAddress] = useState("");
  const [openingHours, setOpeningHours] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");

  useEffect(() => {
    if (activePharmacy) {
      setName(activePharmacy.name || "");
      setNif(activePharmacy.nif || "");
      setDescription(activePharmacy.description || "");
      setPhone(activePharmacy.phone || "");
      setEmail(activePharmacy.email || "");
      setProvince(activePharmacy.province || "Luanda");
      setMunicipality(activePharmacy.municipality || "Maianga");
      setAddress(activePharmacy.address || "");
      setOpeningHours(activePharmacy.openingHours || "Seg - Dom: 24h");
      setLicenseNumber(activePharmacy.licenseNumber || "");
    }
  }, [activePharmacy]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePharmacy) return;

    updatePharmacyProfile({
      id: activePharmacy.id,
      name,
      nif,
      description,
      phone,
      email,
      province,
      municipality,
      address,
      openingHours,
      licenseNumber
    });
  };

  const municipalities = [
    "Maianga",
    "Talatona",
    "Ingombota",
    "Kilamba",
    "Belas",
    "Viana",
    "Cazenga",
    "Cacuaco",
    "Rangel",
    "Samba",
    "Sambizanga"
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Configurações da Farmácia</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Atualize as informações públicas e operacionais da sua unidade no Ki-Farma
          </p>
        </div>

        {activePharmacy && (
          <Badge type="pharmacy" status={activePharmacy.status} size="md" />
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 shadow-subtle p-6 sm:p-8 space-y-6">
        {/* Identificação Geral */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-800 flex items-center gap-2 mb-4">
            <Building2 className="w-4 h-4 text-teal-600" />
            Dados da Empresa & Alvará Sanitário
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Nome Comercial da Farmácia *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-semibold focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">NIF (Número de Identificação Fiscal) *</label>
              <input
                type="text"
                value={nif}
                onChange={(e) => setNif(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-mono"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nº do Alvará / Licença do Ministério da Saúde</label>
              <input
                type="text"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Descrição & Especialidades para os Utentes</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Contactos e Horários */}
        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-800 flex items-center gap-2 mb-4">
            <Phone className="w-4 h-4 text-teal-600" />
            Contactos & Horário de Atendimento
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Telefone Principal / WhatsApp *</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email de Atendimento</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Horário de Funcionamento Exibido na App *</label>
              <input
                type="text"
                value={openingHours}
                onChange={(e) => setOpeningHours(e.target.value)}
                placeholder="Ex: Seg - Dom: 24h ou Seg - Sáb: 07:30 - 22:00"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
                required
              />
            </div>
          </div>
        </div>

        {/* Localização em Luanda */}
        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-800 flex items-center gap-2 mb-4">
            <MapPin className="w-4 h-4 text-teal-600" />
            Localização em Angola
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Província *</label>
              <input
                type="text"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-700"
                readOnly
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Município *</label>
              <select
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
              >
                {municipalities.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Endereço Completo / Ponto de Referência *</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900"
                required
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-md shadow-teal-600/20 transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Guardar Configurações</span>
          </button>
        </div>
      </form>
    </div>
  );
}
