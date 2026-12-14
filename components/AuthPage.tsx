"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import Brand, { BrandMark } from "./Brand";
import { useStore } from "@/lib/store";

export default function AuthPage({ mode }: { mode: "login" | "registro" }) {
  const isRegister = mode === "registro";
  const router = useRouter();
  const { login, register } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setBusy(true);
    const result = isRegister ? await register(name, email, password) : await login(email, password);
    setBusy(false);
    if (result.verificationRequired) { router.replace(`/verificar-email?email=${encodeURIComponent(email.trim().toLowerCase())}&delivery=${result.emailSent === false ? "failed" : "sent"}`); return; }
    if ((result.error ?? "").toLowerCase().includes("verifique o seu email")) { router.replace(`/verificar-email?email=${encodeURIComponent(email.trim().toLowerCase())}`); return; }
    if (result.role) { const next = new URLSearchParams(window.location.search).get("next"); const target = next ? new URL(next, window.location.origin) : null; router.replace(target?.origin === window.location.origin ? `${target.pathname}${target.search}${target.hash}` : result.role === "admin" ? "/admin" : "/"); }
    else if ((result.error ?? "").toLowerCase().includes("palavra-passe inválidos")) setError("E-mail ou palavra-passe incorretos.");
    else if ((result.error ?? "").includes("já está registado")) setError("Já existe uma conta com este e-mail.");
    else setError(result.error || (isRegister ? "Não foi possível criar a conta. Verifique os dados e tente novamente." : "Não foi possível iniciar sessão agora. Tente novamente."));
  }

  return (
    <main className="auth-page min-h-screen px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-[1440px] flex-col">
        <header className="flex items-center justify-between">
          <Link href="/apresentacao" aria-label="Devoo, apresentação" className="rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#28765D]/20">
            <Brand />
          </Link>
          <Link href={isRegister ? "/login" : "/registro"} className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3.5 py-2 text-xs font-medium text-ink/65 transition hover:bg-white"><ArrowLeft size={14} />{isRegister ? "Já tenho conta" : "Criar conta"}</Link>
        </header>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:py-16">
          <section className="mx-auto w-full max-w-[600px] lg:mx-0">
            <h1 className="max-w-[580px] text-[clamp(3.5rem,8vw,6.5rem)] font-semibold leading-[.9] tracking-[-.075em]">Menos contas<br /><span className="auth-muted">na cabeça.</span></h1>
            <p className="mt-6 max-w-md text-sm leading-6 text-ink/60 sm:text-base">Organize o que tem a receber e a pagar, acompanhe os prazos e veja o seu saldo num só lugar.</p>

          </section>

          <section className="mx-auto w-full max-w-[440px] rounded-[28px] border border-[#E5EAE5] bg-white/85 p-6 backdrop-blur-xl sm:p-9">
            <div className="mb-8"><div className="mb-5"><BrandMark /></div><div className="text-xs font-medium text-ink/45">{isRegister ? "COMECE POR AQUI" : "BEM-VINDO DE VOLTA"}</div><h2 className="mt-1 text-3xl font-semibold tracking-[-.055em]">{isRegister ? "Criar conta" : "Entrar na conta"}</h2><p className="mt-2 text-sm text-ink/55">{isRegister ? "Crie a sua conta para organizar as finanças." : "Aceda ao seu espaço de gestão financeira."}</p></div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && <label className="block"><span className="label">Nome completo</span><input autoComplete="name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className="input h-12" placeholder="Como devemos chamar-lhe?" /></label>}
              <label className="block"><span className="label">E-mail</span><span className="relative block"><Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35" /><input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input h-12 pl-10" placeholder="nome@exemplo.com" /></span></label>
              <label className="block"><span className="label">Palavra-passe</span><span className="relative block"><LockKeyhole size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35" /><input type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className="input h-12 pl-10 pr-11" placeholder="Pelo menos 8 caracteres" /><button type="button" aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"} onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-ink/40 hover:text-ink">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
              {isRegister && <label className="flex items-start gap-2 pt-1 text-xs leading-5 text-ink/55"><input type="checkbox" required className="mt-1 accent-[#0E0E10]" />Aceito os termos de utilização e a política de privacidade.</label>}
              {!isRegister && <div className="-mt-1 text-right text-xs"><Link className="text-ink/55 underline underline-offset-4" href="/recuperar-palavra-passe">Esqueci-me da palavra-passe</Link></div>}
              {error && <p role="alert" className="rounded-xl bg-[#FCEBE8] px-3 py-2 text-sm text-[#9E3C31]">{error}</p>}
              <button type="submit" disabled={busy} className="btn btn-dark group h-12 w-full rounded-xl disabled:opacity-60">{busy ? "Aguarde…" : isRegister ? "Criar a minha conta" : "Entrar"}{!busy && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}</button>
              <p className="pt-1 text-center text-[11px] leading-5 text-ink/40"><LockKeyhole size={12} className="mr-1 inline -translate-y-px" />Os seus dados são tratados com cuidado.</p>
            </form>
            <div className="mt-7 border-t border-ink/[.07] pt-5 text-center text-sm text-ink/55">{isRegister ? "Já tem uma conta?" : "Ainda não tem conta?"} <Link href={isRegister ? "/login" : "/registro"} className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">{isRegister ? "Inicie sessão" : "Criar conta"}</Link></div>
          </section>
        </div>
        <footer className="flex flex-col justify-between gap-2 border-t border-ink/[.08] pt-4 text-[10px] text-ink/40 sm:flex-row"><span>© {new Date().getFullYear()} Devoo</span><span>Mais clareza para as suas decisões.</span></footer>
      </div>
    </main>
  );
}
