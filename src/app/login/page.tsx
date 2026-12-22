"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { Modal } from "@/components/ui/Modal";
import {
  authFieldClass,
  authLabelClass,
} from "@/components/auth/AuthSplitLayout";

export default function LoginPage() {
  const { login, requestPasswordReset, resetPassword, users } = useKiFarma();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"PHARMACY" | "ADMIN" | "CLIENT">("PHARMACY");
  const [identifier, setIdentifier] = useState("maianga@farmalife.co.ao");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [recoveryModalOpen, setRecoveryModalOpen] = useState(false);
  const [recoveryIdentifier, setRecoveryIdentifier] = useState("");
  const [recoveryStep, setRecoveryStep] = useState<"REQUEST" | "VERIFY" | "SUCCESS">("REQUEST");
  const [otpCode, setOtpCode] = useState("");
  const [sentOtp, setSentOtp] = useState("");
  const [sentPhone, setSentPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleTabChange = (tab: "PHARMACY" | "ADMIN" | "CLIENT") => {
    setActiveTab(tab);
    setErrorMessage("");
    if (tab === "PHARMACY") {
      setIdentifier("maianga@farmalife.co.ao");
    } else if (tab === "ADMIN") {
      setIdentifier("admin@kifarma.ao");
    } else {
      setIdentifier("+244 923 881 405");
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    setTimeout(() => {
      const res = login(identifier, password);
      setIsLoading(false);

      if (res.success && res.user) {
        if (res.user.role === "SUPER_ADMIN") {
          router.push("/admin");
        } else if (res.user.role === "CLIENT") {
          router.push("/");
        } else {
          router.push("/pharmacy");
        }
      } else {
        setErrorMessage(res.error || "Credenciais inválidas. Verifique os dados introduzidos.");
      }
    }, 400);
  };

  const handleQuickDemoLogin = (demoId: string) => {
    const user = users.find((u) => u.id === demoId);
    if (!user) return;
    setIdentifier(user.email || user.phone);
    setPassword("123456");
    const res = login(user.email || user.phone);
    if (res.success) {
      if (user.role === "SUPER_ADMIN") router.push("/admin");
      else if (user.role === "CLIENT") router.push("/");
      else router.push("/pharmacy");
    }
  };

  const handleSendRecoveryOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const res = requestPasswordReset(recoveryIdentifier);
    if (res.success) {
      setSentOtp(res.otpCode || "1234");
      setSentPhone(res.phone || recoveryIdentifier);
      setRecoveryStep("VERIFY");
    } else {
      alert(res.error);
    }
  };

  const handleVerifyOtpAndReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== sentOtp && otpCode !== "1234") {
      alert("Código OTP incorreto. O código simulado enviado é: " + sentOtp);
      return;
    }
    resetPassword(recoveryIdentifier, newPassword);
    setRecoveryStep("SUCCESS");
  };

  return (
    <>
      <div>
        <h1 className="text-[32px] font-extrabold tracking-tight text-forest-950">Login</h1>
        <p className="mt-1.5 text-[15px] text-forest-700/80">
          Introduza as suas credenciais para entrar
        </p>

        <div className="mt-7 flex rounded-full bg-sage-100 p-1 text-[13px] font-semibold">
          {(["PHARMACY", "ADMIN", "CLIENT"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`flex-1 rounded-full px-3 py-2 transition-all ${
                activeTab === tab
                  ? "bg-forest-900 text-white shadow-pill"
                  : "text-forest-700 hover:text-forest-900"
              }`}
            >
              {tab === "PHARMACY" ? "Farmácia" : tab === "ADMIN" ? "Admin" : "Cliente"}
            </button>
          ))}
        </div>

        {errorMessage && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-7 space-y-5">
          <div>
            <label className={authLabelClass}>Email ou telefone</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="exemplo@kifarma.ao"
              className={authFieldClass}
              required
            />
          </div>
          <div>
            <label className={authLabelClass}>Palavra-passe</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`${authFieldClass} pr-12`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-700/60 hover:text-forest-900"
                aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <label className="flex cursor-pointer items-center gap-2 text-forest-700">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded-[4px] border-forest-900/20 accent-forest-900"
              />
              Lembrar-me
            </label>
            <button
              type="button"
              onClick={() => {
                setRecoveryIdentifier(identifier);
                setRecoveryStep("REQUEST");
                setRecoveryModalOpen(true);
              }}
              className="font-medium text-forest-900 hover:text-forest-950"
            >
              Esqueceu a senha?
            </button>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center rounded-xl bg-forest-900 px-5 py-3.5 text-sm font-bold text-white shadow-pill transition hover:bg-forest-950 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "A autenticar..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-[13px] text-forest-700">
          Ainda não é membro?{" "}
          <Link href="/registro" className="font-bold text-forest-950 hover:underline">
            Criar uma conta
          </Link>
        </p>

        <div className="mt-8">
          <p className="mb-2.5 text-[10px] font-bold uppercase tracking-wider text-forest-700/50">
            Acessos de demonstração
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(
              [
                ["usr-02", "Diretora"],
                ["usr-03", "Farmacêutico"],
                ["usr-01", "Admin"],
                ["usr-05", "Cliente"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleQuickDemoLogin(id)}
                className="rounded-full bg-sage-100 px-2 py-2 text-[10px] font-semibold text-forest-700 transition hover:bg-sage-200 hover:text-forest-900"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={recoveryModalOpen}
        onClose={() => setRecoveryModalOpen(false)}
        title="Recuperação de Palavra-Passe"
        description="Recupere o acesso à sua conta via SMS no seu número de telefone angolano."
        maxWidth="md"
      >
        {recoveryStep === "REQUEST" && (
          <form onSubmit={handleSendRecoveryOtp} className="space-y-4 text-xs">
            <div>
              <label className="mb-1 block font-semibold text-forest-950">
                Introduza o seu Email ou Telefone (+244)
              </label>
              <input
                type="text"
                value={recoveryIdentifier}
                onChange={(e) => setRecoveryIdentifier(e.target.value)}
                placeholder="ex: +244 923 881 405 ou maianga@farmalife.co.ao"
                className={authFieldClass}
                required
              />
            </div>

            <div className="rounded-xl border border-mint-200 bg-mint-50 p-3 text-[11px] text-forest-950">
              Enviaremos um código SMS de 4 dígitos para validar a sua identidade.
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRecoveryModalOpen(false)}
                className="rounded-full bg-sage-100 px-3 py-1.5 text-forest-700 hover:bg-sage-200"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-full bg-forest-900 px-4 py-1.5 font-semibold text-white shadow-pill hover:bg-forest-950"
              >
                Enviar Código SMS
              </button>
            </div>
          </form>
        )}

        {recoveryStep === "VERIFY" && (
          <form onSubmit={handleVerifyOtpAndReset} className="space-y-4 text-xs">
            <div className="rounded-xl border border-mint-200 bg-mint-50 p-3 text-xs text-forest-950">
              <p className="font-bold">Código SMS enviado para: {sentPhone}</p>
              <p className="mt-0.5 text-[11px] text-forest-700">
                Código simulado gerado:{" "}
                <strong className="font-mono text-sm text-forest-950">{sentOtp}</strong>
              </p>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-forest-950">
                Código de 4 Dígitos (OTP) *
              </label>
              <input
                type="text"
                maxLength={4}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="1234"
                className={`${authFieldClass} text-center font-mono text-lg tracking-widest`}
                required
              />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-forest-950">
                Nova Palavra-passe *
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className={authFieldClass}
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRecoveryStep("REQUEST")}
                className="rounded-full bg-sage-100 px-3 py-1.5 text-forest-700 hover:bg-sage-200"
              >
                Voltar
              </button>
              <button
                type="submit"
                className="rounded-full bg-forest-900 px-4 py-1.5 font-semibold text-white shadow-pill hover:bg-forest-950"
              >
                Redefinir Palavra-passe
              </button>
            </div>
          </form>
        )}

        {recoveryStep === "SUCCESS" && (
          <div className="space-y-3 py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-forest-900" />
            <h4 className="text-sm font-bold text-forest-950">Palavra-passe redefinida com sucesso!</h4>
            <p className="text-xs text-forest-700">
              A sua nova palavra-passe já está ativa. Pode agora iniciar sessão com as novas
              credenciais.
            </p>
            <button
              type="button"
              onClick={() => setRecoveryModalOpen(false)}
              className="rounded-full bg-forest-900 px-5 py-2 text-xs font-semibold text-white shadow-pill hover:bg-forest-950"
            >
              Concluir e Fazer Login
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
