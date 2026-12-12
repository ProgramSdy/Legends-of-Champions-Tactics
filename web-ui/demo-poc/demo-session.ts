const DEFAULT_DEMO_API_URL = "http://127.0.0.1:8002";

let demoSessionToken: string | null = null;

export function demoApiUrl(): string {
  return process.env.NEXT_PUBLIC_DEMO_API_URL || DEFAULT_DEMO_API_URL;
}

export function getDemoSessionToken(): string | null {
  return demoSessionToken;
}

export function clearDemoSession(): void {
  demoSessionToken = null;
}

export async function beginDemoSession(): Promise<void> {
  const response = await fetch(`${demoApiUrl()}/api/demo/v1/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Demo service returned HTTP ${response.status}.`);
  const body = await response.json() as { sessionToken?: unknown };
  if (typeof body.sessionToken !== "string" || body.sessionToken.length < 32) {
    throw new Error("Demo service returned an invalid temporary session.");
  }
  demoSessionToken = body.sessionToken;
}

