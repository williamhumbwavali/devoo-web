"use client";
import { useMemo, useState } from "react";
import { Eye, History, Pencil, Plus, Search, Trash2, Wallet, RotateCcw } from "lucide-react";
import { useStore } from "@/lib/store";
import { Status } from "@/lib/types";
import { fdate, kz, paidOf, remainingOf, statusOf, STATUS_LABEL } from "@/lib/utils";
import { Empty, Menu, Progress, StatusBadge, Title, TypeBadge, PromptDialog } from "@/components/ui";
import Link from "next/link";
import { statusLabel } from "@/lib/status-label";
import { apiRequest } from "@/lib/api";

export default function Dividas() {
  const { debts, people, setUI,organizationDebts,managedBusiness,refreshData,notify } = useStore();
  const [reactivateDebt,setReactivateDebt]=useState<string | null>(null); const [reactivateBusy,setReactivateBusy]=useState(false);
  const [history,setHistory]=useState<{id:string;action:string;details:Record<string,unknown>;createdAt:string;actorId:string;actor?:string}[]>([]);const[historyDebt,setHistoryDebt]=useState("");
  async function showHistory(id:string){setHistoryDebt(id);setHistory(await apiRequest<{id:string;action:string;details:Record<string,unknown>;createdAt:string;actorId:string;actor?:string}[]>(`/debts/${id}/history`));}
  async function reactivate(id:string,reason:string){if(!reason.trim())return;setReactivateBusy(true);try{await apiRequest(`/debts/${id}/reactivate`,{method:"POST",body:JSON.stringify({reason})});await refreshData();notify("Dívida reativada; operação registada no histórico");setReactivateDebt(null);}catch(e){notify(e instanceof Error?e.message:"Não foi possível reativar a dívida.");}finally{setReactivateBusy(false);}}
  const [q, setQ] = useState(""); const [type, setType] = useState("todos"); const [st, setSt] = useState("todos"); const [sort, setSort] = useState("data-desc");const[origin,setOrigin]=useState("todas");
  const rows = useMemo(() => {
    const name = (id: string) => people.find((p) => p.id === id)?.name ?? "";
    const r = debts.filter((d) => name(d.personId).toLowerCase().includes(q.trim().toLowerCase()) && (type === "todos" || d.type === type) && (st === "todos" || statusOf(d) === st));
    const by: Record<string, (a: typeof debts[0], b: typeof debts[0]) => number> = {
      "data-desc": (a, b) => b.createdAt.localeCompare(a.createdAt), "data-asc": (a, b) => a.createdAt.localeCompare(b.createdAt),
      "valor-desc": (a, b) => b.amount - a.amount, "valor-asc": (a, b) => a.amount - b.amount,
    };
    return r.sort(by[sort]).map((d) => ({ d, name: name(d.personId) }));
  }, [debts, people, q, type, st, sort]);
  const personalReceivable=debts.filter(d=>d.type==='receber').reduce((n,d)=>n+remainingOf(d),0);const personalPayable=debts.filter(d=>d.type==='pagar').reduce((n,d)=>n+remainingOf(d),0);const totalReceivable=personalReceivable+managedBusiness.totalReceivable;const totalPayable=personalPayable+organizationDebts.reduce((n,o)=>n+o.totalDue,0);const totalReceived=debts.filter(d=>d.type==='receber').reduce((n,d)=>n+paidOf(d),0)+managedBusiness.totalReceived;const totalPaid=debts.filter(d=>d.type==='pagar').reduce((n,d)=>n+paidOf(d),0)+organizationDebts.reduce((n,o)=>n+o.payments.filter(p=>p.status==='confirmed').reduce((s,p)=>s+Number(p.amount),0),0);const overdue=debts.filter(d=>statusOf(d)==='atraso').reduce((n,d)=>n+remainingOf(d),0)+organizationDebts.reduce((n,o)=>n+o.totalOverdue,0)+managedBusiness.totalOverdue;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><Title a="Gestão de" b="dívidas" className="text-4xl" /><button className="btn btn-dark" onClick={() => setUI({ form: { open: true } })}><Plus size={16} />Nova dívida</button></div>
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{[["Total a receber",totalReceivable],["Total a pagar",totalPayable],["Total recebido",totalReceived],["Total pago",totalPaid],["Em atraso",overdue]].map(([label,value])=><article key={label as string} className="card financial-metric-card !p-4"><p className="financial-metric-label">{label}</p><p className="financial-metric-value">{kz(value as number)}</p></article>)}</section>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" /><input className="input pl-10" placeholder="Pesquisar por nome" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="flex gap-1 rounded-xl border border-ink/10 bg-white p-1">{[["todos", "Todas"], ["receber", "A receber"], ["pagar", "A pagar"]].map(([v, l]) => <button key={v} onClick={() => setType(v)} className={`rounded-lg px-3 py-1.5 text-sm transition ${type === v ? "bg-ink text-white" : "text-ink/60 hover:bg-ink/5"}`}>{l}</button>)}</div><select className="input !w-auto" aria-label="Origem" value={origin} onChange={e=>setOrigin(e.target.value)}><option value="todas">Todas as origens</option><option value="pessoal">Pessoais</option><option value="organizacao">Organizações</option></select>
        <select className="input !w-auto" value={st} onChange={(e) => setSt(e.target.value)} aria-label="Estado"><option value="todos">Todos os estados</option>{(Object.keys(STATUS_LABEL) as Status[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
        <select className="input !w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar"><option value="data-desc">Mais recentes</option><option value="data-asc">Mais antigas</option><option value="valor-desc">Maior valor</option><option value="valor-asc">Menor valor</option></select>
      </div>
      <div hidden={origin==="organizacao"} className="card overflow-x-auto !p-0">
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
                { label: "Histórico de alterações", icon: <History size={15} />, onClick: () => void showHistory(d.id) },
                ...(d.cancelledAt ? [{ label: "Reativar dívida", icon: <RotateCcw size={15} />, onClick: () => setReactivateDebt(d.id) }] : remainingOf(d)>0 ? [{ label: "Cancelar dívida", icon: <Trash2 size={15} />, danger: true, onClick: () => setUI({ confirmDelete: d.id }) }] : []),
              ]} /></div></td>
            </tr>))}</tbody>
        </table>
        {rows.length === 0 && <Empty text="Nenhuma dívida encontrada. Ajuste os filtros ou registe uma nova dívida." />}
      </div>
      {historyDebt&&<section className="card"><div className="flex items-center justify-between"><h2 className="font-semibold">Histórico da dívida</h2><button className="btn btn-ghost" onClick={()=>setHistoryDebt("")}>Fechar</button></div><ol className="mt-3 space-y-3">{history.map(item=><li key={item.id} className="border-l-2 border-ink/10 pl-3 text-sm"><b>{statusLabel(item.action)}</b><span className="block text-xs text-ink/55">{item.actor??"Utilizador"} · {typeof item.details.reason==='string'?item.details.reason:"Alteração financeira"} · {new Intl.DateTimeFormat("pt-PT",{dateStyle:"medium",timeStyle:"short"}).format(new Date(item.createdAt))}</span></li>)}</ol>{!history.length&&<p className="mt-3 text-sm text-ink/50">Ainda não há alterações registadas.</p>}</section>}
      <PromptDialog open={!!reactivateDebt} onClose={()=>setReactivateDebt(null)} onConfirm={(reason)=>reactivate(reactivateDebt!,reason)} title="Reativar dívida" label="Motivo da reativação" placeholder="Explique por que deve voltar a estar ativa." confirmLabel="Reativar" busy={reactivateBusy} />
      {origin!=="pessoal"&&organizationDebts.some(o=>o.invoices.length>0)&&<section className="card"><div className="flex flex-wrap items-end justify-between gap-3"><div><Title a="Cobranças de" b="organizações" className="text-2xl"/><p className="mt-1 text-xs text-ink/50">Aparecem aqui como obrigações pessoais, mantendo o registo original da organização.</p></div></div><div className="mt-3 divide-y divide-ink/5">{organizationDebts.flatMap(o=>o.invoices.map(i=>({...i,organization:o.organization}))).filter(i=>(!q||`${i.title} ${i.organization.name}`.toLowerCase().includes(q.toLowerCase()))&&(type==='todos'||type==='pagar')&&(st==='todos'||({pending:'pendente',partially_paid:'parcial',paid:'paga',overdue:'atraso',cancelled:'cancelada'} as Record<string,string>)[i.status]===st)).map(i=><Link key={`${i.organization.id}-${i.id}`} href={`/pessoas/organizacoes/${i.organization.id}`} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm hover:bg-ink/[.02]"><span className="min-w-0 flex-1"><b className="block truncate">{i.title}</b><span className="block text-xs text-ink/50">{i.organization.name} · vencimento {fdate(i.dueOn)}</span></span><span className="text-right"><b>{kz(i.remainingAmount)}</b><span className={`block text-xs ${i.status==='overdue'?'text-late':'text-ink/50'}`}>{statusLabel(i.status)}</span></span></Link>)}</div></section>}
      {origin!=="pessoal"&&managedBusiness.organizations.length>0&&<section className="card"><div className="flex flex-wrap items-end justify-between gap-3"><div><Title a="A receber das" b="organizações geridas" className="text-2xl"/><p className="mt-1 text-xs text-ink/50">Cada linha representa a fatura original atribuída a um membro.</p></div></div><div className="mt-3 divide-y divide-ink/5">{managedBusiness.organizations.filter(i=>(!q||`${i.title} ${i.memberName} ${i.organizationName}`.toLowerCase().includes(q.toLowerCase()))&&(type==='todos'||type==='receber')&&(st==='todos'||({pending:'pendente',partially_paid:'parcial',paid:'paga',overdue:'atraso',cancelled:'cancelada'} as Record<string,string>)[i.status]===st)).map(i=><Link key={i.id} href={`/business/${i.organizationId}/cobrancas`} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm hover:bg-ink/[.02]"><span className="min-w-0 flex-1"><b className="block truncate">{i.title} · {i.memberName}</b><span className="block text-xs text-ink/50">{i.organizationName} · vencimento {fdate(i.dueOn)} · criada {fdate(i.createdAt.slice(0,10))}</span></span><span className="text-right"><b>{kz(i.remainingAmount)}</b><span className={`block text-xs ${i.status==='overdue'?'text-late':'text-ink/50'}`}>{statusLabel(i.status)}</span></span></Link>)}</div></section>}
    </div>
  );
}
