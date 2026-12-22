"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Building2,
  User,
  Store,
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import {
  authFieldClass,
  authLabelClass,
} from "@/components/auth/AuthSplitLayout";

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

export default function RegisterPage() {
  const { registerClient, registerPharmacy } = useKiFarma();
  const router = useRouter();

  const [accountType, setAccountType] = useState<"CLIENT" | "PHARMACY">("CLIENT");
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successData, setSuccessData] = useState<{
    type: "CLIENT" | "PHARMACY";
    name: string;
    phone: string;
    email?: string;
    licenseNumber?: string;
    nif?: string;
    municipality?: string;
  } | null>(null);

  // Client form state
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("+244 ");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPassword, setClientPassword] = useState("");
  const [clientConfirmPassword, setClientConfirmPassword] = useState("");
  const [clientAgreeTerms, setClientAgreeTerms] = useState(true);

  // Pharmacy form state
  const [pharmName, setPharmName] = useState("");
  const [pharmNif, setPharmNif] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("MS-ANG-2026-");
  const [pharmPhone, setPharmPhone] = useState("+244 ");
  const [pharmEmail, setPharmEmail] = useState("");
  const [municipality, setMunicipality] = useState("Maianga");
  const [address, setAddress] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("+244 ");
  const [pharmPassword, setPharmPassword] = useState("");
  const [pharmConfirmPassword, setPharmConfirmPassword] = useState("");
  const [pharmAgreeTerms, setPharmAgreeTerms] = useState(true);

  const totalSteps = accountType === "CLIENT" ? 2 : 3;

  const stepTitles =
    accountType === "CLIENT"
      ? ["Dados Pessoais", "Segurança & Palavra-passe"]
      : ["Dados da Farmácia", "Responsável Técnico", "Acesso & Segurança"];

  const handleAccountTypeChange = (type: "CLIENT" | "PHARMACY") => {
    setAccountType(type);
    setStep(1);
    setErrorMessage("");
  };

  const validateStep = (): boolean => {
    setErrorMessage("");

    if (accountType === "CLIENT") {
      if (step === 1) {
        if (!clientName.trim() || clientName.trim().length < 3) {
          setErrorMessage("Por favor, introduza o seu nome completo (mínimo 3 caracteres).");
          return false;
        }
        if (!clientPhone.trim() || clientPhone.replace(/[^0-9]/g, "").length < 9) {
          setErrorMessage("Por favor, introduza um número de telefone angolano válido.");
          return false;
        }
        return true;
      }
      if (step === 2) {
        if (clientPassword.length < 6) {
          setErrorMessage("A palavra-passe deve ter no mínimo 6 caracteres.");
          return false;
        }
        if (clientPassword !== clientConfirmPassword) {
          setErrorMessage("As palavras-passe não coincidem.");
          return false;
        }
        if (!clientAgreeTerms) {
          setErrorMessage("Deve concordar com os Termos de Uso para prosseguir.");
          return false;
        }
        return true;
      }
    } else {
      if (step === 1) {
        if (!pharmName.trim() || pharmName.trim().length < 3) {
          setErrorMessage("Introduza o nome comercial completo da farmácia.");
          return false;
        }
        if (!pharmNif.trim() || pharmNif.trim().length < 9) {
          setErrorMessage("Introduza um NIF válido para a unidade farmacêutica.");
          return false;
        }
        if (!licenseNumber.trim() || licenseNumber.trim().length < 6) {
          setErrorMessage("Introduza o número de alvará sanitário emitido pela DNM / MINSA.");
          return false;
        }
        if (!pharmPhone.trim() || pharmPhone.replace(/[^0-9]/g, "").length < 9) {
          setErrorMessage("Introduza o contacto telefónico principal da farmácia.");
          return false;
        }
        if (!address.trim() || address.trim().length < 5) {
          setErrorMessage("Introduza o endereço físico completo da farmácia.");
          return false;
        }
        return true;
      }
      if (step === 2) {
        if (!ownerName.trim() || ownerName.trim().length < 3) {
          setErrorMessage("Introduza o nome do responsável técnico ou diretor farmacêutico.");
          return false;
        }
        if (!ownerPhone.trim() || ownerPhone.replace(/[^0-9]/g, "").length < 9) {
          setErrorMessage("Introduza o número de telefone direto do responsável técnico.");
          return false;
        }
        if (!pharmEmail.trim() || !pharmEmail.includes("@")) {
          setErrorMessage("Introduza um email corporativo ou profissional válido.");
          return false;
        }
        return true;
      }
      if (step === 3) {
        if (pharmPassword.length < 6) {
          setErrorMessage("A palavra-passe de acesso deve ter pelo menos 6 caracteres.");
          return false;
        }
        if (pharmPassword !== pharmConfirmPassword) {
          setErrorMessage("As palavras-passe não coincidem.");
          return false;
        }
        if (!pharmAgreeTerms) {
          setErrorMessage("Deve declarar a veracidade das informações para homologação.");
          return false;
        }
        return true;
      }
    }

    return true;
  };

  const handleNextStep = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handlePrevStep = () => {
    setErrorMessage("");
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsLoading(true);
    setErrorMessage("");

    setTimeout(() => {
      if (accountType === "CLIENT") {
        const result = registerClient({
          name: clientName.trim(),
          phone: clientPhone.trim(),
          email: clientEmail.trim() || undefined,
          password: clientPassword
        });

        setIsLoading(false);
        if (result.success) {
          setSuccessData({
            type: "CLIENT",
            name: clientName.trim(),
            phone: clientPhone.trim(),
            email: clientEmail.trim()
          });
        } else {
          setErrorMessage(result.error || "Não foi possível criar a conta. Tente novamente.");
        }
      } else {
        const result = registerPharmacy({
          name: pharmName.trim(),
          nif: pharmNif.trim(),
          licenseNumber: licenseNumber.trim(),
          phone: pharmPhone.trim(),
          email: pharmEmail.trim(),
          province: "Luanda",
          municipality,
          address: address.trim(),
          ownerName: ownerName.trim(),
          ownerPhone: ownerPhone.trim(),
          ownerEmail: pharmEmail.trim(),
          password: pharmPassword
        });

        setIsLoading(false);
        if (result.success) {
          setSuccessData({
            type: "PHARMACY",
            name: pharmName.trim(),
            phone: pharmPhone.trim(),
            email: pharmEmail.trim(),
            licenseNumber: licenseNumber.trim(),
            nif: pharmNif.trim(),
            municipality
          });
        } else {
          setErrorMessage(result.error || "Não foi possível submeter o registo da farmácia.");
        }
      }
    }, 450);
  };

  return (
    <div>

          {/* Success Screen inside same card */}
          {successData ? (
            <div className="space-y-6 animate-fade-in">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-mint-50/80 backdrop-blur-sm text-forest-900">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div>
                <h1 className="text-[32px] font-extrabold tracking-tight text-forest-950">
                  {successData.type === "CLIENT"
                    ? "Conta criada com sucesso!"
                    : "Registo submetido com sucesso!"}
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-forest-700/80">
                  {successData.type === "CLIENT"
                    ? `Bem-vindo ao KiFarma, ${successData.name}! A sua conta de utente está pronta para pesquisar e reservar medicamentos.`
                    : `A unidade farmacêutica ${successData.name} foi registada na rede KiFarma e está sob processo de homologação sanitária.`}
                </p>
              </div>

              {/* Summary Details Box */}
              <div className="rounded-xl bg-sage-100 p-5 text-sm text-forest-950 space-y-3">
                <div className="flex items-center justify-between border-b border-forest-900/10 pb-2.5">
                  <span className="font-medium text-forest-700">Tipo de Conta:</span>
                  <span className="font-bold text-forest-950">
                    {successData.type === "CLIENT" ? "Utente (Cliente)" : "Farmácia Homologada"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-forest-900/10 pb-2.5">
                  <span className="font-medium text-forest-700">Nome:</span>
                  <span className="font-semibold text-forest-950">{successData.name}</span>
                </div>
                <div className="flex items-center justify-between border-b border-forest-900/10 pb-2.5">
                  <span className="font-medium text-forest-700">Telefone:</span>
                  <span className="font-semibold text-forest-950">{successData.phone}</span>
                </div>
                {successData.licenseNumber && (
                  <div className="flex items-center justify-between border-b border-forest-900/10 pb-2.5">
                    <span className="font-medium text-forest-700">Alvará Sanitário:</span>
                    <span className="font-mono font-semibold text-forest-950 bg-mint-100/70 px-2 py-0.5 rounded-lg text-xs">
                      {successData.licenseNumber}
                    </span>
                  </div>
                )}
                {successData.nif && (
                  <div className="flex items-center justify-between border-b border-forest-900/10 pb-2.5">
                    <span className="font-medium text-forest-700">NIF:</span>
                    <span className="font-semibold text-forest-950">{successData.nif}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="font-medium text-forest-700">Estado:</span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-forest-900 text-xs uppercase tracking-wide">
                    <span className="h-2 w-2 rounded-full bg-forest-900" />
                    {successData.type === "CLIENT" ? "Conta Ativa" : "Pendente de Homologação"}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={() => router.push(successData.type === "CLIENT" ? "/" : "/login")}
                  className="flex w-full items-center justify-center rounded-xl bg-forest-900 px-5 py-3.5 text-sm font-bold text-white shadow-pill transition hover:bg-forest-950"
                >
                  <span>{successData.type === "CLIENT" ? "Ir para a Página Principal" : "Aceder ao Login"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSuccessData(null);
                    setStep(1);
                    setClientName("");
                    setClientPhone("+244 ");
                    setClientEmail("");
                    setClientPassword("");
                    setClientConfirmPassword("");
                    setPharmName("");
                    setPharmNif("");
                    setPharmPhone("+244 ");
                    setPharmEmail("");
                    setAddress("");
                    setOwnerName("");
                    setOwnerPhone("+244 ");
                    setPharmPassword("");
                    setPharmConfirmPassword("");
                  }}
                  className="w-full text-center text-xs font-semibold text-forest-700 hover:text-forest-950 py-2"
                >
                  Registar outra conta
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Heading */}
              <div>
                <h1 className="text-[32px] font-extrabold tracking-tight text-forest-950">
                  Registo
                </h1>
                <p className="mt-1.5 text-[15px] text-forest-700/80">
                  Crie a sua conta para começar
                </p>
              </div>

              <div className="mt-7 flex rounded-full bg-sage-100 p-1 text-[13px] font-semibold">
                <button
                  type="button"
                  onClick={() => handleAccountTypeChange("CLIENT")}
                  className={`flex items-center justify-center gap-2 flex-1 rounded-full px-3 py-2 transition-all ${
                    accountType === "CLIENT"
                      ? "bg-forest-900 text-white shadow-pill font-bold"
                      : "text-forest-700 hover:text-forest-900"
                  }`}
                >
                  <User className="h-4 w-4" />
                  <span>Utente (Cliente)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAccountTypeChange("PHARMACY")}
                  className={`flex items-center justify-center gap-2 flex-1 rounded-full px-3 py-2 transition-all ${
                    accountType === "PHARMACY"
                      ? "bg-forest-900 text-white shadow-pill font-bold"
                      : "text-forest-700 hover:text-forest-900"
                  }`}
                >
                  <Store className="h-4 w-4" />
                  <span>Farmácia</span>
                </button>
              </div>

              {/* Step Progress Indicator */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-forest-700/50">
                  <span>
                    Passo {step} de {totalSteps}
                  </span>
                  <span className="text-forest-900 font-medium">
                    {stepTitles[step - 1]}
                  </span>
                </div>
                <div className="mt-2.5 flex gap-2">
                  {Array.from({ length: totalSteps }, (_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        i + 1 <= step ? "bg-forest-900" : "bg-sage-100"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Error Message Alert */}
              {errorMessage && (
                <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 backdrop-blur-sm p-3.5 text-sm text-rose-700 animate-scale-up">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                
                {/* ----------------- UTENTE (CLIENT) FLOW ----------------- */}
                {accountType === "CLIENT" && step === 1 && (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <label className={authLabelClass}>
                        Nome completo
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ex.: Manuel Domingos Sebastião"
                        className={authFieldClass}
                        required
                        autoFocus
                      />
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Número de telefone (Angola)
                      </label>
                      <input
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+244 923 000 111"
                        className={authFieldClass}
                        required
                      />
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Email (opcional)
                      </label>
                      <input
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="manuel@exemplo.ao"
                        className={authFieldClass}
                      />
                    </div>
                  </div>
                )}

                {accountType === "CLIENT" && step === 2 && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex items-start gap-3 rounded-xl bg-sage-100 p-4 text-sm text-forest-950">
                      <ShieldCheck className="h-5 w-5 shrink-0 text-forest-900 mt-0.5" />
                      <p className="leading-snug">
                        Defina uma palavra-passe segura para aceder às suas reservas e histórico de receitas no KiFarma.
                      </p>
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Palavra-passe
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={clientPassword}
                          onChange={(e) => setClientPassword(e.target.value)}
                          placeholder="Mínimo 6 caracteres"
                          className={`${authFieldClass} pr-12`}
                          required
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-700 hover:text-forest-900"
                          aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Confirmar palavra-passe
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          value={clientConfirmPassword}
                          onChange={(e) => setClientConfirmPassword(e.target.value)}
                          placeholder="Repita a palavra-passe"
                          className={`${authFieldClass} pr-12`}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-700 hover:text-forest-900"
                          aria-label={showConfirmPassword ? "Ocultar confirmação de palavra-passe" : "Mostrar confirmação de palavra-passe"}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 pt-2 text-sm text-forest-700">
                      <input
                        type="checkbox"
                        checked={clientAgreeTerms}
                        onChange={(e) => setClientAgreeTerms(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-forest-900/30 accent-forest-900"
                      />
                      <span className="leading-tight text-forest-700">
                        Concordo com os <span className="font-semibold text-forest-900">Termos de Serviço</span> e a <span className="font-semibold text-forest-900">Política de Privacidade</span> do KiFarma.
                      </span>
                    </label>
                  </div>
                )}

                {/* ----------------- FARMÁCIA FLOW ----------------- */}
                {accountType === "PHARMACY" && step === 1 && (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <label className={authLabelClass}>
                        Nome comercial da farmácia
                      </label>
                      <input
                        type="text"
                        value={pharmName}
                        onChange={(e) => setPharmName(e.target.value)}
                        placeholder="Ex.: Farmácia Central Luanda"
                        className={authFieldClass}
                        required
                        autoFocus
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={authLabelClass}>
                          NIF (Identificação Fiscal)
                        </label>
                        <input
                          type="text"
                          value={pharmNif}
                          onChange={(e) => setPharmNif(e.target.value)}
                          placeholder="5412984120"
                          className={authFieldClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={authLabelClass}>
                          Alvará Sanitário (DNM)
                        </label>
                        <input
                          type="text"
                          value={licenseNumber}
                          onChange={(e) => setLicenseNumber(e.target.value)}
                          placeholder="MS-ANG-2026-088"
                          className={authFieldClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={authLabelClass}>
                          Município (Luanda)
                        </label>
                        <select
                          value={municipality}
                          onChange={(e) => setMunicipality(e.target.value)}
                          className={`${authFieldClass} cursor-pointer`}
                        >
                          {municipalities.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className={authLabelClass}>
                          Telefone da Farmácia
                        </label>
                        <input
                          type="tel"
                          value={pharmPhone}
                          onChange={(e) => setPharmPhone(e.target.value)}
                          placeholder="+244 923 000 111"
                          className={authFieldClass}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Endereço físico completo
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Rua, número e bairro"
                        className={authFieldClass}
                        required
                      />
                    </div>
                  </div>
                )}

                {accountType === "PHARMACY" && step === 2 && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex items-start gap-3 rounded-xl bg-sage-100 p-4 text-sm text-forest-950">
                      <Building2 className="h-5 w-5 shrink-0 text-forest-900 mt-0.5" />
                      <p className="leading-snug">
                        Identificação do Farmacêutico ou Diretor Técnico responsável pela operação legal da unidade.
                      </p>
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Nome do Responsável Técnico / Farmacêutico
                      </label>
                      <input
                        type="text"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Dr(a). Nome do farmacêutico"
                        className={authFieldClass}
                        required
                        autoFocus
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={authLabelClass}>
                          Telefone do Responsável
                        </label>
                        <input
                          type="tel"
                          value={ownerPhone}
                          onChange={(e) => setOwnerPhone(e.target.value)}
                          placeholder="+244 923 000 111"
                          className={authFieldClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={authLabelClass}>
                          Email Institucional (Login)
                        </label>
                        <input
                          type="email"
                          value={pharmEmail}
                          onChange={(e) => setPharmEmail(e.target.value)}
                          placeholder="geral@farmacia.ao"
                          className={authFieldClass}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {accountType === "PHARMACY" && step === 3 && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex items-start gap-3 rounded-xl bg-sage-100 p-4 text-sm text-forest-950">
                      <ShieldCheck className="h-5 w-5 shrink-0 text-forest-900 mt-0.5" />
                      <p className="leading-snug">
                        Após a submissão, o pedido ficará sob análise e homologação da administração central do KiFarma antes de ativação no catálogo público.
                      </p>
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Palavra-passe de Gestão
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={pharmPassword}
                          onChange={(e) => setPharmPassword(e.target.value)}
                          placeholder="Mínimo 6 caracteres"
                          className={`${authFieldClass} pr-12`}
                          required
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-700 hover:text-forest-900"
                          aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className={authLabelClass}>
                        Confirmar palavra-passe
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          value={pharmConfirmPassword}
                          onChange={(e) => setPharmConfirmPassword(e.target.value)}
                          placeholder="Repita a palavra-passe"
                          className={`${authFieldClass} pr-12`}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-700 hover:text-forest-900"
                          aria-label={showConfirmPassword ? "Ocultar confirmação de palavra-passe" : "Mostrar confirmação de palavra-passe"}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 pt-2 text-sm text-forest-700">
                      <input
                        type="checkbox"
                        checked={pharmAgreeTerms}
                        onChange={(e) => setPharmAgreeTerms(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-forest-900/30 accent-forest-900"
                      />
                      <span className="leading-tight text-forest-700">
                        Declaro a veracidade dos dados da farmácia e do alvará sanitário nos termos do Ministério da Saúde de Angola.
                      </span>
                    </label>
                  </div>
                )}

                {/* Form Buttons */}
                <div className="flex items-center gap-3 pt-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="flex items-center justify-center gap-2 rounded-xl bg-sage-100 px-4 py-3.5 text-sm font-bold text-forest-700 transition hover:bg-sage-200"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Voltar</span>
                    </button>
                  )}

                  {step < totalSteps ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="flex flex-1 items-center justify-center rounded-xl bg-forest-900 px-6 py-3.5 text-sm font-bold text-white shadow-pill transition hover:bg-forest-950"
                    >
                      Continuar
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex flex-1 items-center justify-center rounded-xl bg-forest-900 px-6 py-3.5 text-sm font-bold text-white shadow-pill transition hover:bg-forest-950 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isLoading
                        ? "A processar..."
                        : accountType === "CLIENT"
                        ? "Criar conta"
                        : "Submeter registo"}
                    </button>
                  )}
                </div>
              </form>

              <p className="mt-6 text-[13px] text-forest-700">
                Já é membro?{" "}
                <Link href="/login" className="font-bold text-forest-950 hover:underline">
                  Login
                </Link>
              </p>
            </>
          )}
      </div>
  );
}
