"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Activity, Building2, CreditCard, RefreshCw, Users, Wallet } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { Title } from "@/components/ui";
import { statusLabel } from "@/lib/status-label";

type Overview = {
  users: { total: number };
  organizations: { total: number; active: number; pending:number; trial: number; pastDue:number; expired:number };
  subscriptions: { active: number; trial: number; pending:number; pastDue:number; expired:number };
  payments: { confirmed:number; pending: number; failed:number; received: number; monthRevenue: number; recent:Array<{id:string;organizationId:string;organizationName?:string;amount:string;status:string;method:string;createdAt:string}> };
  recent: { organizations: Array<{ id: string; name: string; subscriptionStatus: string; createdAt: string }>; users: Array<{ id: string; name: string; email: string; createdAt: string }>; subscriptions:Array<{id:string;organizationId:string;organizationName?:string;status:string;createdAt:string}> };
  renewals: Array<{ id: string; name: string; subscriptionEndsAt?: string | null; trialEndsAt?: string | null; subscriptionStatus: string }>;
};
const n = (value: number) => new Intl.NumberFormat("pt-PT").format(value ?? 0);
const kz = (value: number) => `${new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 2 }).format(value ?? 0)} Kz`;
const date = (value?: string | Date | null) => {
  if (!value) return "—";
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : new Intl.DateTimeFormat("pt-PT", { dateStyle: "medium" }).format(parsed);
};

export default function AdminOverviewPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => { setLoading(true); setError(""); try { setData(await apiRequest<Overview>("/admin/business/overview")); } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível carregar a visão geral."); } finally { setLoading(false); } }, []);
  useEffect(() => { void load(); }, [load]);
  const metrics = data ? [
    { label: "Utilizadores", value: n(data.users.total), icon: Users, href: "/admin/users" },
    { label: "Organizações", value: n(data.organizations.total), icon: Building2, href: "/admin/organizations" },
    { label: "Organizações ativas", value: n(data.organizations.active), icon: Building2, href: "/admin/organizations?status=active" },
    { label: "Organizações em trial", value: n(data.organizations.trial), icon: Building2, href: "/admin/organizations?status=trial" },
    { label: "Organizações com pagamento pendente", value: n(data.organizations.pending), icon: Building2, href: "/admin/organizations?status=pending_payment" },
    { label: "Subscrições ativas", value: n(data.subscriptions.active), icon: CreditCard, href: "/admin/business/subscriptions?status=active" },
    { label: "Subscrições em trial", value: n(data.subscriptions.trial), icon: CreditCard, href: "/admin/business/subscriptions?status=trial" },
    { label: "Subscrições pendentes", value: n(data.subscriptions.pending), icon: CreditCard, href: "/admin/business/subscriptions?status=pending_payment" },
    { label: "Subscrições em atraso", value: n(data.subscriptions.pastDue), icon: CreditCard, href: "/admin/business/subscriptions?status=past_due" },
    { label: "Subscrições expiradas", value: n(data.subscriptions.expired), icon: CreditCard, href: "/admin/business/subscriptions?status=expired" },
    { label: "Pagamentos confirmados", value: n(data.payments.confirmed), icon: Wallet, href: "/admin/business/payments?status=confirmed" },
    { label: "Pagamentos de subscrição pendentes", value: n(data.payments.pending), icon: Wallet, href: "/admin/business/payments?status=pending_confirmation" },
    { label: "Pagamentos falhados", value: n(data.payments.failed), icon: Wallet, href: "/admin/business/payments?status=rejected" },
    { label: "Receita de subscrições", value: kz(data.payments.received), icon: Wallet, href: "/admin/business/payments?status=confirmed" },
    { label: "Receita de subscrições deste mês", value: kz(data.payments.monthRevenue), icon: Activity, href: "/admin/business/payments?period=month" },
  ] : [];
  const activity = [...(data?.recent.users.map(u => ({ id: `user-${u.id}`, title: `${u.name} criou uma conta`, detail: u.email, when: u.createdAt, href: "/admin/users" })) ?? []), ...(data?.recent.organizations.map(o => ({ id: `org-${o.id}`, title: `Organização ${o.name} registada`, detail: `Estado: ${statusLabel(o.subscriptionStatus)}`, when: o.createdAt, href: `/admin/organizations/${o.id}` })) ?? []), ...(data?.recent.subscriptions.map(s => ({ id: `sub-${s.id}`, title: `Subscrição de ${s.organizationName??s.organizationId}`, detail: `Estado: ${statusLabel(s.status)}`, when: s.createdAt, href: "/admin/business/subscriptions" })) ?? []), ...(data?.payments.recent.map(p => ({ id: `payment-${p.id}`, title: `Pagamento de ${p.organizationName??p.organizationId}`, detail: `${kz(Number(p.amount))} · ${statusLabel(p.status)}`, when: p.createdAt, href: "/admin/business/payments" })) ?? [])].sort((a, b) => +new Date(b.when) - +new Date(a.when)).slice(0, 8);
  return <div className="space-y-7">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><Title a="Visão geral da" b="Devoo" className="text-4xl"/><p className="mt-2 text-sm text-ink/55">Indicadores de utilizadores, organizações e subscrições.</p></div><button onClick={() => void load()} disabled={loading} className="btn btn-dark"><RefreshCw size={15} className={loading ? "animate-spin" : ""}/>Atualizar</button></header>
    {error && <p role="alert" className="rounded-xl bg-[#FCEBE8] p-3 text-sm text-late">{error}</p>}
    <section aria-label="Indicadores principais" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(({ label, value, icon: Icon, href }) => <Link href={href} key={label} className="card transition hover:border-ink/20"><div className="flex items-start justify-between gap-3"><span className="text-sm text-ink/55">{label}</span><Icon size={18} className="text-[#28765D]"/></div><p className="mt-4 text-2xl font-semibold">{loading && !data ? "—" : value}</p></Link>)}<p className="text-xs text-ink/45 sm:col-span-2 xl:col-span-4">A receita apresentada inclui apenas subscrições pagas à Devoo; exclui os valores cobrados pelas organizações aos seus membros.</p></section>
    <section className="grid gap-4 lg:grid-cols-2"><article className="card"><div className="flex items-center gap-2"><Activity size={17}/><h2 className="font-semibold">Atividade recente</h2></div><div className="mt-3 divide-y divide-ink/5">{activity.map(a => <Link href={a.href} key={a.id} className="flex items-start justify-between gap-3 py-3 text-sm"><span><b className="block font-medium">{a.title}</b><span className="text-xs text-ink/50">{a.detail}</span></span><time className="shrink-0 text-xs text-ink/45">{date(a.when)}</time></Link>)}{!activity.length && <p className="py-6 text-sm text-ink/45">Sem atividade recente.</p>}</div></article>
      <article className="card"><div className="flex items-center gap-2"><CreditCard size={17}/><h2 className="font-semibold">Organizações a renovar</h2></div><p className="mt-1 text-xs text-ink/50">Períodos de teste e subscrições de organizações com término nos próximos 30 dias.</p><div className="mt-3 divide-y divide-ink/5">{data?.renewals.map(o => <Link href={`/admin/organizations/${o.id}`} key={o.id} className="flex justify-between gap-3 py-3 text-sm"><span><b className="block font-medium">{o.name}</b><span className="text-xs text-ink/50">{statusLabel(o.subscriptionStatus)}</span></span><time className="text-xs text-ink/50">{date(o.subscriptionEndsAt ?? o.trialEndsAt)}</time></Link>)}{!data?.renewals.length && <p className="py-6 text-sm text-ink/45">Sem renovações próximas.</p>}</div></article></section>
  </div>;
}
