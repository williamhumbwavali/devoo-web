"use client";
import { useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2, Wallet } from "lucide-react";
import { useStore } from "@/lib/store";
import { Status } from "@/lib/types";
import { fdate, kz, paidOf, remainingOf, statusOf, STATUS_LABEL } from "@/lib/utils";
import { Empty, Menu, Progress, StatusBadge, Title, TypeBadge } from "@/components/ui";

export default function Dividas() {
  const { debts, people, setUI } = useStore();
  const [q, setQ] = useState(""); const [type, setType] = useState("todos"); const [st, setSt] = useState("todos"); const [sort, setSort] = useState("data-desc");
  const rows = useMemo(() => {
    const name = (id: string) => people.find((p) => p.id === id)?.name ?? "";
    const r = debts.filter((d) => name(d.personId).toLowerCase().includes(q.trim().toLowerCase()) && (type === "todos" || d.type === type) && (st === "todos" || statusOf(d) === st));
    const by: Record<string, (a: typeof debts[0], b: typeof debts[0]) => number> = {
      "data-desc": (a, b) => b.createdAt.localeCompare(a.createdAt), "data-asc": (a, b) => a.createdAt.localeCompare(b.createdAt),
      "valor-desc": (a, b) => b.amount - a.amount, "valor-asc": (a, b) => a.amount - b.amount,
    };
    return r.sort(by[sort]).map((d) => ({ d, name: name(d.personId) }));
  }, [debts, people, q, type, st, sort]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><Title a="Gestão de" b="dívidas" className="text-4xl" /><button className="btn btn-dark" onClick={() => setUI({ form: { open: true } })}><Plus size={16} />Nova dívida</button></div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" /><input className="input pl-10" placeholder="Pesquisar por nome" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="flex gap-1 rounded-xl border border-ink/10 bg-white p-1">{[["todos", "Todas"], ["receber", "A receber"], ["pagar", "A pagar"]].map(([v, l]) => <button key={v} onClick={() => setType(v)} className={`rounded-lg px-3 py-1.5 text-sm transition ${type === v ? "bg-ink text-white" : "text-ink/60 hover:bg-ink/5"}`}>{l}</button>)}</div>
        <select className="input !w-auto" value={st} onChange={(e) => setSt(e.target.value)} aria-label="Estado"><option value="todos">Todos os estados</option>{(Object.keys(STATUS_LABEL) as Status[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
        <select className="input !w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar"><option value="data-desc">Mais recentes</option><option value="data-asc">Mais antigas</option><option value="valor-desc">Maior valor</option><option value="valor-asc">Menor valor</option></select>
      </div>
      <div className="card overflow-x-auto !p-0">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead><tr className="border-b border-ink/5 text-xs text-ink/45">{["Pessoa", "Tipo", "Original", "Pago", "Restante", "Estado", ""].map((h) => <th key={h} className="px-5 py-3.5 font-medium">{h}</th>)}</tr></thead>
          <tbody>{rows.map(({ d, name }) => (
            <tr key={d.id} className="border-b border-ink/5 last:border-0 hover:bg-white/60">
              <td className="px-5 py-4"><button onClick={() => setUI({ detail: d.id })} className="text-left"><b className="font-medium">{name}</b><span className="block max-w-[220px] truncate text-xs text-ink/50">{d.description}</span></button></td>
              <td className="px-5 py-4"><TypeBadge t={d.type} /></td>
              <td className="px-5 py-4">{kz(d.amount)}</td>
              <td className="px-5 py-4"><div className="w-28"><div className="mb-1.5">{kz(paidOf(d))}</div><Progress pct={(paidOf(d) / d.amount) * 100} /></div></td>
              <td className="px-5 py-4 font-semibold">{kz(remainingOf(d))}<span className="block text-xs font-normal text-ink/45">{d.dueDate ? `Vence ${fdate(d.dueDate)}` : "Sem vencimento"}</span></td>
              <td className="px-5 py-4"><StatusBadge s={statusOf(d)} /></td>
              <td className="px-5 py-4"><div className="flex justify-end"><Menu items={[
                { label: "Ver detalhes", icon: <Eye size={15} />, onClick: () => setUI({ detail: d.id }) },
                ...(remainingOf(d) > 0 ? [{ label: "Registar pagamento", icon: <Wallet size={15} />, onClick: () => setUI({ payFor: d.id }) }] : []),
                { label: "Editar", icon: <Pencil size={15} />, onClick: () => setUI({ form: { open: true, debtId: d.id } }) },
                { label: "Eliminar", icon: <Trash2 size={15} />, danger: true, onClick: () => setUI({ confirmDelete: d.id }) },
              ]} /></div></td>
            </tr>))}</tbody>
        </table>
        {rows.length === 0 && <Empty text="Nenhuma dívida encontrada. Ajuste os filtros ou registe uma nova dívida." />}
      </div>
    </div>
  );
}
