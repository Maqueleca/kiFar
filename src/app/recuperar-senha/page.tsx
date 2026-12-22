"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  KeyRound, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck
} from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";

export default function PasswordRecoveryPage() {
  const { requestPasswordReset, resetPassword } = useKiFarma();
  const router = useRouter();

  const [step, setStep] = useState<"REQUEST" | "VERIFY" | "SUCCESS">("REQUEST");
  const [identifier, setIdentifier] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [sentOtp, setSentOtp] = useState("");
  const [sentPhone, setSentPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    setTimeout(() => {
      const res = requestPasswordReset(identifier);
      setIsLoading(false);
      if (res.success) {
        setSentOtp(res.otpCode || "1234");
        setSentPhone(res.phone || identifier);
        setStep("VERIFY");
      } else {
        setErrorMessage(res.error || "Não foi possível encontrar a conta informada.");
      }
    }, 400);
  };

  const handleVerifyAndReset = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (otpCode !== sentOtp && otpCode !== "1234") {
      setErrorMessage(`Código OTP incorreto. O código simulado enviado por SMS é: ${sentOtp}`);
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage("A nova palavra-passe deve ter pelo menos 6 caracteres.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("As palavras-passe não coincidem.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      resetPassword(identifier, newPassword);
      setIsLoading(false);
      setStep("SUCCESS");
    }, 350);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2eb15d] via-[#007948] to-[#003944] text-[#1f2b64]">
      <main className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12 lg:justify-start lg:px-16 xl:px-24">
        <div className="w-full max-w-xl rounded-[2rem] bg-white p-7 shadow-2xl shadow-emerald-950/20 sm:p-10">
          
          {/* Logo / Header Navigation */}
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#37b95e] to-[#23cfa5] text-lg font-black text-white">
                Ki
              </span>
              <span className="text-2xl font-bold text-[#36ad58]">KiFarma</span>
            </Link>

            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087b49] transition hover:text-[#006a3e]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Login</span>
            </Link>
          </div>

          {step === "REQUEST" && (
            <>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-[#202b63] sm:text-5xl">
                  Recuperar senha
                </h1>
                <p className="mt-3 text-lg text-slate-600">
                  Introduza o seu email ou número de telefone para receber um código SMS.
                </p>
              </div>

              {errorMessage && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSendOtp} className="mt-8 space-y-6">
                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-wide text-[#202b63]">
                    Email ou Telefone (+244)
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="ex: +244 923 881 405 ou maianga@farmalife.co.ao"
                    className="w-full rounded-2xl border border-[#d7e2da] px-5 py-4 text-base text-slate-800 outline-none transition placeholder:text-[#9dabd1] focus:border-[#35b75d] focus:ring-4 focus:ring-[#35b75d]/10"
                    required
                    autoFocus
                  />
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-emerald-50/80 border border-emerald-100 p-4 text-sm text-emerald-900">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#087b49] mt-0.5" />
                  <p className="leading-snug">
                    Enviaremos um código SMS de 4 dígitos para validar a sua identidade com segurança.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#087b49] px-5 py-4 text-lg font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-[#006a3e] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span>{isLoading ? "A enviar..." : "Enviar Código SMS (OTP)"}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </>
          )}

          {step === "VERIFY" && (
            <>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[#202b63] sm:text-4xl">
                  Validar Código & Nova Senha
                </h1>
                <p className="mt-3 text-base text-slate-600">
                  Introduza o código recebido e defina a sua nova palavra-passe.
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-emerald-50/80 border border-emerald-100 p-4 text-sm text-emerald-900 space-y-1">
                <p className="font-bold">SMS enviado para: {sentPhone}</p>
                <p className="text-xs text-emerald-700">
                  Código de teste simulado: <strong className="font-mono text-sm text-emerald-950 font-black">{sentOtp}</strong>
                </p>
              </div>

              {errorMessage && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleVerifyAndReset} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#202b63]">
                    Código de 4 Dígitos (OTP)
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="1234"
                    className="w-full rounded-2xl border border-[#d7e2da] px-5 py-4 text-center font-mono text-2xl tracking-[0.5em] text-slate-900 outline-none transition focus:border-[#35b75d] focus:ring-4 focus:ring-[#35b75d]/10"
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#202b63]">
                    Nova Palavra-passe
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full rounded-2xl border border-[#d7e2da] px-5 py-4 text-base text-slate-800 outline-none transition placeholder:text-[#9dabd1] focus:border-[#35b75d] focus:ring-4 focus:ring-[#35b75d]/10"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#202b63]">
                    Confirmar Nova Palavra-passe
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita a palavra-passe"
                    className="w-full rounded-2xl border border-[#d7e2da] px-5 py-4 text-base text-slate-800 outline-none transition placeholder:text-[#9dabd1] focus:border-[#35b75d] focus:ring-4 focus:ring-[#35b75d]/10"
                    required
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep("REQUEST")}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-6 py-4 text-base font-bold text-slate-600 transition hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Voltar</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#087b49] px-6 py-4 text-base font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-[#006a3e] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>{isLoading ? "A redefinir..." : "Redefinir Senha"}</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </form>
            </>
          )}

          {step === "SUCCESS" && (
            <div className="space-y-6 text-center py-2 animate-fade-in">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-[#087b49] mx-auto">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[#202b63]">
                  Senha Redefinida!
                </h1>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  A sua palavra-passe foi atualizada com sucesso. Já pode iniciar sessão no KiFarma com as novas credenciais.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => router.push("/login")}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#087b49] px-5 py-4 text-base font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-[#006a3e]"
                >
                  <span>Fazer Login Agora</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          <p className="mt-8 text-center text-sm text-slate-500">
            Lembrou-se da senha?{" "}
            <Link href="/login" className="font-semibold text-[#35b75d] hover:text-[#087b49]">
              Voltar ao Login
            </Link>
          </p>

          <p className="mt-10 text-center text-sm text-[#9dabd1] lg:hidden">
            © 2026 KiFarma. Todos os direitos reservados.
          </p>
        </div>
      </main>
    </div>
  );
}
