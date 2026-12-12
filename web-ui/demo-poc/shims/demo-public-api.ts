import { clearDemoSession, demoApiUrl, getDemoSessionToken } from "../demo-session";

export type PublicApiFailureKind = "authentication" | "csrf" | "network" | "server";

export class PublicApiError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status: number,
    public readonly kind: PublicApiFailureKind,
  ) {
    super(message);
    this.name = "PublicApiError";
  }
}

type PublicAuthFailureListener = (error: PublicApiError) => void;
const listeners = new Set<PublicAuthFailureListener>();

export function setPublicCsrfToken(): void {}
export function clearPublicCsrfToken(): void {}
export function onPublicAuthFailure(listener: PublicAuthFailureListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function battleApiBaseUrl(): string {
  return demoApiUrl();
}

function demoPath(path: string): string {
  return path.startsWith("/api/v1/")
    ? `/api/demo/v1/${path.slice("/api/v1/".length)}`
    : path === "/api/v1" ? "/api/demo/v1" : path;
}

export async function publicApiRequest(
  path: string,
  init: RequestInit = {},
  baseUrl = battleApiBaseUrl(),
): Promise<Response> {
  const token = getDemoSessionToken();
  if (!token) {
    throw new PublicApiError("Your temporary Demo session has ended. Start a new Demo session.", "demoSessionRequired", 401, "authentication");
  }
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (init.body !== undefined && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  let response: Response;
  try {
    response = await fetch(`${baseUrl}${demoPath(path)}`, {
      ...init,
      headers,
      credentials: "omit",
      cache: "no-store",
    });
  } catch {
    throw new PublicApiError("The Demo service is unreachable. Retry when your connection is restored.", "networkUnavailable", 0, "network");
  }
  if (!response.ok) {
    const body = await response.clone().json().catch(() => null) as { detail?: { code?: string; message?: string } | string } | null;
    const detail = body?.detail;
    const code = typeof detail === "object" && detail?.code ? detail.code : `http${response.status}`;
    const message = typeof detail === "object" && detail?.message
      ? detail.message
      : typeof detail === "string" ? detail : `Demo service returned HTTP ${response.status}.`;
    const kind: PublicApiFailureKind = response.status === 401 ? "authentication" : "server";
    const error = new PublicApiError(message, code, response.status, kind);
    if (kind === "authentication") {
      clearDemoSession();
      window.dispatchEvent(new Event("loct-demo-session-ended"));
      for (const listener of listeners) listener(error);
    }
    throw error;
  }
  return response;
}

export async function publicApiJson<T>(path: string, init: RequestInit = {}, baseUrl = battleApiBaseUrl()): Promise<T> {
  const response = await publicApiRequest(path, init, baseUrl);
  try {
    return await response.json() as T;
  } catch {
    throw new PublicApiError("The Demo service returned invalid data.", "invalidJson", response.status, "server");
  }
}

