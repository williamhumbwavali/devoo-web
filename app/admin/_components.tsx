import { ReactNode } from "react";
import { Title } from "@/components/ui";
import { statusLabel } from "@/lib/status-label";

export function AdminHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) { return <header className="flex flex-wrap items-end justify-between gap-4"><div><Title a="Administração" b={title} className="text-4xl"/><p className="mt-2 text-sm text-ink/55">{description}</p></div>{action}</header>; }
export function AdminError({ children }: { children: ReactNode }) { return children ? <p role="alert" className="rounded-xl border border-[#E8C5BF] bg-[#FCEBE8] p-3 text-sm text-late">{children}</p> : null; }
export const adminDate = (value?: string | null) => value ? new Intl.DateTimeFormat("pt-PT", { dateStyle: "medium" }).format(new Date(value)) : "—";
export const adminMoney = (value?: string | number | null) => value == null ? "—" : `${new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 2 }).format(Number(value))} Kz`;
export const adminStatus = statusLabel;
