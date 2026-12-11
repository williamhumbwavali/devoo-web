"use client";
import { useCallback, useEffect, useState } from "react";
import { Activity, CreditCard, RefreshCw, Users, UserRound, Wallet } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { Title } from "@/components/ui";

interface Overview { totalUsers: number; clients: number; admins: number; totalPeople: number; totalDebts: number; totalPayments: number }
interface AdminUser { id: string; name: string; email: string; role: "cliente" | "admin"; createdAt: string }
interface UsersPage { items: AdminUser[]; total: number; page: number; limit: number; pages: number }
const count = (value?: number) => new Intl.NumberFormat("pt-PT").format(value ?? 0);
const date = (value: string) => new Intl.DateTimeFormat("pt-PT", { dateStyle: "medium" }).format(new Date(value));

export default function AdminPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [users, setUsers] = useState<UsersPage | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [stats, accounts] = await Promise.all([
        apiRequest<Overview>("/admin/overview"),
        apiRequest<UsersPage>(`/admin/users?page=${page}&limit=10`),
      ]);
      setOverview(stats); setUsers(accounts);
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível carregar os dados da plataforma."); }
    finally { setLoading(false); }
  }, [page]);
  useEffect(() => { void load(); }, [load]);

  const metrics = [
    { label: "Contas na plataforma", value: overview?.totalUsers, icon: Users, detail: `${count(overview?.clients)} clientes · ${count(overview?.admins)} admins` },
    { label: "Clientes", value: overview?.clients, icon: UserRound, detail: "Contas registadas como cliente" },
    { label: "Pessoas registadas", value: overview?.totalPeople, icon: Users, detail: "Contactos nas contas dos clientes" },
    { label: "Dívidas", value: overview?.totalDebts, icon: Wallet, detail: "Registos criados na plataforma" },
    { label: "Pagamentos", value: overview?.totalPayments, icon: CreditCard, detail: "Movimentos registados" },
    { label: "Administradores", value: overview?.admins, icon: Activity, detail: "Contas com acesso administrativo" },
  ];

  return <div className="space-y-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><Title a="Painel da" b="plataforma" className="text-4xl" /><p className="mt-2 text-sm text-ink/50">Visão geral das contas e da utilização do Devoo.</p></div><button onClick={() => void load()} disabled={loading} className="btn btn-dark"><RefreshCw size={15} className={loading ? "animate-spin" : ""} />Atualizar</button></div>
    {error && <div role="alert" className="rounded-xl border border-[#E8C5BF] bg-[#FCEBE8] px-4 py-3 text-sm text-[#8F372D]">{error}</div>}
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map(({ label, value, icon: Icon, detail }) => <article key={label} className="card"><div className="flex items-start justify-between"><div className="text-sm text-ink/55">{label}</div><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F0EA]"><Icon size={17} /></span></div><div className="mt-4 text-3xl font-semibold tracking-tight">{loading && !overview ? "—" : count(value)}</div><p className="mt-1 text-xs text-ink/45">{detail}</p></article>)}
    </section>
    <section className="card !p-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/5 px-5 py-4"><div><h2 className="font-semibold">Contas registadas</h2><p className="mt-0.5 text-xs text-ink/45">Nome, email, papel e data de criação.</p></div><span className="rounded-full bg-ink/5 px-3 py-1 text-xs text-ink/60">{count(users?.total)} contas</span></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead><tr className="border-b border-ink/5 text-xs text-ink/45">{["Utilizador", "Email", "Papel", "Criada em"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead><tbody>
        {users?.items.map((account) => <tr key={account.id} className="border-b border-ink/5 last:border-0"><td className="px-5 py-4 font-medium">{account.name}</td><td className="px-5 py-4 text-ink/65">{account.email}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs ${account.role === "admin" ? "bg-sun text-ink" : "bg-[#E8F0EA] text-[#28765D]"}`}>{account.role}</span></td><td className="px-5 py-4 text-ink/55">{date(account.createdAt)}</td></tr>)}
      </tbody></table></div>
      {!loading && users?.items.length === 0 && <p className="px-5 py-10 text-center text-sm text-ink/45">Ainda não há contas para mostrar.</p>}
      <div className="flex items-center justify-between border-t border-ink/5 px-5 py-3 text-xs text-ink/55"><span>Página {users?.page ?? page} de {Math.max(1, users?.pages ?? 1)}</span><div className="flex gap-2"><button className="btn btn-ghost !px-3 !py-1.5" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>Anterior</button><button className="btn btn-ghost !px-3 !py-1.5" disabled={loading || page >= (users?.pages ?? 1)} onClick={() => setPage((p) => p + 1)}>Seguinte</button></div></div>
    </section>
  </div>;
}
