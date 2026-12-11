"use client";
import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { initials, kz, remainingOf } from "@/lib/utils";
import { Empty, Title } from "@/components/ui";

export default function Pessoas() {
  const { people, debts, setUI } = useStore(); const [q, setQ] = useState("");
  const list = people.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-6">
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
