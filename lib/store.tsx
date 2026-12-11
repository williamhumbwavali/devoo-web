"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Debt, DebtInput, Payment, Person } from "./types";
import { apiRequest, getAccessToken, setAccessToken } from "./api";

interface AuthUser { id: string; name: string; email: string; role: "cliente" | "admin" }
interface UI { form: { open: boolean; debtId?: string; personName?: string }; payFor?: string; detail?: string; personView?: string; personForm?: { open: boolean; id?: string }; confirmDelete?: string }
interface AuthResult { accessToken: string; user: AuthUser }
interface AuthOutcome { role?: AuthUser["role"]; error?: string }
interface Ctx {
  ready: boolean; user: AuthUser | null; people: Person[]; debts: Debt[]; toast: string | null; ui: UI; setUI: (p: Partial<UI>) => void;
  login: (email: string, password: string) => Promise<AuthOutcome>; register: (name: string, email: string, password: string) => Promise<AuthOutcome>; logout: () => void;
  updateAccount: (input: { name: string; email: string; currentPassword: string; newPassword?: string }) => Promise<boolean>; deleteAccount: (currentPassword: string) => Promise<boolean>;
  saveDebt: (i: DebtInput, id?: string) => Promise<boolean>; deleteDebt: (id: string) => Promise<boolean>;
  addPayment: (debtId: string, p: Omit<Payment, "id">) => Promise<boolean>; savePerson: (p: Omit<Person, "id">, id?: string) => Promise<boolean>; notify: (m: string) => void; refreshData: () => Promise<void>;
}
const C = createContext<Ctx | null>(null);
const clean = (s?: string) => (s && s.trim() ? s.trim() : undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<{ people: Person[]; debts: Debt[] }>({ people: [], debts: [] });
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [ui, setUi] = useState<UI>({ form: { open: false } });

  const notify = useCallback((m: string) => { setToast(m); window.setTimeout(() => setToast(null), 3200); }, []);
  const setUI = useCallback((p: Partial<UI>) => setUi((u) => ({ ...u, ...p })), []);
  const refreshData = useCallback(async () => {
    const [people, debts] = await Promise.all([apiRequest<Person[]>("/people"), apiRequest<Debt[]>("/debts")]);
    setData({ people, debts });
  }, []);
  const logout = useCallback(() => { setAccessToken(null); setUser(null); setData({ people: [], debts: [] }); setUI({ form: { open: false }, payFor: undefined, detail: undefined, personView: undefined, personForm: undefined, confirmDelete: undefined }); }, [setUI]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      const token = getAccessToken();
      if (!token) { if (active) setReady(true); return; }
      try {
        const current = await apiRequest<AuthUser>("/auth/me");
        if (!active) return;
        setUser(current);
        if (current.role === "cliente") await refreshData();
      } catch {
        setAccessToken(null);
        if (active) { setUser(null); setData({ people: [], debts: [] }); }
      } finally { if (active) setReady(true); }
    };
    void init();
    const unauthorized = () => logout();
    window.addEventListener("devoo:unauthorized", unauthorized);
    return () => { active = false; window.removeEventListener("devoo:unauthorized", unauthorized); };
  }, [refreshData, logout]);

  const authenticate = useCallback(async (path: string, payload: Record<string, string>): Promise<AuthOutcome> => {
    try {
      const result = await apiRequest<AuthResult>(path, { method: "POST", body: JSON.stringify(payload) });
      setAccessToken(result.accessToken);
      setUser(result.user);
      setData({ people: [], debts: [] });
      if (result.user.role === "cliente") await refreshData();
      setReady(true);
      return { role: result.user.role };
    } catch (error) { return { error: error instanceof Error ? error.message : "" }; }
  }, [refreshData]);
  const login = useCallback((email: string, password: string) => authenticate("/auth/login", { email, password }), [authenticate]);
  const register = useCallback((name: string, email: string, password: string) => authenticate("/auth/register", { name, email, password }), [authenticate]);
  const updateAccount = useCallback(async (input: { name: string; email: string; currentPassword: string; newPassword?: string }) => {
    try { const result = await apiRequest<AuthResult>("/auth/me", { method: "PATCH", body: JSON.stringify(input) }); setAccessToken(result.accessToken); setUser(result.user); notify("Dados da conta atualizados"); return true; }
    catch (error) { notify(error instanceof Error ? error.message : "Não foi possível atualizar a conta."); return false; }
  }, [notify]);
  const deleteAccount = useCallback(async (currentPassword: string) => {
    try { await apiRequest<{ success: boolean }>("/auth/me", { method: "DELETE", body: JSON.stringify({ currentPassword }) }); logout(); return true; }
    catch (error) { notify(error instanceof Error ? error.message : "Não foi possível eliminar a conta."); return false; }
  }, [logout, notify]);

  const saveDebt = useCallback(async (i: DebtInput, id?: string) => {
    const body = { type: i.type, personName: i.personName.trim(), phone: id ? (clean(i.phone) ?? null) : clean(i.phone), email: id ? (clean(i.email) ?? null) : clean(i.email), amount: i.amount, description: i.description.trim(), createdAt: i.createdAt, dueDate: id ? (clean(i.dueDate) ?? null) : clean(i.dueDate), collateral: id ? (clean(i.collateral) ?? null) : clean(i.collateral), notes: id ? (clean(i.notes) ?? null) : clean(i.notes) };
    try { await apiRequest(id ? `/debts/${id}` : "/debts", { method: id ? "PATCH" : "POST", body: JSON.stringify(body) }); await refreshData(); notify(id ? "Dívida atualizada" : "Dívida registada"); return true; }
    catch (error) { notify(error instanceof Error ? error.message : "Não foi possível guardar a dívida."); return false; }
  }, [notify, refreshData]);
  const deleteDebt = useCallback(async (id: string) => {
    try { await apiRequest(`/debts/${id}`, { method: "DELETE" }); await refreshData(); notify("Dívida eliminada"); return true; }
    catch (error) { notify(error instanceof Error ? error.message : "Não foi possível eliminar a dívida."); return false; }
  }, [notify, refreshData]);
  const addPayment = useCallback(async (debtId: string, p: Omit<Payment, "id">) => {
    try { await apiRequest(`/debts/${debtId}/payments`, { method: "POST", body: JSON.stringify({ ...p, description: clean(p.description) }) }); await refreshData(); notify("Pagamento registado"); return true; }
    catch (error) { notify(error instanceof Error ? error.message : "Não foi possível registar o pagamento."); return false; }
  }, [notify, refreshData]);
  const savePerson = useCallback(async (p: Omit<Person, "id">, id?: string) => {
    try { await apiRequest(id ? `/people/${id}` : "/people", { method: id ? "PATCH" : "POST", body: JSON.stringify({ name: p.name.trim(), phone: clean(p.phone) ?? null, email: clean(p.email) ?? null }) }); await refreshData(); notify(id ? "Pessoa atualizada" : "Pessoa registada"); return true; }
    catch (error) { notify(error instanceof Error ? error.message : "Não foi possível guardar a pessoa."); return false; }
  }, [notify, refreshData]);

  const value = useMemo(() => ({ ready, user, ...data, toast, ui, setUI, login, register, logout, updateAccount, deleteAccount, saveDebt, deleteDebt, addPayment, savePerson, notify, refreshData }), [ready, user, data, toast, ui, setUI, login, register, logout, updateAccount, deleteAccount, saveDebt, deleteDebt, addPayment, savePerson, notify, refreshData]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useStore = () => { const c = useContext(C); if (!c) throw new Error("StoreProvider em falta"); return c; };
