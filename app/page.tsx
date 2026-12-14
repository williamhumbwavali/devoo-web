"use client";
import { useMemo } from "react";
import { CalendarClock, Plus, Building2, ArrowUpRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { fdate, kz, paidOf, remainingOf, statusOf } from "@/lib/utils";
import { Empty, Progress, StatusBadge, Title, TypeBadge } from "@/components/ui";
import Link from "next/link";

export default function Dashboard() {
  const { debts, people, setUI,organizationDebts,managedBusiness } = useStore();
  const m = useMemo(() => {
    const open = debts.filter((d) => remainingOf(d) > 0);
    const sum = (a: typeof debts) => a.reduce((s, d) => s + remainingOf(d), 0);
    const receber = sum(open.filter((d) => d.type === "receber"))+managedBusiness.totalReceivable, pagar = sum(open.filter((d) => d.type === "pagar"))+organizationDebts.reduce((n,o)=>n+o.totalDue,0);
    const totalReceived=debts.filter(d=>d.type==='receber').reduce((n,d)=>n+paidOf(d),0)+managedBusiness.totalReceived;const totalPaid=debts.filter(d=>d.type==='pagar').reduce((n,d)=>n+paidOf(d),0)+organizationDebts.reduce((n,o)=>n+o.payments.filter(p=>p.status==='confirmed').reduce((s,p)=>s+Number(p.amount),0),0);
    const late = open.filter((d) => statusOf(d) === "atraso");
    const pend = open.filter((d) => statusOf(d) !== "atraso");
    const upcoming = open.filter((d) => d.dueDate).sort((a, b) => a.dueDate!.localeCompare(b.dueDate!)).slice(0, 5);
    const latest = [...debts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);
    const activity = [
      ...debts.flatMap((d) => d.payments.map((p) => ({ k: "p" + p.id, date: p.date, text: `${d.type === "receber" ? "Recebeu" : "Pagou"} ${kz(p.amount)}`, d }))),
      ...debts.map((d) => ({ k: "c" + d.id, date: d.createdAt, text: `Dívida registada · ${kz(d.amount)}`, d })),
    ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    const byPerson = people.map((p) => ({ p, v: sum(open.filter((d) => d.personId === p.id)) })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 4);
    const orgOverdue=organizationDebts.reduce((n,o)=>n+o.invoices.filter(i=>i.status==='overdue').length,0);const orgPending=organizationDebts.reduce((n,o)=>n+o.invoices.filter(i=>['pending','partially_paid'].includes(i.status)).length,0);const orgPaid=organizationDebts.reduce((n,o)=>n+o.paid,0);const orgPendingAmount=organizationDebts.reduce((n,o)=>n+o.totalPending,0);
    return { receber, pagar,totalReceived,totalPaid, late, pend, upcoming, latest, activity, byPerson, paid: debts.filter((d) => statusOf(d)==='paga').length+orgPaid,lateCount:late.length+orgOverdue,pendingCount:pend.length+orgPending,pendingAmount:sum(pend)+orgPendingAmount, sum };
  }, [debts, people,organizationDebts,managedBusiness]);
  const name = (id: string) => people.find((p) => p.id === id)?.name ?? "—";
  const maxUp = Math.max(1, ...m.upcoming.map(remainingOf));
  const maxP = Math.max(1, ...m.byPerson.map((x) => x.v));
  const net = m.receber - m.pagar;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-3">
          {[["Total", "a receber", m.receber, "text-ink"], ["Total", "a pagar", m.pagar, "text-ink"], ["Saldo", "líquido", net, net < 0 ? "text-late" : "text-ink"]].map(([a, b, v, c]) => (
            <div key={b as string}><Title a={a as string} b={b as string} className="text-sm" /><div className={`mt-2 text-3xl font-semibold tracking-tight sm:text-4xl ${c}`}>{kz(v as number)}</div></div>
          ))}
        </div>
        <button onClick={() => setUI({ form: { open: true } })} className="btn btn-dark"><Plus size={16} />Nova dívida</button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {[['Total recebido',kz(m.totalReceived),''],['Total pago',kz(m.totalPaid),''],["Dívidas pendentes", m.pendingCount, kz(m.pendingAmount)], ["Em atraso", m.lateCount, kz(m.sum(m.late)+organizationDebts.reduce((n,o)=>n+o.totalOverdue,0)+managedBusiness.totalOverdue)], ["Liquidadas", m.paid, "registos totalmente pagos"]].map(([t, n, s]) => (
          <div key={t as string} className="card flex items-center justify-between"><div><div className="text-sm text-ink/55">{t}</div><div className="mt-1 text-xs text-ink/40">{s}</div></div><div className={`text-4xl font-semibold ${t === "Em atraso" && (n as number) > 0 ? "text-late" : ""}`}>{n}</div></div>
        ))}
      </div>

      {organizationDebts.length>0&&<section className="space-y-3"><div className="flex items-end justify-between gap-3"><Title a="Cobranças de" b="organizações" className="text-2xl"/><Link href="/pessoas" className="text-xs underline underline-offset-4">Ver histórico</Link></div><div className="grid gap-3 sm:grid-cols-2">{organizationDebts.map(o=><Link key={o.organization.id} href={`/pessoas/organizacoes/${o.organization.id}`} className="card flex items-center gap-3 transition hover:border-ink/20"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E8F0EA]"><Building2 size={18}/></span><span className="min-w-0 flex-1"><b className="block truncate">{o.organization.name}</b><span className="text-xs text-ink/50">{o.pending} cobranças em aberto · {kz(o.totalDue)} por pagar</span></span><ArrowUpRight size={15} className="text-ink/40"/></Link>)}</div></section>}

      <div className="grid gap-4 lg:grid-cols-5">
        <section className="rounded-3xl bg-sun p-6 lg:col-span-2">
          <div className="flex items-start justify-between"><Title a="Próximos" b="vencimentos" className="text-2xl" /><CalendarClock size={18} /></div>
          {m.upcoming.length === 0 ? <Empty text="Nenhum vencimento em aberto." /> : <>
            <div className="my-5 flex h-28 items-end justify-between px-2">
              {m.upcoming.map((d) => <div key={d.id} className="flex h-full flex-col items-center justify-end"><div className="relative w-px bg-late" style={{ height: `${25 + (remainingOf(d) / maxUp) * 75}%` }}><span className="absolute -top-1 -left-[3px] h-[7px] w-[7px] rounded-full bg-late" /></div></div>)}
            </div>
            <ul className="space-y-1">{m.upcoming.map((d) => <li key={d.id}><button onClick={() => setUI({ detail: d.id })} className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm hover:bg-ink/5"><span><b className="font-medium">{name(d.personId)}</b><span className={`block text-xs ${statusOf(d) === "atraso" ? "font-medium text-late" : "text-ink/55"}`}>{statusOf(d) === "atraso" ? "Em atraso desde " : "Vence "}{fdate(d.dueDate)}</span></span><span className="font-medium">{kz(remainingOf(d))}</span></button></li>)}</ul></>}
        </section>

        <section className="rounded-3xl border border-[#E2E9E3] bg-[#E8F0EA] p-6 lg:col-span-3">
          <Title a="Maiores valores" b="em dívida" className="text-2xl" />
          {m.byPerson.length === 0 ? <Empty text="Sem valores em aberto." /> : <ul className="mt-5 space-y-4">{m.byPerson.map(({ p, v }) => (
            <li key={p.id}><button onClick={() => setUI({ personView: p.id })} className="block w-full text-left"><div className="mb-1.5 flex justify-between text-sm"><span className="font-medium">{p.name}</span><span>{kz(v)}</span></div><div className="h-px w-full bg-ink/15"><div className="h-px bg-ink" style={{ width: `${(v / maxP) * 100}%`, height: 2 }} /></div></button></li>))}</ul>}
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card"><Title a="Últimas" b="dívidas registadas" className="mb-3 text-xl" />
          <ul className="divide-y divide-ink/5">{m.latest.map((d) => <li key={d.id}><button onClick={() => setUI({ detail: d.id })} className="flex w-full items-center justify-between gap-3 py-3 text-left text-sm"><span><b className="font-medium">{name(d.personId)}</b><span className="block text-xs text-ink/50">{d.description}</span></span><span className="text-right"><TypeBadge t={d.type} /><span className="block font-medium">{kz(d.amount)}</span></span></button></li>)}</ul></section>
        <section className="card"><Title a="Atividade" b="financeira recente" className="mb-3 text-xl" />
          <ul className="divide-y divide-ink/5">{m.activity.map((a) => <li key={a.k} className="flex items-center justify-between py-3 text-sm"><span><b className="font-medium">{name(a.d.personId)}</b><span className="block text-xs text-ink/50">{a.text}</span></span><span className="text-xs text-ink/45">{fdate(a.date)}</span></li>)}</ul></section>
      </div>
    </div>
  );
}
