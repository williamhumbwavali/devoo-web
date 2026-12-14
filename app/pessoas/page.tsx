"use client";
import { useState } from "react";
import { Plus, Search, Building2, ArrowUpRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { initials, kz, remainingOf } from "@/lib/utils";
import { Empty, Title } from "@/components/ui";
import Link from "next/link";

export default function Pessoas() {
  const { people, debts, setUI,organizationDebts:organizations } = useStore(); const [q, setQ] = useState("");
  const list = people.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-8">
      {organizations.length>0&&<section className="space-y-4"><div><Title a="Obrigações de" b="organizações" className="text-3xl"/><p className="mt-2 text-sm text-ink/55">Cobranças registadas em seu nome; cada cobrança mantém um único registo financeiro.</p></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{organizations.map(o=><Link key={o.organization.id} href={`/pessoas/organizacoes/${o.organization.id}`} className="card transition hover:border-ink/20"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E8F0EA]"><Building2 size={18}/></span><span className="min-w-0 flex-1 truncate font-medium">{o.organization.name}</span><ArrowUpRight size={15} className="text-ink/40"/></div><div className="mt-4 grid grid-cols-2 gap-3 text-xs"><div><span className="text-ink/45">Em dívida</span><b className="mt-1 block text-sm">{kz(o.totalDue)}</b></div><div><span className="text-ink/45">Em atraso</span><b className="mt-1 block text-sm text-late">{kz(o.totalOverdue)}</b></div><div><span className="text-ink/45">Cobranças em aberto</span><b className="mt-1 block text-sm">{o.pending}</b></div><div><span className="text-ink/45">Pagas</span><b className="mt-1 block text-sm">{o.paid}</b></div><div><span className="text-ink/45">Próximo vencimento</span><b className="mt-1 block text-sm">{o.nextDue?new Intl.DateTimeFormat('pt-PT',{dateStyle:'medium'}).format(new Date(`${o.nextDue.slice(0,10)}T00:00:00`)):'—'}</b></div></div></Link>)}</div></section>}
      <div className="flex flex-wrap items-end justify-between gap-4"><Title a="Gestão de" b="pessoas" className="text-4xl" /><button className="btn btn-dark" onClick={() => setUI({ personForm: { open: true } })}><Plus size={16} />Nova pessoa</button></div>
      <div className="relative max-w-md"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" /><input className="input pl-10" placeholder="Pesquisar por nome" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => { const mine = debts.filter((d) => d.personId === p.id);
          const a = mine.filter((d) => d.type === "receber").reduce((s, d) => s + remainingOf(d), 0), b = mine.filter((d) => d.type === "pagar").reduce((s, d) => s + remainingOf(d), 0);
          return <button key={p.id} onClick={() => setUI({ personView: p.id })} className="card text-left transition hover:bg-white">
            <div className="mb-5 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-sun text-sm font-semibold">{initials(p.name)}</span><div><b className="font-medium">{p.name}</b><span className="block text-xs text-ink/50">{p.phone ?? "Sem contacto"} · {mine.length} {mine.length === 1 ? "dívida" : "dívidas"}</span></div></div>
            <div className="grid grid-cols-2 gap-3 text-sm"><div><div className="text-xs text-ink/45">Deve-me</div><b className="text-ok">{kz(a)}</b></div><div><div className="text-xs text-ink/45">Devo-lhe</div><b className="text-late">{kz(b)}</b></div></div>
          </button>; })}
      </div>
      {list.length === 0 && <Empty text="Nenhuma pessoa encontrada." />}
    </div>
  );
}
