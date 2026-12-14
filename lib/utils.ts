import { Debt, Status } from "./types";
export const kz = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
export const iso = (d: Date) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 6e4); return z.toISOString().slice(0, 10); };
export const today = () => iso(new Date());
export const addDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
export const fdate = (s?: string) => (s ? s.split("-").reverse().join("/") : "—");
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const paidOf = (d: Debt) => d.payments.reduce((s, p) => s + p.amount, 0);
export const remainingOf = (d: Debt) => d.cancelledAt ? 0 : Math.max(0, d.amount - paidOf(d));
export function statusOf(d: Debt): Status {
  if(d.cancelledAt)return "cancelada";
  const rem = remainingOf(d);
  if (rem <= 0) return "paga";
  if (d.dueDate && d.dueDate < today()) return "atraso";
  return paidOf(d) > 0 ? "parcial" : "pendente";
}
export const STATUS_LABEL: Record<Status, string> = { pendente: "Pendente", parcial: "Parcialmente paga", paga: "Paga", atraso: "Em atraso", cancelada:"Cancelada" };
export const STATUS_STYLE: Record<Status, string> = {
  pendente: "bg-ink/5 text-ink/70", parcial: "bg-sun text-ink", paga: "bg-ok/10 text-ok", atraso: "bg-late/10 text-late", cancelada:"bg-ink/5 text-ink/45",
};
export const initials = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((s) => s[0]).join("").toUpperCase();
