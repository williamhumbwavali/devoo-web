export const UNCERTAIN_MCX_PAYMENT_MESSAGE = "Não foi possível confirmar o pagamento neste momento. Se o valor tiver sido descontado, contacte o suporte pelo WhatsApp para verificarmos antes de tentar novamente.";

export function classifyMcxPaymentError(error: unknown): "mcx_unavailable" | "uncertain" | "specific" {
  if (error && typeof error === "object" && "code" in error && typeof error.code === "string" && error.code.toLowerCase() === "invalid_client") {
    return "mcx_unavailable";
  }
  if (error && typeof error === "object" && "status" in error && error.status === undefined) return "uncertain";
  if (error instanceof Error && /timeout|timed out|network|ligar à api/i.test(error.message)) return "uncertain";
  return "specific";
}
