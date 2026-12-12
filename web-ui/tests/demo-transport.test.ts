import { afterEach, describe, expect, it, vi } from "vitest";
import { beginDemoSession, clearDemoSession } from "@/demo-poc/demo-session";
import { publicApiRequest } from "@/demo-poc/shims/demo-public-api";

describe("Demo transport boundary", () => {
  afterEach(() => {
    clearDemoSession();
    vi.unstubAllGlobals();
  });

  it("keeps the capability in memory and sends it without cookies", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ sessionToken: "t".repeat(43) }), { status: 200 }))
      .mockResolvedValueOnce(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await beginDemoSession();
    await publicApiRequest("/api/v1/progression");
    expect(fetchMock.mock.calls[1]?.[0]).toBe("http://127.0.0.1:8002/api/demo/v1/progression");
    const init = fetchMock.mock.calls[1]?.[1] as RequestInit;
    expect(init.credentials).toBe("omit");
    expect(new Headers(init.headers).get("Authorization")).toBe(`Bearer ${"t".repeat(43)}`);
  });

  it("fails closed before a temporary session exists", async () => {
    await expect(publicApiRequest("/api/v1/stages")).rejects.toMatchObject({
      code: "demoSessionRequired",
      status: 401,
      kind: "authentication",
    });
  });

  it("clears an expired capability and signals the app shell", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ sessionToken: "t".repeat(43) }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ detail: { code: "demoSessionInvalid", message: "Expired" } }), { status: 401 }));
    vi.stubGlobal("fetch", fetchMock);
    const ended = vi.fn();
    window.addEventListener("loct-demo-session-ended", ended, { once: true });
    await beginDemoSession();
    await expect(publicApiRequest("/api/v1/stages")).rejects.toMatchObject({ code: "demoSessionInvalid" });
    expect(ended).toHaveBeenCalledOnce();
  });
});
