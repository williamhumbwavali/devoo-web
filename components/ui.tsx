"use client";
import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, MoreHorizontal } from "lucide-react";
import { Status } from "@/lib/types";
import { STATUS_LABEL, STATUS_STYLE } from "@/lib/utils";

export function Title({ a, b, className = "" }: { a: string; b?: string; className?: string }) {
  return <h2 className={`font-semibold leading-[1.05] tracking-tight ${className}`}>{a}{b && <span className="block text-ink/35">{b}</span>}</h2>;
}
export function Modal({ open, onClose, a, b, children, wide }: { open: boolean; onClose: () => void; a: string; b?: string; children: ReactNode; wide?: boolean }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => { if (!open) return; previousFocus.current = document.activeElement as HTMLElement; const focusable = dialogRef.current?.querySelector<HTMLElement>("button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"); (focusable ?? dialogRef.current)?.focus(); return () => { previousFocus.current?.focus?.(); }; }, [open]);
  useEffect(() => { if (!open) return; const h = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); onClose(); } if (e.key === "Tab") { const nodes = [...(dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex='-1'])") ?? [])]; if (!nodes.length) { e.preventDefault(); return; } const first = nodes[0], last = nodes[nodes.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#14251f]/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-4" onMouseDown={onClose}>
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="devoo-dialog-title" className={`animate-pop scrollbar-hidden relative w-full ${wide ? "max-w-2xl" : "max-w-lg"} max-h-[92vh] min-w-0 overflow-y-auto rounded-t-3xl border border-white bg-white p-6 shadow-[0_24px_80px_-24px_rgba(15,36,28,.34)] sm:rounded-3xl sm:p-8`} onMouseDown={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Fechar" className="btn-icon absolute right-5 top-5 z-10"><X size={16} /></button>
        <div id="devoo-dialog-title"><Title a={a} b={b} className="mb-6 pr-12 text-3xl break-words" /></div>
        {children}
      </div>
    </div>
  );
}
export function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = "Confirmar", busy = false, error, confirmDisabled = false }: { open: boolean; onClose: () => void; onConfirm: () => void | Promise<void>; title: string; description: ReactNode; confirmLabel?: string; busy?: boolean; error?: string; confirmDisabled?: boolean }) {
  return <Modal open={open} onClose={busy ? () => {} : onClose} a={title}><div className="mb-6 break-words text-sm leading-6 text-ink/70">{description}</div>{error&&<p role="alert" className="mb-4 rounded-xl bg-[#FCEBE8] px-3 py-2 text-sm text-late">{error}</p>}<div className="flex flex-wrap justify-end gap-2"><button className="btn btn-ghost" onClick={onClose} disabled={busy}>Cancelar</button><button className="btn bg-late text-white hover:brightness-95" onClick={() => void onConfirm()} disabled={busy||confirmDisabled}>{busy ? "A processar…" : confirmLabel}</button></div></Modal>;
}
export function PromptDialog({ open, onClose, onConfirm, title, label, initialValue = "", placeholder, confirmLabel = "Guardar", busy = false }: { open: boolean; onClose: () => void; onConfirm: (value: string) => void | Promise<void>; title: string; label: string; initialValue?: string; placeholder?: string; confirmLabel?: string; busy?: boolean }) {
  const [value, setValue] = useState(initialValue);
  useEffect(() => { if (open) setValue(initialValue); }, [open, initialValue]);
  return <Modal open={open} onClose={busy?()=>{}:onClose} a={title}><label className="label">{label}<textarea autoFocus className="input min-h-[90px] resize-y" value={value} onChange={e => setValue(e.target.value)} placeholder={placeholder} /></label><div className="mt-5 flex flex-wrap justify-end gap-2"><button className="btn btn-ghost" onClick={onClose} disabled={busy}>Cancelar</button><button className="btn btn-dark" onClick={() => void onConfirm(value)} disabled={busy || !value.trim()}>{busy ? "A processar…" : confirmLabel}</button></div></Modal>;
}
export function StatusBadge({ s }: { s: Status }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[s]}`}>{STATUS_LABEL[s]}</span>;
}
export function TypeBadge({ t }: { t: "receber" | "pagar" }) {
  return <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${t === "receber" ? "text-ok" : "text-late"}`}><span className={`h-1.5 w-1.5 rounded-full ${t === "receber" ? "bg-ok" : "bg-late"}`} />{t === "receber" ? "A receber" : "A pagar"}</span>;
}
export function Progress({ pct, className = "" }: { pct: number; className?: string }) {
  return <div className={`h-1.5 w-full rounded-full bg-ink/10 ${className}`}><div className="h-full rounded-full bg-ink transition-all duration-500" style={{ width: `${Math.min(100, pct)}%` }} /></div>;
}
export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <div><label className="label">{label}</label>{children}{error && <p className="mt-1 text-xs text-late">{error}</p>}</div>;
}
export function Menu({ items }: { items: { label: string; icon: ReactNode; onClick: () => void; danger?: boolean }[] }) {
  const [o, setO] = useState(false); const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const r = useRef<HTMLDivElement>(null); const b = useRef<HTMLButtonElement>(null); const m = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!o || !b.current || !m.current) return;
    const rect = b.current.getBoundingClientRect(); const menu = m.current.getBoundingClientRect();
    const top = rect.bottom + menu.height <= window.innerHeight - 8 ? rect.bottom + 4 : Math.max(8, rect.top - menu.height - 4);
    setPos({ top, left: Math.max(8, Math.min(rect.right - menu.width, window.innerWidth - menu.width - 8)) });
  }, [o, items.length]);
  useEffect(() => {
    if (!o) return;
    const outside = (e: MouseEvent) => { if (!r.current?.contains(e.target as Node) && !m.current?.contains(e.target as Node)) setO(false); };
    const reposition = () => setO(false);
    document.addEventListener("mousedown", outside); window.addEventListener("scroll", reposition, true); window.addEventListener("resize", reposition);
    return () => { document.removeEventListener("mousedown", outside); window.removeEventListener("scroll", reposition, true); window.removeEventListener("resize", reposition); };
  }, [o]);
  return (
    <div ref={r} className="relative">
      <button ref={b} className="btn-icon" aria-label="Ações" aria-expanded={o} onClick={() => setO(!o)}><MoreHorizontal size={16} /></button>
      {o && typeof document !== "undefined" && createPortal(<div ref={m} className="animate-pop fixed z-[100] w-48 rounded-xl border border-ink/10 bg-white p-1 shadow-lg" style={{ top: pos?.top ?? -1000, left: pos?.left ?? -1000 }}>
        {items.map((i) => <button key={i.label} onClick={() => { setO(false); i.onClick(); }} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-ink/5 ${i.danger ? "text-late" : ""}`}>{i.icon}{i.label}</button>)}
      </div>, document.body)}
    </div>
  );
}
export function Empty({ text }: { text: string }) { return <p className="py-8 text-center text-sm text-ink/40">{text}</p>; }
