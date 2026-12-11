import { Debt, Person } from "./types";
import { addDays } from "./utils";
export function seed(): { people: Person[]; debts: Debt[] } {
  const people: Person[] = [
    { id: "p1", name: "Joaquim Manuel", phone: "923 456 781", email: "joaquim.manuel@gmail.com" },
    { id: "p2", name: "Ana Paula Fernandes", phone: "912 345 670" },
    { id: "p3", name: "Carlos Baptista", phone: "937 221 408" },
    { id: "p4", name: "Mariana Kiala" },
    { id: "p5", name: "Eduardo Sambo", phone: "924 880 115", email: "e.sambo@mail.ao" },
    { id: "p6", name: "Fátima Neto" },
  ];
  const pay = (id: string, amount: number, day: number, description?: string) => ({ id, amount, date: addDays(day), description });
  const debts: Debt[] = [
    { id: "d1", personId: "p1", type: "receber", amount: 150000, description: "Empréstimo para renovação da loja", createdAt: addDays(-60), dueDate: addDays(-10), collateral: "Televisor Samsung 55\"", payments: [pay("a1", 50000, -35, "Primeira prestação")] },
    { id: "d2", personId: "p2", type: "receber", amount: 85000, description: "Material escolar e propinas", createdAt: addDays(-25), dueDate: addDays(6), payments: [pay("a2", 30000, -8, "Transferência Multicaixa")] },
    { id: "d3", personId: "p3", type: "pagar", amount: 320000, description: "Compra de stock de telemóveis", createdAt: addDays(-40), dueDate: addDays(12), collateral: "Caução de 50.000 Kz", payments: [pay("a3", 120000, -15), pay("a4", 50000, -3, "Pagamento em mão")] },
    { id: "d4", personId: "p4", type: "receber", amount: 45000, description: "Adiantamento de salário", createdAt: addDays(-5), dueDate: addDays(25), payments: [] },
    { id: "d5", personId: "p5", type: "receber", amount: 500000, description: "Venda de viatura a prestações", createdAt: addDays(-90), dueDate: addDays(30), collateral: "Livrete e título de propriedade", notes: "Prestações mensais de 100.000 Kz.", payments: [pay("a5", 200000, -60), pay("a6", 100000, -30)] },
    { id: "d6", personId: "p6", type: "pagar", amount: 60000, description: "Renda em atraso do mês anterior", createdAt: addDays(-45), dueDate: addDays(-12), payments: [] },
    { id: "d7", personId: "p3", type: "receber", amount: 25000, description: "Combustível e portagens", createdAt: addDays(-70), dueDate: addDays(-40), payments: [pay("a7", 25000, -42, "Liquidado")] },
    { id: "d8", personId: "p2", type: "pagar", amount: 90000, description: "Serviço de fotografia", createdAt: addDays(-2), dueDate: addDays(3), payments: [] },
  ];
  return { people, debts };
}
