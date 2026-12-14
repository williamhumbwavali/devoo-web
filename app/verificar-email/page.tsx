"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { apiRequest } from "@/lib/api";

function VerifyEmailForm() {
  const params = useSearchParams();
  const token = params.get("token");
  const deliveryFailed = params.get("delivery") === "failed";
  const submittedToken = useRef<string | null>(null);
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!token || submittedToken.current === token) return;
    submittedToken.current = token;
    setBusy(true);
    void apiRequest<{ message: string }>("/auth/verify-email", { method: "POST", body: JSON.stringify({ token }) })
      .then((result) => setMessage(result.message))
      .catch((reason) => setError(reason instanceof Error ? reason.message : "Não foi possível verificar o email."))
      .finally(() => setBusy(false));
  }, [token]);

  async function resend(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try { const result = await apiRequest<{ message: string }>("/auth/resend-verification", { method: "POST", body: JSON.stringify({ email }) }); setMessage(result.message); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Não foi possível reenviar o email."); }
    finally { setBusy(false); }
  }

  return <main className="grid min-h-screen place-items-center bg-[#f5f6f2] p-4"><section className="card w-full max-w-md space-y-4 p-7"><p className="text-xs font-semibold uppercase tracking-widest text-ink/45">Devoo · Verificação</p><h1 className="text-2xl font-semibold">Confirme o seu email</h1>{deliveryFailed&&!token&&<p role="alert" className="rounded-xl bg-[#FCEBE8] p-3 text-sm text-late">A conta foi criada, mas o email não foi enviado. Pode tentar novamente abaixo. Se continuar a falhar, o serviço de email precisa de ser configurado.</p>}{busy&&<p role="status" className="text-sm text-ink/60">A verificar o link…</p>}{message&&<p role="status" className="rounded-xl bg-[#E8F0EA] p-3 text-sm">{message}</p>}{error&&<p role="alert" className="rounded-xl bg-[#FCEBE8] p-3 text-sm text-late">{error}</p>}{!token&&<><p className="text-sm text-ink/60">Se ainda não recebeu o link, indique o email da conta para pedir um novo.</p><form onSubmit={(event)=>void resend(event)} className="space-y-3"><label className="block"><span className="label">Email da conta</span><input className="input" type="email" required value={email} onChange={(event)=>setEmail(event.target.value)} /></label><button className="btn btn-dark w-full" disabled={busy}>{busy?"A enviar…":"Reenviar link"}</button></form></>}<Link className="inline-block text-sm underline underline-offset-4" href="/login">Voltar ao início de sessão</Link></section></main>;
}

export default function VerifyEmailPage() { return <Suspense><VerifyEmailForm /></Suspense>; }
