const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api").replace(/\/$/, "");
const TOKEN_KEY = "devoo:access-token";

export class ApiRequestError extends Error {
  constructor(message: string, readonly status?: number, readonly code?: string) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export function getAccessToken() {
  return typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY);
}

export function setAccessToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const token = getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`, { ...options, headers, cache: "no-store" });
  } catch {
    throw new ApiRequestError(`Não foi possível ligar à API em ${API_URL}. Confirme se o backend está em execução.`);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && typeof window !== "undefined") window.dispatchEvent(new Event("devoo:unauthorized"));
    const message = Array.isArray(body?.message) ? body.message.join(" ") : body?.message;
    throw new ApiRequestError(message || `Pedido falhou (${response.status}).`, response.status, typeof body?.code === "string" ? body.code : undefined);
  }
  return body as T;
}

export async function apiUpload<T>(path: string, form: FormData): Promise<T> {
  const headers = new Headers(); const token = getAccessToken(); if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_URL}${path.startsWith('/') ? path : `/${path}`}`, { method: 'POST', headers, body: form, cache: 'no-store' });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.message || `Pedido falhou (${response.status}).`);
  return body as T;
}
