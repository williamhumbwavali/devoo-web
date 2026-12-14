"use client";
import { FormEvent, useEffect, useState } from "react";
import { AlertTriangle, Camera, KeyRound, Save, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { useStore } from "@/lib/store";
import { Field, Title } from "@/components/ui";
import { apiRequest } from "@/lib/api";

export default function ContaPage() {
  const { user, updateAccount, deleteAccount, saveAvatar, removeAvatar, saveNotificationPreferences } = useStore();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [photo, setPhoto] = useState<File | null>(null); const [photoPreview, setPhotoPreview] = useState("");
  const [preferences, setPreferences] = useState({ notifyReminders: true, notifyOrganizations: true, notifyDueDates: true, notifyPayments: true, notifyAccount: true });
  useEffect(() => { let active = true; apiRequest<typeof preferences & { id: string }>("/auth/me").then((u) => { if (active) setPreferences({ notifyReminders: u.notifyReminders, notifyOrganizations: u.notifyOrganizations, notifyDueDates: u.notifyDueDates, notifyPayments: u.notifyPayments, notifyAccount: u.notifyAccount }); }).catch(() => undefined); return () => { active = false; }; }, []);
  useEffect(() => { if (!photo) { setPhotoPreview(""); return; } const url = URL.createObjectURL(photo); setPhotoPreview(url); return () => URL.revokeObjectURL(url); }, [photo]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaveError("");
    if (newPassword && newPassword !== confirmPassword) { setSaveError("As novas palavras-passe não coincidem."); return; }
    setSaving(true);
    const ok = await updateAccount({ name: name.trim(), email: email.trim(), currentPassword, ...(newPassword ? { newPassword } : {}) });
    setSaving(false);
    if (ok) { setCurrentPassword(""); setNewPassword(""); setConfirmPassword(""); }
  }
  async function remove(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setDeleteError("");
    if (!confirmDelete) { setDeleteError("Confirme que compreende que a eliminação é permanente."); return; }
    setDeleting(true);
    const ok = await deleteAccount(deletePassword);
    if (!ok) setDeleting(false);
  }

  return <div className="mx-auto max-w-3xl space-y-7">
    <div><Title a="A sua" b="conta" className="text-4xl" /><p className="mt-3 text-sm text-ink/55">Atualize os seus dados de acesso e as informações do perfil.</p></div>
    <section className="card">
      <div className="mb-6 flex items-center gap-4"><span className="grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-sun text-xl font-semibold">{photoPreview || user?.avatarUrl ? <img src={photoPreview || user?.avatarUrl || ""} alt="Pré-visualização da fotografia" className="h-full w-full object-cover" /> : user?.name?.slice(0, 1).toUpperCase()}</span><div className="flex flex-wrap gap-2"><label className="btn cursor-pointer border border-ink/10 bg-white"><Camera size={16} />Escolher fotografia<input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { const f = e.target.files?.[0]; if (f && f.size <= 5 * 1024 * 1024) setPhoto(f); else if (f) setSaveError("A fotografia não pode exceder 5 MB."); }} /></label>{photo && <button type="button" className="btn btn-dark" onClick={async () => { if (await saveAvatar(photo)) setPhoto(null); }}>Guardar fotografia</button>}{user?.avatarUrl && <button type="button" className="btn border border-ink/10 bg-white" onClick={() => void removeAvatar()}>Remover</button>}</div></div>
      <div className="mb-6 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E8F0EA] text-ink"><UserRound size={19} /></span><div><h2 className="font-semibold">Dados pessoais</h2><p className="text-xs text-ink/50">A palavra-passe atual confirma as alterações.</p></div></div>
      <form onSubmit={save} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2"><Field label="Nome"><input className="input" autoComplete="name" required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} /></Field><Field label="E-mail"><input className="input" type="email" autoComplete="email" required maxLength={180} value={email} onChange={(e) => setEmail(e.target.value)} /></Field></div>
        <div className="border-t border-ink/5 pt-4"><div className="mb-3 flex items-center gap-2 text-sm font-medium"><KeyRound size={16} />Alterar palavra-passe <span className="text-xs font-normal text-ink/45">(opcional)</span></div>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Nova palavra-passe"><input className="input" type="password" autoComplete="new-password" minLength={8} maxLength={128} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Pelo menos 8 caracteres" /></Field><Field label="Repetir nova palavra-passe"><input className="input" type="password" autoComplete="new-password" minLength={8} maxLength={128} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /></Field></div>
        </div>
        <Field label="Palavra-passe atual"><input className="input" type="password" autoComplete="current-password" required minLength={8} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} /></Field>
        {saveError && <p role="alert" className="rounded-xl bg-[#FCEBE8] px-3 py-2 text-sm text-[#9E3C31]">{saveError}</p>}
        <div className="flex justify-end"><button className="btn btn-dark" disabled={saving}>{saving ? "A guardar…" : <><Save size={16} />Guardar alterações</>}</button></div>
      </form>
    </section>
    <section className="card"><h2 className="font-semibold">Preferências de notificações</h2><p className="mt-1 text-sm text-ink/55">Os avisos essenciais de segurança continuam ativos.</p><div className="mt-5 space-y-3">{([["notifyReminders", "Lembretes de pagamento"], ["notifyOrganizations", "Notificações de organizações"], ["notifyDueDates", "Avisos de vencimento"], ["notifyPayments", "Notificações de pagamentos"], ["notifyAccount", "Comunicações da conta"]] as const).map(([key, label]) => <label key={key} className="flex items-center justify-between gap-3 border-b border-ink/5 pb-3 text-sm last:border-0"><span>{label}</span><input type="checkbox" checked={preferences[key]} onChange={(e) => setPreferences((p) => ({ ...p, [key]: e.target.checked }))} /></label>)}</div><button className="btn btn-dark mt-4" onClick={() => void saveNotificationPreferences(preferences)}><Save size={16} />Guardar preferências</button></section>
    <section className="rounded-2xl border border-[#E9C9C3] bg-[#FFF9F8] p-5 sm:p-6">
      <div className="mb-4 flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FCEBE8] text-late"><AlertTriangle size={19} /></span><div><h2 className="font-semibold text-late">Eliminar conta</h2><p className="mt-1 text-sm leading-5 text-ink/60">Esta ação é permanente. A conta, as pessoas, as dívidas e o histórico de pagamentos associados serão eliminados.</p></div></div>
      <form onSubmit={remove} className="space-y-4">
        <label className="flex items-start gap-2 text-sm text-ink/70"><input type="checkbox" className="mt-1 accent-[#9E3C31]" checked={confirmDelete} onChange={(e) => setConfirmDelete(e.target.checked)} /><span>Compreendo que a eliminação da conta é permanente.</span></label>
        <Field label="Confirme com a sua palavra-passe atual"><input className="input" type="password" autoComplete="current-password" required minLength={8} value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} /></Field>
        {deleteError && <p role="alert" className="rounded-xl bg-[#FCEBE8] px-3 py-2 text-sm text-[#9E3C31]">{deleteError}</p>}
        <div className="flex justify-end"><button className="btn border border-[#E9C9C3] bg-white text-late hover:bg-[#FCEBE8]" disabled={deleting || !confirmDelete}>{deleting ? "A eliminar…" : <><Trash2 size={16} />Eliminar conta</>}</button></div>
      </form>
    </section>
    <p className="flex items-center gap-2 text-xs text-ink/45"><ShieldCheck size={15} />A palavra-passe atual é pedida para proteger alterações e eliminações.</p>
  </div>;
}
