"use client";
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { apiRequest } from '@/lib/api';
import Brand from '@/components/Brand';

export default function RecoverPasswordPage() {
  const [email, setEmail] = useState(''); const [sent, setSent] = useState(false); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) { e.preventDefault(); setBusy(true); setError(''); try { await apiRequest('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }); setSent(true); } catch (err) { setError(err instanceof Error ? err.message : 'Não foi possível processar o pedido.'); } finally { setBusy(false); } }
  return <main className="auth-page grid min-h-screen place-items-center px-4"><section className="w-full max-w-md rounded-[28px] border border-[#E5EAE5] bg-white p-7 sm:p-9"><Link href="/login"><Brand /></Link>{sent ? <><h1 className="mt-8 text-3xl font-semibold tracking-tight">Verifique o seu email</h1><p className="mt-3 text-sm leading-6 text-ink/60">Se existir uma conta associada a este endereço, enviaremos instruções para recuperar a palavra-passe.</p></> : <><h1 className="mt-8 text-3xl font-semibold tracking-tight">Recuperar palavra-passe</h1><p className="mt-2 text-sm text-ink/55">Introduza o email associado à sua conta.</p><form onSubmit={submit} className="mt-6 space-y-4"><label className="block"><span className="label">E-mail</span><input className="input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>{error && <p role="alert" className="text-sm text-late">{error}</p>}<button className="btn btn-dark w-full" disabled={busy}>{busy ? 'A enviar…' : 'Enviar instruções'}</button></form></>}<Link href="/login" className="mt-6 block text-center text-sm text-ink/55 underline underline-offset-4">Voltar ao início de sessão</Link></section></main>;
}
