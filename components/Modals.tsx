"use client";
import { FormEvent, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { DebtInput, DebtType } from "@/lib/types";
import { fdate, kz, paidOf, remainingOf, statusOf, today } from "@/lib/utils";
import { Field, Modal, Progress, StatusBadge, TypeBadge, Empty } from "./ui";

type Errs = Record<string, string>;

function DebtForm() {
  const { ui, setUI, debts, people, saveDebt } = useStore();
  const editing = debts.find((d) => d.id === ui.form.debtId);
  const [f, setF] = useState({ type: "receber" as DebtType, name: "", phone: "", email: "", amount: "", description: "", createdAt: today(), dueDate: "", collateral: "", notes: "" });
  const [e, setE] = useState<Errs>({});
  const close = () => setUI({ form: { open: false } });
  useEffect(() => {
    if (!ui.form.open) return; setE({});
    if (editing) { const p = people.find((x) => x.id === editing.personId); setF({ type: editing.type, name: p?.name ?? "", phone: p?.phone ?? "", email: p?.email ?? "", amount: String(editing.amount), description: editing.description, createdAt: editing.createdAt, dueDate: editing.dueDate ?? "", collateral: editing.collateral ?? "", notes: editing.notes ?? "" }); }
    else setF({ type: "receber", name: ui.form.personName ?? "", phone: "", email: "", amount: "", description: "", createdAt: today(), dueDate: "", collateral: "", notes: "" });
  }, [ui.form.open, ui.form.debtId]); // eslint-disable-line
  const set = (k: keyof typeof f) => (ev: { target: { value: string } }) => setF({ ...f, [k]: ev.target.value });
  const submit = async (ev: FormEvent) => {
    ev.preventDefault(); const er: Errs = {}; const amt = Number(f.amount);
    if (!f.name.trim()) er.name = "Indique o nome da pessoa.";
    if (!amt || amt <= 0) er.amount = "Indique um valor maior que zero.";
    else if (editing && amt < paidOf(editing)) er.amount = `O valor não pode ser inferior ao já pago (${kz(paidOf(editing))}).`;
    if (!f.description.trim()) er.description = "Indique o motivo da dívida.";
    if (!f.createdAt) er.createdAt = "Indique a data.";
    if (f.dueDate && f.dueDate < f.createdAt) er.dueDate = "O vencimento não pode ser anterior à criação.";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Email inválido.";
    setE(er); if (Object.keys(er).length) return;
    const input: DebtInput = { type: f.type, personName: f.name, phone: f.phone, email: f.email, amount: amt, description: f.description, createdAt: f.createdAt, dueDate: f.dueDate, collateral: f.collateral, notes: f.notes };
    if (await saveDebt(input, editing?.id)) close();
  };
  return (
    <Modal open={ui.form.open} onClose={close} a={editing ? "Editar" : "Nova"} b={editing ? "dívida" : "dívida"} wide>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-white p-1 border border-ink/10">
          {(["receber", "pagar"] as DebtType[]).map((t) => <button type="button" key={t} onClick={() => setF({ ...f, type: t })} className={`rounded-lg py-2 text-sm font-medium transition ${f.type === t ? "bg-ink text-white" : "text-ink/60 hover:bg-ink/5"}`}>{t === "receber" ? "Tenho a receber" : "Tenho a pagar"}</button>)}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nome da pessoa *" error={e.name}><input className="input" list="pessoas" value={f.name} onChange={set("name")} placeholder="Ex.: Joaquim Manuel" /><datalist id="pessoas">{people.map((p) => <option key={p.id} value={p.name} />)}</datalist></Field>
          <Field label="Valor (Kz) *" error={e.amount}><input className="input" type="number" min="0" value={f.amount} onChange={set("amount")} placeholder="150000" /></Field>
          <Field label="Telefone"><input className="input" value={f.phone} onChange={set("phone")} placeholder="Opcional" /></Field>
          <Field label="Email" error={e.email}><input className="input" value={f.email} onChange={set("email")} placeholder="Opcional" /></Field>
        </div>
        <Field label="Motivo da dívida *" error={e.description}><input className="input" value={f.description} onChange={set("description")} placeholder="Ex.: Empréstimo para renda" /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Data de criação *" error={e.createdAt}><input className="input" type="date" value={f.createdAt} onChange={set("createdAt")} /></Field>
          <Field label="Data prevista de pagamento" error={e.dueDate}><input className="input" type="date" value={f.dueDate} onChange={set("dueDate")} /></Field>
        </div>
        <Field label="Garantia"><input className="input" value={f.collateral} onChange={set("collateral")} placeholder="Dinheiro, objeto, documento… (opcional)" /></Field>
        <Field label="Observações"><textarea className="input min-h-[72px]" value={f.notes} onChange={set("notes")} placeholder="Opcional" /></Field>
        <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={close} className="btn btn-ghost">Cancelar</button><button className="btn btn-dark">{editing ? "Guardar alterações" : "Registar dívida"}</button></div>
      </form>
    </Modal>
  );
}

function PaymentForm() {
  const { ui, setUI, debts, people, addPayment } = useStore();
  const debt = debts.find((d) => d.id === ui.payFor);
  const [amount, setAmount] = useState(""); const [date, setDate] = useState(today()); const [desc, setDesc] = useState(""); const [err, setErr] = useState<Errs>({});
  useEffect(() => { setAmount(""); setDate(today()); setDesc(""); setErr({}); }, [ui.payFor]);
  const close = () => setUI({ payFor: undefined });
  if (!debt) return null;
  const rem = remainingOf(debt); const person = people.find((p) => p.id === debt.personId);
  const submit = async (ev: FormEvent) => {
    ev.preventDefault(); const er: Errs = {}; const a = Number(amount);
    if (!a || a <= 0) er.amount = "Indique um valor maior que zero."; else if (a > rem) er.amount = `Máximo permitido: ${kz(rem)}.`;
    if (!date) er.date = "Indique a data."; setErr(er); if (Object.keys(er).length) return;
    if (await addPayment(debt.id, { amount: a, date, description: desc })) close();
  };
  return (
    <Modal open onClose={close} a="Registar" b="pagamento">
      <p className="mb-4 text-sm text-ink/60">{person?.name} · {debt.description}</p>
      <div className="mb-5 rounded-xl bg-white p-4"><div className="mb-2 flex justify-between text-sm"><span className="text-ink/50">Em dívida</span><b>{kz(rem)}</b></div><Progress pct={(paidOf(debt) / debt.amount) * 100} /></div>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Valor pago (Kz) *" error={err.amount}><input className="input" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus /></Field>
          <Field label="Data do pagamento *" error={err.date}><input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        </div>
        <button type="button" className="text-xs underline text-ink/60" onClick={() => setAmount(String(rem))}>Liquidar valor total</button>
        <Field label="Descrição"><input className="input" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Opcional" /></Field>
        <div className="flex justify-end gap-2"><button type="button" onClick={close} className="btn btn-ghost">Cancelar</button><button className="btn btn-dark">Registar pagamento</button></div>
      </form>
    </Modal>
  );
}

function DebtDetail() {
  const { ui, setUI, debts, people } = useStore();
  const d = debts.find((x) => x.id === ui.detail); const close = () => setUI({ detail: undefined });
  if (!d) return null;
  const p = people.find((x) => x.id === d.personId); const paid = paidOf(d); const rem = remainingOf(d);
  const row = (k: string, v?: string) => v ? <div><dt className="text-xs text-ink/45">{k}</dt><dd className="text-sm">{v}</dd></div> : null;
  return (
    <Modal open onClose={close} a={p?.name ?? "Dívida"} b="detalhes da dívida" wide>
      <div className="mb-5 flex flex-wrap items-center gap-3"><TypeBadge t={d.type} /><StatusBadge s={statusOf(d)} /></div>
      <div className="mb-5 grid grid-cols-3 gap-3 rounded-xl bg-white p-4 text-sm">
        <div><div className="text-xs text-ink/45">Original</div><b>{kz(d.amount)}</b></div><div><div className="text-xs text-ink/45">Pago</div><b>{kz(paid)}</b></div><div><div className="text-xs text-ink/45">Restante</div><b>{kz(rem)}</b></div>
        <div className="col-span-3"><Progress pct={(paid / d.amount) * 100} /></div>
      </div>
      <dl className="mb-5 grid grid-cols-2 gap-4">{row("Motivo", d.description)}{row("Criada em", fdate(d.createdAt))}{row("Vencimento", d.dueDate ? fdate(d.dueDate) : undefined)}{row("Garantia", d.collateral)}{row("Telefone", p?.phone)}{row("Email", p?.email)}{row("Observações", d.notes)}</dl>
      <h3 className="mb-2 text-sm font-semibold">Histórico de pagamentos</h3>
      {d.payments.length === 0 ? <Empty text="Ainda sem pagamentos registados." /> : <ul className="mb-5 divide-y divide-ink/5 rounded-xl bg-white">{[...d.payments].sort((a, b) => b.date.localeCompare(a.date)).map((x) => <li key={x.id} className="flex justify-between px-4 py-3 text-sm"><span>{fdate(x.date)}<span className="text-ink/45">{x.description ? ` · ${x.description}` : ""}</span></span><b>{kz(x.amount)}</b></li>)}</ul>}
      <div className="flex flex-wrap justify-end gap-2">
        <button className="btn btn-ghost" onClick={() => { close(); setUI({ confirmDelete: d.id }); }}><Trash2 size={15} />Eliminar</button>
        <button className="btn btn-ghost" onClick={() => { close(); setUI({ form: { open: true, debtId: d.id } }); }}><Pencil size={15} />Editar</button>
        {rem > 0 && <button className="btn btn-sun" onClick={() => { close(); setUI({ payFor: d.id }); }}><Plus size={15} />Registar pagamento</button>}
      </div>
    </Modal>
  );
}

function ConfirmDelete() {
  const { ui, setUI, debts, people, deleteDebt } = useStore();
  const [reason,setReason]=useState("");
  const d = debts.find((x) => x.id === ui.confirmDelete); const close = () => setUI({ confirmDelete: undefined });
  if (!d) return null;
  return (
    <Modal open onClose={close} a="Cancelar" b="dívida?">
      <p className="mb-4 text-sm text-ink/70">A dívida de <b>{people.find((p) => p.id === d.personId)?.name}</b> ({kz(d.amount)}) será cancelada. O histórico de pagamentos e alterações será preservado.</p>
      <label className="label">Motivo do cancelamento<input className="input mb-5" value={reason} maxLength={1000} onChange={e=>setReason(e.target.value)} placeholder="Indique por que deixou de ser válida"/></label>
      <div className="flex justify-end gap-2"><button className="btn btn-ghost" onClick={close}>Voltar</button><button disabled={reason.trim().length<3} className="btn bg-late text-white hover:brightness-95" onClick={async () => { if (await deleteDebt(d.id,reason)) close(); }}>Cancelar dívida</button></div>
    </Modal>
  );
}

function PersonForm() {
  const { ui, setUI, people, savePerson } = useStore();
  const pf = ui.personForm; const editing = people.find((p) => p.id === pf?.id);
  const [f, setF] = useState({ name: "", phone: "", email: "" }); const [e, setE] = useState<Errs>({});
  useEffect(() => { setE({}); setF(editing ? { name: editing.name, phone: editing.phone ?? "", email: editing.email ?? "" } : { name: "", phone: "", email: "" }); }, [pf?.open, pf?.id]); // eslint-disable-line
  const close = () => setUI({ personForm: { open: false } });
  const submit = async (ev: FormEvent) => {
    ev.preventDefault(); const er: Errs = {};
    if (!f.name.trim()) er.name = "Indique o nome."; else if (people.some((p) => p.id !== editing?.id && p.name.toLowerCase() === f.name.trim().toLowerCase())) er.name = "Já existe uma pessoa com este nome.";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Email inválido."; setE(er); if (Object.keys(er).length) return;
    if (await savePerson(f, editing?.id)) close();
  };
  return (
    <Modal open={!!pf?.open} onClose={close} a={editing ? "Editar" : "Nova"} b="pessoa">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Nome *" error={e.name}><input className="input" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} autoFocus /></Field>
        <Field label="Telefone"><input className="input" value={f.phone} onChange={(x) => setF({ ...f, phone: x.target.value })} placeholder="Opcional" /></Field>
        <Field label="Email" error={e.email}><input className="input" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} placeholder="Opcional" /></Field>
        <div className="flex justify-end gap-2"><button type="button" onClick={close} className="btn btn-ghost">Cancelar</button><button className="btn btn-dark">Guardar</button></div>
      </form>
    </Modal>
  );
}

function PersonView() {
  const { ui, setUI, people, debts } = useStore();
  const p = people.find((x) => x.id === ui.personView); const close = () => setUI({ personView: undefined });
  if (!p) return null;
  const mine = debts.filter((d) => d.personId === p.id);
  const owes = mine.filter((d) => d.type === "receber").reduce((s, d) => s + remainingOf(d), 0);
  const iOwe = mine.filter((d) => d.type === "pagar").reduce((s, d) => s + remainingOf(d), 0);
  const pays = mine.flatMap((d) => d.payments.map((x) => ({ ...x, d }))).sort((a, b) => b.date.localeCompare(a.date));
  const guar = mine.filter((d) => d.collateral);
  return (
    <Modal open onClose={close} a={p.name} b="ficha da pessoa" wide>
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink/60"><span>{p.phone ?? "Sem telefone"}</span><span>{p.email ?? "Sem email"}</span><button className="underline" onClick={() => { close(); setUI({ personForm: { open: true, id: p.id } }); }}>Editar contacto</button></div>
      <div className="mb-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-white p-4"><div className="text-xs text-ink/45">Deve-me</div><b className="text-lg text-ok">{kz(owes)}</b></div><div className="rounded-xl bg-white p-4"><div className="text-xs text-ink/45">Devo-lhe</div><b className="text-lg text-late">{kz(iOwe)}</b></div></div>
      <h3 className="mb-2 text-sm font-semibold">Dívidas</h3>
      {mine.length === 0 ? <Empty text="Sem dívidas associadas." /> : <ul className="mb-5 divide-y divide-ink/5 rounded-xl bg-white">{mine.map((d) => <li key={d.id}><button onClick={() => { close(); setUI({ detail: d.id }); }} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm hover:bg-ink/5"><span><TypeBadge t={d.type} /><span className="block text-ink/60">{d.description}</span></span><span className="text-right"><b>{kz(remainingOf(d))}</b><span className="block"><StatusBadge s={statusOf(d)} /></span></span></button></li>)}</ul>}
      <h3 className="mb-2 text-sm font-semibold">Garantias</h3>
      {guar.length === 0 ? <Empty text="Sem garantias registadas." /> : <ul className="mb-5 space-y-1 text-sm">{guar.map((d) => <li key={d.id} className="rounded-xl bg-white px-4 py-3">{d.collateral} <span className="text-ink/45">· {d.description}</span></li>)}</ul>}
      <h3 className="mb-2 text-sm font-semibold">Histórico de pagamentos</h3>
      {pays.length === 0 ? <Empty text="Sem pagamentos." /> : <ul className="mb-5 divide-y divide-ink/5 rounded-xl bg-white">{pays.map((x) => <li key={x.id} className="flex justify-between px-4 py-3 text-sm"><span>{fdate(x.date)}<span className="text-ink/45"> · {x.d.type === "receber" ? "recebido" : "pago"}</span></span><b>{kz(x.amount)}</b></li>)}</ul>}
      <div className="flex justify-end"><button className="btn btn-dark" onClick={() => { close(); setUI({ form: { open: true, personName: p.name } }); }}><Plus size={15} />Nova dívida</button></div>
    </Modal>
  );
}

export default function Modals() { return <><DebtForm /><PaymentForm /><DebtDetail /><ConfirmDelete /><PersonForm /><PersonView /></>; }
