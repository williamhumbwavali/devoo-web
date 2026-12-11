export type DebtType = "receber" | "pagar";
export type Status = "pendente" | "parcial" | "paga" | "atraso";
export interface Person { id: string; name: string; phone?: string; email?: string }
export interface Payment { id: string; amount: number; date: string; description?: string }
export interface Debt {
  id: string; personId: string; type: DebtType; amount: number; description: string;
  createdAt: string; dueDate?: string; collateral?: string; notes?: string; payments: Payment[];
}
export interface DebtInput {
  type: DebtType; personName: string; phone?: string; email?: string; amount: number; description: string;
  createdAt: string; dueDate?: string; collateral?: string; notes?: string;
}
