const labels: Record<string, string> = {
  pending: "Pendente", pending_payment: "Pagamento pendente", pending_confirmation: "A aguardar confirmação", past_due: "Pagamento em atraso",
  partially_paid: "Parcialmente paga", paid: "Paga", active: "Ativa", inactive: "Inativa", expired: "Expirada",
  cancelled: "Cancelada", canceled: "Cancelada", replaced: "Substituída", failed: "Falhada", overdue: "Em atraso", trial: "Período de teste",
  suspended: "Suspensa", confirmed: "Confirmado", processing: "Em processamento", draft: "Rascunho",
  rejected: "Rejeitado", accepted: "Aceite", declined: "Recusado", removed: "Removido", cliente: "Conta pessoal", member: "Membro", admin: "Administrador", owner: "Proprietário",
  monthly: "Mensal", quarterly: "Trimestral", semiannual: "Semestral", annual: "Anual", weekly: "Semanal",
  bank_transfer: "Transferência bancária", multicaixa_express: "Multicaixa Express", momenu_mcx: "Multicaixa Express (MoMenu)", in_person: "Pagamento presencial", other: "Outro método",
  invitation: "Convite", queued: "Na fila", sent: "Enviado", delivered: "Entregue", read: "Lido", settled: "Liquidada",
  "invoice.created": "Cobrança criada", "payment.submitted": "Pagamento enviado", "payment.confirmed": "Pagamento confirmado",
  "payment.rejected": "Pagamento rejeitado", "plan.created": "Plano criado", "plan.updated": "Plano atualizado",
  "recurring.cancelled": "Cobrança recorrente cancelada", "recurring.updated": "Cobrança recorrente atualizada",
  "subscription.cancelled": "Subscrição cancelada", "subscription.checkout.created": "Pagamento de subscrição iniciado",
  "subscription.payment.momenu.confirmed": "Pagamento de subscrição confirmado", "subscription.trial.started": "Período de teste iniciado",
  "organization.updated": "Organização atualizada", "member.invited": "Membro convidado", "member.removed": "Membro removido",
  "member.role.changed": "Função do membro alterada", "member.invitation.accepted": "Convite aceite",
  "member.invitation.cancelled": "Convite cancelado", "member.invitation.rejected": "Convite recusado", "member.invitation.resent": "Convite reenviado",
};

export function statusLabel(value?: string | null) {
  if (!value) return "—";
  return labels[value.toLowerCase()] ?? value.replaceAll("_", " ");
}
