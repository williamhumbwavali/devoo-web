"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { LayoutDashboard, Plus, ReceiptText, Users, Check, LogOut, ShieldCheck, CircleUserRound, Building2, CreditCard, Settings, WalletCards } from "lucide-react";
import { useStore } from "@/lib/store";
import { Title } from "./ui";
import Modals from "./Modals";
import { remainingOf } from "@/lib/utils";
import Brand from "./Brand";
import { apiRequest } from "@/lib/api";

const CLIENT_NAV = [{ href: "/", label: "Visão geral", icon: LayoutDashboard }, { href: "/dividas", label: "Dívidas", icon: ReceiptText }, { href: "/pessoas", label: "Pessoas", icon: Users }, { href: "/business", label: "Business", icon: Building2 }, { href: "/conta", label: "Conta", icon: CircleUserRound }];
const ADMIN_NAV = [
  { href: "/admin", label: "Visão geral", icon: LayoutDashboard, group: "Plataforma" },
  { href: "/admin/users", label: "Utilizadores", icon: Users, group: "Plataforma" },
  { href: "/admin/organizations", label: "Organizações", icon: Building2, group: "Plataforma" },
  { href: "/admin/business/plans", label: "Planos", icon: CreditCard, group: "Business" },
  { href: "/admin/business/subscriptions", label: "Subscrições", icon: ReceiptText, group: "Business" },
  { href: "/admin/business/payments", label: "Pagamentos", icon: WalletCards, group: "Business" },
  { href: "/admin/settings", label: "Configurações", icon: Settings, group: "Sistema" },
];
export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(); const router = useRouter();
  const { ready, user, toast, setUI, debts, people, logout,organizationDebts,managedOrganizationCount } = useStore();
  const orgId = path.match(/^\/business\/([^/]+)/)?.[1];
  const [orgBrand, setOrgBrand] = useState<{name:string;logoUrl?:string|null}|null>(null);
  const publicRoute = path === "/login" || path === "/registro" || path === "/verificar-email" || path === "/recuperar-palavra-passe" || path === "/redefinir-palavra-passe";
  const marketingRoute = path === "/apresentacao";
  const isAdminRoute = path.startsWith("/admin");

  useEffect(() => {
    if (!ready) return;
    if (publicRoute) { if (user) { const next = new URLSearchParams(window.location.search).get("next"); const target = next ? new URL(next, window.location.origin) : null; router.replace(target?.origin === window.location.origin ? `${target.pathname}${target.search}${target.hash}` : user.role === "admin" ? "/admin" : "/"); } return; }
    if (!user && !marketingRoute) router.replace(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    else if (user?.role === "admin" && !isAdminRoute && path !== "/conta") router.replace("/admin");
    else if (user?.role === "cliente" && isAdminRoute) router.replace("/");
  }, [ready, user, publicRoute, marketingRoute, isAdminRoute, path, router]);

  useEffect(()=>{if(!ready||user?.role!=='cliente'||managedOrganizationCount>0||organizationDebts.length===0||!path.startsWith('/business/')||path.startsWith('/business/convites'))return;const id=path.split('/')[2];const own=organizationDebts.find(item=>item.organization.id===id);router.replace(own?`/pessoas/organizacoes/${id}`:'/pessoas');},[ready,user,managedOrganizationCount,organizationDebts,path,router]);

  useEffect(() => { let live=true;setOrgBrand(null);if(orgId){void apiRequest<{name:string;logoUrl?:string|null}>(`/business/organizations/${orgId}`).then(v=>{if(live)setOrgBrand(v);}).catch(()=>undefined);}return()=>{live=false;}; },[orgId]);

  if (publicRoute || marketingRoute) return <>{children}</>;
  const canView = ready && user && (path === "/conta" || ((user.role === "admin") === isAdminRoute));
  if (!canView) return <main className="grid min-h-screen place-items-center text-sm text-ink/45">A carregar a sua conta…</main>;

  const clientNav=managedOrganizationCount>0||organizationDebts.length===0?CLIENT_NAV:CLIENT_NAV.filter(item=>item.href!=="/business");
  const nav = user.role === "admin" ? ADMIN_NAV : clientNav;
  const activeHref = nav.filter(({ href }) => path === href || (href !== "/" && path.startsWith(`${href}/`))).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const pend = debts.filter((d) => remainingOf(d) > 0).length;
  const account = <div className="flex items-center gap-3 border-t border-ink/10 pt-4">{user.avatarUrl ? <img src={user.avatarUrl} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" /> : <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sun text-sm font-semibold">{user.name?.slice(0, 1).toUpperCase() ?? "U"}</span>}<div className="min-w-0 flex-1"><b className="block truncate text-sm font-medium">{user.name}</b><span className="block truncate text-xs text-ink/45">{user.email}</span></div><button onClick={logout} className="btn-icon" title="Terminar sessão" aria-label="Terminar sessão"><LogOut size={16} /></button></div>;
  return (
    <div className="min-h-screen lg:pl-72">
      <aside className="fixed inset-y-0 left-0 hidden h-dvh w-72 flex-col overflow-y-auto overscroll-y-contain border-r border-[#E4E9E4] bg-[#EEF3EE] p-7 lg:flex devoo-sidebar-scroll">
        <Brand className="shrink-0" />
        {orgBrand&&<div className="mt-5 flex items-center gap-3 rounded-xl bg-white/70 p-3">{orgBrand.logoUrl?<img src={orgBrand.logoUrl} alt="" className="h-9 w-9 rounded-lg object-cover"/>:<span className="grid h-9 w-9 place-items-center rounded-lg bg-ink/[.06] text-sm font-semibold">{orgBrand.name.slice(0,1)}</span>}<div className="min-w-0"><span className="text-[10px] uppercase tracking-wider text-ink/40">Organização</span><span className="block truncate text-sm font-semibold">{orgBrand.name}</span></div></div>}
        <Title a={user.role === "admin" ? "Gestão da" : "O seu dinheiro,"} b={user.role === "admin" ? "plataforma." : "em ordem."} className="mt-12 text-[2.2rem]" />
        <nav aria-label="Navegação principal" className="mt-10 space-y-5">
          {user.role === "admin" ? ["Plataforma", "Business", "Sistema"].map(group => <section key={group}><h2 className="mb-1 px-4 text-xs font-medium text-ink/40">{group}</h2><div className="space-y-1">{ADMIN_NAV.filter(item => item.group === group).map(({ href, label, icon: I }) => { const on = activeHref === href; return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${on ? "bg-ink text-white" : "text-ink/70 hover:bg-white/60"}`}><I size={17} />{label}</Link>; })}</div></section>) : CLIENT_NAV.map(({ href, label, icon: I }) => { const on = activeHref === href; return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${on ? "bg-ink text-white" : "text-ink/70 hover:bg-white/60"}`}><I size={17} />{label}</Link>; })}
        </nav>
        {user.role === "cliente" && <div className="mt-auto rounded-2xl bg-white/80 p-4 text-sm"><div className="text-ink/50">{pend} dívidas em aberto</div><div className="text-ink/50">{people.length} pessoas registadas</div>
          <button onClick={() => setUI({ form: { open: true } })} className="btn btn-dark mt-4 w-full"><Plus size={16} />Nova dívida</button></div>}
        {user.role === "admin" && <div className="mt-auto" />}
        {account}
      </aside>
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-[#E4E9E4] bg-canvas/95 px-3 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2"><Brand className="!h-8" />{orgBrand?.logoUrl&&<img src={orgBrand.logoUrl} alt={`Logótipo de ${orgBrand.name}`} className="h-8 w-8 rounded-lg object-cover"/>}</div>
        <div className="flex items-center gap-2"><span className="max-w-40 truncate text-xs text-ink/60">{user.name}</span>{user.role === "cliente" && <button aria-label="Nova dívida" onClick={() => setUI({ form: { open: true } })} className="btn-icon bg-sun"><Plus size={16} /></button>}<button aria-label="Terminar sessão" onClick={logout} className="btn-icon"><LogOut size={16} /></button></div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-24 sm:px-8 lg:py-10">{children}</main>
      <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E9E4] bg-white/95 px-2 pt-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-18px_rgba(15,36,28,.3)] backdrop-blur lg:hidden">
        <div className={`mx-auto flex max-w-full items-stretch ${user.role === "admin" ? "justify-start overflow-x-auto" : "max-w-md justify-around"}`}>
          {nav.map(({ href, label, icon: I }) => { const on = activeHref === href; return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`flex min-w-[76px] flex-1 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium transition ${on ? "text-ink" : "text-ink/45 hover:text-ink/75"}`}><I size={19} strokeWidth={on ? 2.4 : 1.8} /><span className="max-w-full truncate">{label}</span></Link>; })}
        </div>
      </nav>
      {user.role === "cliente" && <Modals />}
      {toast && <div className="animate-pop fixed bottom-6 left-1/2 z-[60] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm text-white shadow-lg"><Check size={16} className="shrink-0 text-sun" />{toast}</div>}
    </div>
  );
}
